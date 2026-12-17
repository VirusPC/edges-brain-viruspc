#!/usr/bin/env python3
"""只读扫描多 Agent 工作区里的磁盘残留。

只读：不删除、不移动、不修改任何文件，所有 git 调用都是只读子命令。
输出 JSON 报告：disk、thresholds、should_notify、cleanable、confirm、keep，
以及 auto_clean_candidates（超过 stale_months 个月没活动、且满足全部安全门的已登记 worktree，
供周检自动清理参考；脚本本身不删除）。

分三类看待扫描到的目录：
  - git worktree：.git 是文件（内容为 gitdir: ...）
  - 独立克隆或一次性目录：.git 是目录
  - 主仓：--main-repo 指定的路径，永不建议删除
"""

from __future__ import annotations

import argparse
import json
import os
import shutil
import subprocess
import sys
import calendar
import time
from datetime import datetime, timedelta, timezone

GIB = 1024 ** 3

# 主仓里常见的工作副本容器目录名，用于「主仓被工作副本撑大」检测。
WORKTREE_CONTAINER_NAMES = (".worktrees", "worktrees")


def log(message: str) -> None:
    """诊断信息一律走 stderr，stdout 只留 JSON。"""
    print(message, file=sys.stderr)


def run_git(args, cwd=None, timeout=120):
    """跑一条只读 git 命令，返回 (ok, stdout)。"""
    git = shutil.which("git")
    if not git:
        return False, ""
    try:
        proc = subprocess.run(
            [git] + list(args),
            cwd=cwd,
            capture_output=True,
            text=True,
            timeout=timeout,
        )
    except (OSError, subprocess.SubprocessError):
        return False, ""
    if proc.returncode != 0:
        return False, proc.stdout
    return True, proc.stdout


def dir_size(path):
    """目录占用（字节）。跟随真实文件，不跟随符号链接，不进 .git 以外的特殊文件。"""
    total = 0
    stack = [path]
    while stack:
        current = stack.pop()
        try:
            entries = list(os.scandir(current))
        except OSError:
            continue
        for entry in entries:
            try:
                if entry.is_symlink():
                    continue
                if entry.is_dir(follow_symlinks=False):
                    stack.append(entry.path)
                else:
                    total += entry.stat(follow_symlinks=False).st_size
            except OSError:
                continue
    return total


def git_kind(path):
    """目录里的 .git 形态：worktree（文件）、repo（目录）、None。"""
    dot = os.path.join(path, ".git")
    if os.path.isfile(dot):
        return "worktree"
    if os.path.isdir(dot):
        return "repo"
    return None


def read_gitdir(path):
    """worktree 的 .git 文件里写的 gitdir 路径（真实路径），读不到返回 None。"""
    dot = os.path.join(path, ".git")
    try:
        with open(dot, "r", encoding="utf-8", errors="replace") as handle:
            first = handle.readline().strip()
    except OSError:
        return None
    if not first.startswith("gitdir:"):
        return None
    raw = first[len("gitdir:"):].strip()
    if not raw:
        return None
    if not os.path.isabs(raw):
        raw = os.path.join(path, raw)
    return os.path.realpath(raw)


def iter_dirs(root, max_depth):
    """自顶向下遍历 root 下的目录（不进 .git 内部），产出 (路径, 深度)。"""
    stack = [(root, 0)]
    while stack:
        path, depth = stack.pop()
        yield path, depth
        if depth >= max_depth:
            continue
        try:
            entries = list(os.scandir(path))
        except OSError:
            continue
        for entry in entries:
            try:
                if not entry.is_dir(follow_symlinks=False):
                    continue
            except OSError:
                continue
            if entry.name == ".git":
                continue
            stack.append((entry.path, depth + 1))


def parse_worktree_list(repo):
    """解析 git worktree list --porcelain，返回登记项列表。"""
    ok, out = run_git(["worktree", "list", "--porcelain"], cwd=repo)
    if not ok:
        return None
    items = []
    current = None
    for line in out.splitlines():
        if line.startswith("worktree "):
            if current:
                items.append(current)
            current = {"path": os.path.realpath(line[len("worktree "):].strip())}
        elif current is None:
            continue
        elif line.startswith("HEAD "):
            current["head"] = line[len("HEAD "):].strip()
        elif line.startswith("branch "):
            current["branch"] = line[len("branch "):].strip()
        elif line == "detached":
            current["detached"] = True
        elif line == "locked" or line.startswith("locked "):
            current["locked"] = True
        elif line.startswith("prunable"):
            current["prunable"] = line[len("prunable"):].strip()
        elif line == "bare":
            current["bare"] = True
    if current:
        items.append(current)
    return items


