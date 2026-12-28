# 工具与宿主约定

本文件记录各 Agent 工具把 worktree 放在哪里、各自的回收机制差在哪里，以及不同宿主上怎么调用只读扫描脚本 [scripts/residue-scan.py](../scripts/residue-scan.py)。清理流程本身在 [SKILL.md](../SKILL.md)，本文件只补目录与宿主细节。

## worktree 一般落在哪里

扫描时不要只看一个目录。常见位置：

- 仓内 `.worktrees/`：很多主仓把 worktree 放在自己目录里，并写进 `.gitignore`。这会让主仓目录看起来异常大，实际是工作副本堆在里面。
- `~/.codex/worktrees/`：Codex 风格的工作区目录。
- `.claude/worktrees/`：Claude Code 相关的工作区目录。
- `.manus/worktrees/`：Manus 桌面端创建并登记的 worktree，位于 `<项目>/.manus/worktrees/<id>`。它的界面与回收规则见 [Manus worktree management 对照](../.edges/notes/2026-12-13--manus-worktree-management-对照/INDEX.md)。
- Cursor 相关目录：Cursor 的 Agent 在自己的位置建工作区，路径随版本与任务变化，以 `git worktree list --porcelain` 的结果为准，不要按目录名猜。
- 自建的 worktrees 目录，以及散落的 `wt-*` 目录。

判断一个目录属于哪一类，看它的 `.git`：是文件且内容为 `gitdir: ...` 就是 worktree；是目录就是独立克隆或主仓。

## 各工具自带的回收机制

有的客户端自带 worktree 回收：设一个上限、按最近最少使用清理最旧的、清理前先存快照。这类机制只管它自己创建并登记的 worktree，管不到 Agent 或脚本在 shell 里随手克隆出来的一次性仓库副本，也管不到被忽略的产物和嵌套仓库。所以工作区清理仍然要自己分三类扫描，不能只依赖客户端的 worktree 上限。Manus 的具体做法、盲区与启示见上面那篇笔记；其他工具的回收机制各不相同，本文件只记结论：扫描以 `git worktree list --porcelain` 加文件系统为准，客户端界面只当线索。

## 宿主示例

### 共享云端 box 的每周例程

共享云端 box 上工作区根是 `/workspace`。例程每周扫描、分类、汇报；除 SKILL 第 5 节所说「超过 3 个月没活动、且干净、无未推送提交」的 worktree 可由周检自动清理外，其余不自动删：

```bash
python3 scripts/residue-scan.py \
  --root /workspace \
  --main-repo /workspace/example-repo \
  --keep /workspace/.cache \
  --threshold-pct 80 \
  --threshold-gb 5 \
  --tz-offset 8
```

保留清单（主仓、缓存目录）随宿主不同而不同，用 `--main-repo` 与 `--keep` 传，不要写进脚本。阈值含义：盘用量不低于 80%、可清理残留大约超过 5G、或主仓被工作副本撑大时，报告里的 `should_notify` 为真。

### 本机 macOS

```bash
python3 scripts/residue-scan.py \
  --root ~/code \
  --main-repo ~/code/example-repo \
  --keep ~/.cache
```

macOS 上没有 `/proc`，脚本会退到 `lsof`；本机连 `lsof` 都没有时跳过进程检查，并在报告的 `process_check` 里注明。

### 多根与配置文件

```bash
python3 scripts/residue-scan.py --root ~/code --root ~/work --main-repo ~/code/example-repo
python3 scripts/residue-scan.py --config cleanup.config.json
```

配置文件是 JSON，可写 `roots`、`main_repos`、`keep`、`personal_dirs`，以及 `threshold_pct`、`threshold_gb`、`recent_hours`、`stale_months`、`tz_offset`、`max_depth`。命令行同名参数覆盖配置。

`--stale-months`（默认 3）决定报告里 `auto_clean_candidates` 的门槛：登记在册的 worktree，最后活动时间（工作副本内文件最新修改时间与 HEAD 提交时间中较晚者）早于运行时间往前推这么多个月，且五条安全门全部满足时列入。脚本只列出，不删除。