def collect_process_paths():
    """收集进程的工作目录与打开的文件路径。

    Linux 走 /proc；没有 /proc（例如 macOS）退到 lsof；两者都没有就跳过并注明。
    """
    paths = set()
    if os.path.isdir("/proc/self"):
        try:
            pids = [name for name in os.listdir("/proc") if name.isdigit()]
        except OSError:
            pids = []
        for pid in pids:
            try:
                paths.add(os.path.realpath(os.path.join("/proc", pid, "cwd")))
            except OSError:
                pass
            fd_dir = os.path.join("/proc", pid, "fd")
            try:
                fds = os.listdir(fd_dir)
            except OSError:
                continue
            for fd in fds:
                try:
                    paths.add(os.path.realpath(os.path.join(fd_dir, fd)))
                except OSError:
                    continue
        if pids:
            return "proc", paths, None

    lsof = shutil.which("lsof")
    if lsof:
        try:
            proc = subprocess.run(
                [lsof, "-nP", "-Fn"], capture_output=True, text=True, timeout=180
            )
        except (OSError, subprocess.SubprocessError) as exc:
            return "skipped", set(), "lsof 调用失败：%s" % exc
        if proc.returncode not in (0, 1):
            return "skipped", set(), "lsof 退出码 %s，跳过进程检查" % proc.returncode
        for line in proc.stdout.splitlines():
            if line.startswith("n"):
                name = line[1:].strip()
                if name:
                    paths.add(os.path.realpath(name))
        return "lsof", paths, None

    return "skipped", set(), "没有 /proc，也没有 lsof，跳过进程检查"


def path_in_use(process_paths, target):
    """有没有进程的工作目录或打开的文件落在 target 里。"""
    prefix = target.rstrip(os.sep) + os.sep
    for candidate in process_paths:
        if candidate == target or candidate.startswith(prefix):
            return candidate
    return None


def has_recent_change(path, cutoff):
    """近 cutoff 之后有没有文件被改过（排除 .git）。"""
    stack = [path]
    while stack:
        current = stack.pop()
        try:
            entries = list(os.scandir(current))
        except OSError:
            continue
        for entry in entries:
            if entry.name == ".git":
                continue
            try:
                if entry.is_dir(follow_symlinks=False):
                    stack.append(entry.path)
                elif entry.stat(follow_symlinks=False).st_mtime > cutoff:
                    return True
            except OSError:
                continue
    return False


def newest_mtime(path):
    """目录里最新文件修改时间（排除 .git），没有文件返回 None。"""
    newest = None
    stack = [path]
    while stack:
        current = stack.pop()
        try:
            entries = list(os.scandir(current))
        except OSError:
            continue
        for entry in entries:
            if entry.name == ".git":
                continue
            try:
                if entry.is_dir(follow_symlinks=False):
                    stack.append(entry.path)
                else:
                    mtime = entry.stat(follow_symlinks=False).st_mtime
                    if newest is None or mtime > newest:
                        newest = mtime
            except OSError:
                continue
    return newest


def status_clean(path):
    """git status --porcelain 是否为空；跑不通返回 None。"""
    ok, out = run_git(["status", "--porcelain"], cwd=path)
    if not ok:
        return None
    return out.strip() == ""


def commit_on_remote(path):
    """HEAD 是否已经在某个远端引用里；跑不通返回 None。"""
    ok, out = run_git(["rev-parse", "HEAD"], cwd=path)
    if not ok or not out.strip():
        return None
    head = out.strip()
    ok, refs = run_git(
        [
            "for-each-ref",
            "--contains",
            head,
            "--format=%(refname)",
            "refs/remotes",
        ],
        cwd=path,
    )
    if not ok:
        return None
    return bool(refs.strip())


def is_locked(gitdir, registration):
    """worktree 是否被锁定（登记里有 locked，或 gitdir 下有 locked 文件）。"""
    if registration and registration.get("locked"):
        return True
    if gitdir and os.path.exists(os.path.join(gitdir, "locked")):
        return True
    return False


def head_commit_time(path):
    """HEAD 提交时间（epoch 秒），读不到返回 None。"""
    ok, out = run_git(["log", "-1", "--format=%ct"], cwd=path)
    if not ok:
        return None
    try:
        return float(out.strip())
    except ValueError:
        return None


def is_submodule_checkout(gitdir):
    """gitdir 落在某个仓的 .git/modules/ 下，说明这是子模块检出目录，不是独立的 worktree。"""
    if not gitdir:
        return False
    parts = gitdir.split(os.sep)
    return any(parts[i] == ".git" and parts[i + 1] == "modules" for i in range(len(parts) - 1))


def months_before(epoch, months, tz):
    """epoch 往前推 months 个月（按日历月，日期超出目标月天数时取月末）。"""
    dt = datetime.fromtimestamp(epoch, tz)
    total = dt.year * 12 + (dt.month - 1) - months
    year, month = divmod(total, 12)
    month += 1
    day = min(dt.day, calendar.monthrange(year, month)[1])
    return dt.replace(year=year, month=month, day=day).timestamp()


def fmt_time(epoch, tz):
    if epoch is None:
        return None
    return datetime.fromtimestamp(epoch, tz).isoformat(timespec="seconds")


def gb(num_bytes):
    return round(num_bytes / GIB, 3)


def normalize(path):
    return os.path.realpath(os.path.expanduser(os.path.expandvars(path)))


def inside(path, parent):
    prefix = parent.rstrip(os.sep) + os.sep
    return path.startswith(prefix)


def load_config(path):
    try:
        with open(path, "r", encoding="utf-8") as handle:
            data = json.load(handle)
    except OSError as exc:
        raise SystemExit("配置文件读不了：%s" % exc)
    except ValueError as exc:
        raise SystemExit("配置文件不是合法 JSON：%s" % exc)
    if not isinstance(data, dict):
        raise SystemExit("配置文件顶层要是 JSON 对象")
    return data


def as_list(value):
    if value is None:
        return []
    if isinstance(value, str):
        return [value]
    if isinstance(value, list):
        return [item for item in value if isinstance(item, str)]
    return []


def build_parser():
    parser = argparse.ArgumentParser(
        prog="residue-scan.py",
        description=(
            "只读扫描多 Agent 工作区里的磁盘残留：区分 git worktree、独立克隆或一次性目录、"
            "主仓，按五条安全门给出 cleanable / confirm / keep 三组，并输出 JSON 报告。"
            "不删除、不修改任何文件。"
        ),
        epilog=(
            "示例：\n"
            "  python3 residue-scan.py --root ~/code --main-repo ~/code/example-repo\n"
            "  python3 residue-scan.py --root ~/work --main-repo ~/work/example-repo "
            "--keep ~/work/.cache --threshold-pct 80 --threshold-gb 5 --tz-offset 8\n"
            "  python3 residue-scan.py --config cleanup.config.json\n"
        ),
        formatter_class=argparse.RawDescriptionHelpFormatter,
    )
    parser.add_argument(
        "--root",
        "--roots",
        dest="roots",
        action="append",
        metavar="DIR",
        help="扫描根目录，可多次给；脚本会看根目录及其子目录里的候选。",
    )
    parser.add_argument(
        "--main-repo",
        "--main-repos",
        dest="main_repos",
        action="append",
        metavar="DIR",
        help="主仓路径，可多次给；永不建议删除，并用于汇总 worktree 登记。",
    )
    parser.add_argument(
        "--keep",
        dest="keep",
        action="append",
        metavar="DIR",
        help="永不建议删除的路径，可多次给。",
    )
    parser.add_argument(
        "--personal-dir",
        "--personal-dirs",
        dest="personal_dirs",
        action="append",
        metavar="DIR",
        help="个人目录，可多次给；只列在 keep 里，不建议删除。",
    )
    parser.add_argument(
        "--config",
        metavar="JSON",
        help="JSON 配置文件，可写 roots / main_repos / keep / personal_dirs 与各阈值；命令行覆盖配置。",
    )
    parser.add_argument(
        "--threshold-pct",
        type=float,
        metavar="PCT",
        help="盘用量达到该百分比时值得提醒（默认 80）。",
    )
    parser.add_argument(
        "--threshold-gb",
        type=float,
        metavar="GB",
        help="可清理残留达到该 GiB 时值得提醒（默认 5）。",
    )
    parser.add_argument(
        "--recent-hours",
        type=float,
        metavar="HOURS",
        help="近多少小时内有文件改动就算还在用（默认 2）。",
    )
    parser.add_argument(
        "--stale-months",
        type=int,
        metavar="MONTHS",
        help="worktree 最后活动时间早于多少个月前，且满足全部安全门时，列入 auto_clean_candidates（默认 3）。",
    )
    parser.add_argument(
        "--tz-offset",
        type=float,
        metavar="HOURS",
        help="报告里时间戳的时区偏移，单位小时（默认 8）。",
    )
    parser.add_argument(
        "--max-depth",
        type=int,
        metavar="N",
        help="扫描根下最多下探几层目录（默认 6）。",
    )
    return parser


def main(argv=None):
    parser = build_parser()
    args = parser.parse_args(argv)

    config = load_config(args.config) if args.config else {}

    def pick(cli_value, config_key, default):
        if cli_value is not None:
            return cli_value
        if config_key in config and config[config_key] is not None:
            return config[config_key]
        return default

    def pick_list(cli_values, config_key):
        """命令行给了就只用命令行的；否则用配置。"""
        if cli_values:
            return as_list(cli_values)
        return as_list(config.get(config_key))

    roots = [normalize(p) for p in pick_list(args.roots, "roots")]
    main_repos = [normalize(p) for p in pick_list(args.main_repos, "main_repos")]
    keep_paths = [normalize(p) for p in pick_list(args.keep, "keep")]
    personal_dirs = [normalize(p) for p in pick_list(args.personal_dirs, "personal_dirs")]

    threshold_pct = float(pick(args.threshold_pct, "threshold_pct", 80))
    threshold_gb = float(pick(args.threshold_gb, "threshold_gb", 5))
    recent_hours = float(pick(args.recent_hours, "recent_hours", 2))
    stale_months = int(pick(args.stale_months, "stale_months", 3))
    tz_offset = float(pick(args.tz_offset, "tz_offset", 8))
    max_depth = int(pick(args.max_depth, "max_depth", 6))

    if not roots:
        parser.error("至少给一个 --root（或在 --config 里写 roots）")

    tz = timezone(timedelta(hours=tz_offset))
    now = time.time()
    cutoff = now - recent_hours * 3600
    stale_cutoff = months_before(now, stale_months, tz)
    threshold_bytes = threshold_gb * GIB

    # ---- 磁盘 ----
    disk = []
    for root in roots:
        try:
            usage = shutil.disk_usage(root)
        except OSError as exc:
            disk.append({"path": root, "error": str(exc)})
            continue
        used_pct = round(usage.used / usage.total * 100, 1) if usage.total else None
        disk.append(
            {
                "path": root,
                "total_bytes": usage.total,
                "used_bytes": usage.used,
                "free_bytes": usage.free,
                "used_pct": used_pct,
            }
        )

    # ---- 主仓的 worktree 登记 ----
    registrations = {}
    orphan_worktrees = []
    for repo in main_repos:
        items = parse_worktree_list(repo)
        if items is None:
            log("读不到 %s 的 worktree 登记（git 不可用或不是仓库）" % repo)
            continue
        for item in items:
            path = item["path"]
            if path == repo:
                continue
            if not os.path.isdir(path):
                orphan_worktrees.append(
                    {
                        "path": path,
                        "main_repo": repo,
                        "reason": "登记还在，目录已不存在；git worktree prune 即可清掉登记",
                    }
                )
                continue
            registrations[path] = dict(item, main_repo=repo)

    # ---- 进程占用 ----
    method, process_paths, process_note = collect_process_paths()

    # ---- 发现候选 ----
    discovered = []
    seen = set()
    for root in roots:
        if not os.path.isdir(root):
            log("扫描根不存在：%s" % root)
            continue
        for path, _depth in iter_dirs(root, max_depth):
            kind = git_kind(path)
            if kind is None or path in seen:
                continue
            seen.add(path)
            discovered.append({"path": path, "kind": kind})
    for path, item in registrations.items():
        if path not in seen:
            seen.add(path)
            discovered.append({"path": path, "kind": "worktree"})

    def protected(path):
        for keep in keep_paths:
            if path == keep or inside(path, keep):
                return "keep", keep
        for personal in personal_dirs:
            if path == personal or inside(path, personal):
                return "personal", personal
        return None, None

    # 嵌套仓库：候选目录里又嵌了完整仓副本（子目录里存在 .git 目录）。
    repo_paths = [item["path"] for item in discovered if item["kind"] == "repo"]

    cleanable = []
    auto_clean_candidates = []
    confirm = []
    keep_items = []
    sizes = {}

    for item in discovered:
        path = item["path"]
        kind = item["kind"]
        size = dir_size(path)
        sizes[path] = size
        nested = [other for other in repo_paths if other != path and inside(other, path)]
        in_use = path_in_use(process_paths, path)

        if path in main_repos:
            entry = {
                "path": path,
                "kind": "main_repo",
                "size_bytes": size,
                "size_gb": gb(size),
                "reason": "主仓，永不建议删除",
            }
            keep_items.append(entry)
            continue

        reason_kind, owner = protected(path)
        if reason_kind:
            keep_items.append(
                {
                    "path": path,
                    "kind": reason_kind,
                    "size_bytes": size,
                    "size_gb": gb(size),
                    "reason": "在保留清单里（%s）" % owner,
                }
            )
            continue

        if kind == "worktree":
            gitdir = read_gitdir(path)
            registration = registrations.get(path)
            gates = {
                "status_clean": status_clean(path),
                "committed_on_remote": commit_on_remote(path),
                "no_recent_change": not has_recent_change(path, cutoff),
                "no_process": in_use is None,
                "unlocked": not is_locked(gitdir, registration),
            }
            failed = []
            reasons = []
            if gates["status_clean"] is not True:
                failed.append("status_clean")
                reasons.append(
                    "工作区有未提交改动或未跟踪文件"
                    if gates["status_clean"] is False
                    else "读不到 git status，无法确认是否干净"
                )
            if gates["committed_on_remote"] is not True:
                failed.append("committed_on_remote")
                reasons.append(
                    "HEAD 不在任何远端引用里，或无法确认已推送"
                )
            if not gates["no_recent_change"]:
                failed.append("no_recent_change")
                reasons.append("近 %g 小时内有文件改动" % recent_hours)
            if not gates["no_process"]:
                failed.append("no_process")
                reasons.append("有进程占用：%s" % in_use)
            if not gates["unlocked"]:
                failed.append("unlocked")
                reasons.append("worktree 被锁定")
            entry = {
                "path": path,
                "kind": "worktree",
                "size_bytes": size,
                "size_gb": gb(size),
                "branch": (registration or {}).get("branch"),
                "head": (registration or {}).get("head"),
                "main_repo": (registration or {}).get("main_repo"),
                "gitdir": gitdir,
                "registered": registration is not None,
                "gates": gates,
                "failed_gates": failed,
                "reasons": reasons,
                "nested_repos": nested,
            }
            if not failed:
                entry["reason"] = "五条安全门全部满足，可按 SKILL 的步骤删除"
                if registration is None:
                    entry["note"] = "没有在任何主仓的 worktree 登记里找到，删前先核对它属于哪个主仓"
                cleanable.append(entry)
            else:
                confirm.append(entry)
            newest = newest_mtime(path)
            head_time = head_commit_time(path)
            known = [t for t in (newest, head_time) if t is not None]
            last_activity = max(known) if known else None
            entry["last_activity"] = fmt_time(last_activity, tz)
            submodule = is_submodule_checkout(gitdir)
            if (
                not failed
                and not submodule
                and registration is not None
                and last_activity is not None
                and last_activity < stale_cutoff
            ):
                entry["auto_clean"] = True
                auto_clean_candidates.append(entry)
            else:
                entry["auto_clean"] = False
            continue

        # 独立克隆或一次性目录：只列建议，不自动删。
        newest = newest_mtime(path)
        pushed = commit_on_remote(path)
        reasons = ["独立克隆或一次性目录，没有用户明确确认不删"]
        if pushed is False:
            reasons.append("有未推送的提交")
        elif pushed is None:
            reasons.append("读不到远端状态，无法确认提交是否已推送")
        if newest is not None and newest > cutoff:
            reasons.append("近 %g 小时内有文件改动" % recent_hours)
        if in_use:
            reasons.append("有进程占用：%s" % in_use)
        if nested:
            reasons.append("里面嵌了完整仓副本：%s" % ", ".join(nested))
        confirm.append(
            {
                "path": path,
                "kind": "clone",
                "size_bytes": size,
                "size_gb": gb(size),
                "last_modified": fmt_time(newest, tz),
                "committed_on_remote": pushed,
                "gates": {
                    "status_clean": status_clean(path),
                    "committed_on_remote": pushed,
                    "no_recent_change": newest is None or newest <= cutoff,
                    "no_process": in_use is None,
                    "unlocked": True,
                },
                "reasons": reasons,
                "nested_repos": nested,
            }
        )

    # ---- 主仓被工作副本撑大 ----
    bloated = []
    for entry in keep_items:
        if entry["kind"] != "main_repo":
            continue
        repo = entry["path"]
        inside_bytes = 0
        containers = [
            os.path.join(repo, name)
            for name in WORKTREE_CONTAINER_NAMES
            if os.path.isdir(os.path.join(repo, name))
        ]
        for path, registration in registrations.items():
            if registration.get("main_repo") != repo or not inside(path, repo):
                continue
            if any(path == container or inside(path, container) for container in containers):
                continue  # 已由容器目录整体计入，避免重复
            inside_bytes += sizes.get(path) or dir_size(path)
        for container in containers:
            inside_bytes += dir_size(container)
        entry["worktrees_inside_bytes"] = inside_bytes
        entry["worktrees_inside_gb"] = gb(inside_bytes)
        entry["bloated"] = inside_bytes >= threshold_bytes
        if entry["bloated"]:
            bloated.append(repo)

    # ---- 是否值得提醒 ----
    notify_reasons = []
    for entry in disk:
        if entry.get("used_pct") is not None and entry["used_pct"] >= threshold_pct:
            notify_reasons.append(
                "%s 用量 %s%% 不低于 %g%%" % (entry["path"], entry["used_pct"], threshold_pct)
            )
    cleanable_bytes = sum(item["size_bytes"] for item in cleanable)
    if cleanable_bytes >= threshold_bytes:
        notify_reasons.append(
            "可清理残留约 %s GiB，不低于 %g GiB" % (gb(cleanable_bytes), threshold_gb)
        )
    for repo in bloated:
        notify_reasons.append("主仓 %s 被工作副本撑大" % repo)

    report = {
        "generated_at": datetime.now(tz).isoformat(timespec="seconds"),
        "tz_offset": tz_offset,
        "read_only": True,
        "roots": roots,
        "main_repos": main_repos,
        "keep_paths": keep_paths,
        "personal_dirs": personal_dirs,
        "disk": disk,
        "thresholds": {
            "threshold_pct": threshold_pct,
            "threshold_gb": threshold_gb,
            "recent_hours": recent_hours,
            "stale_months": stale_months,
            "stale_before": fmt_time(stale_cutoff, tz),
            "max_depth": max_depth,
        },
        "should_notify": bool(notify_reasons),
        "notify_reasons": notify_reasons,
        "process_check": {"method": method, "note": process_note},
        "cleanable": cleanable,
        "auto_clean_candidates": auto_clean_candidates,
        "confirm": confirm,
        "keep": keep_items,
        "orphan_worktrees": orphan_worktrees,
        "summary": {
            "cleanable_bytes": cleanable_bytes,
            "cleanable_gb": gb(cleanable_bytes),
            "auto_clean_candidates": len(auto_clean_candidates),
            "auto_clean_candidates_gb": gb(sum(item["size_bytes"] for item in auto_clean_candidates)),
            "confirm_bytes": sum(item["size_bytes"] for item in confirm),
            "confirm_gb": gb(sum(item["size_bytes"] for item in confirm)),
            "keep_bytes": sum(item["size_bytes"] for item in keep_items),
            "keep_gb": gb(sum(item["size_bytes"] for item in keep_items)),
            "orphan_worktrees": len(orphan_worktrees),
        },
    }

    json.dump(report, sys.stdout, ensure_ascii=False, indent=2)
    sys.stdout.write("\n")
    return 0


if __name__ == "__main__":
    sys.exit(main())
