---
name: agent-workspace-cleanup
description: 多 Agent 开发工作区（macOS/Linux 本机或云端沙箱）磁盘紧张、仓库体积异常膨胀、或要清理无用 worktree / 一次性克隆目录时使用。先分三类再判断安全，不碰主仓和还在用的目录。
---

# 多 Agent 工作区清理

多个 Agent 共用一个工作区时，任务工作区（git worktree）和一次性仓库副本很容易把磁盘占满。清理前先判断，不要猜。各工具与宿主把 worktree 放在哪里、宿主上怎么调用脚本，见 [references/tool-and-host-conventions.md](references/tool-and-host-conventions.md)；只想要一份只读扫描报告时，用 [scripts/residue-scan.py](scripts/residue-scan.py)。

## 1. 先把目录分成三类

- **git worktree**：用各主仓的 `git worktree list --porcelain` 汇总。常见位置是仓内 `.worktrees/`、各工具自建的 worktree 目录（见 references），以及散落的 `wt-*` 目录。它的 `.git` 是一个文件，内容是 `gitdir:` 指向主仓的那一行。
- **独立克隆或一次性目录**：自己有 `.git` 目录，或者里面又嵌了一份完整仓副本，体积常接近一整份仓。不能当 worktree 删。
- **主仓**：正在使用的仓库本身，永远不删。

某个仓看起来异常大时，先拆开 `.git`、正文内容、以及被忽略的 worktree 目录。往往是后者堆着很多没删的工作副本。

## 2. 扫描

1. 用 `df -h` 看工作区所在盘用了多少。
2. 对每个主仓跑 `git worktree list --porcelain`，再跑 `git worktree prune --dry-run` 看已经失效的登记。
3. 用 `du` 看大目录，并按上一节分成三类。
4. 查有没有进程的工作目录或打开的文件落在这些路径里（包括网站预览、守护进程）。

这一步可以直接交给只读脚本，它不删除、不移动、不修改任何东西：

```bash
python3 scripts/residue-scan.py --root <工作区根> --main-repo <主仓路径>
```

脚本输出 JSON 报告，分成 `cleanable`（满足全部安全门）、`confirm`（要人确认）、`keep`（永不建议删）三组，并给出磁盘用量与是否值得提醒。完整参数看 `python3 scripts/residue-scan.py --help`，各宿主的调用示例看 references。

## 3. worktree：什么算「不用」

必须同时满足才能删：

1. `git status --porcelain` 为空。除构建产物外，未跟踪文件也算有改动。
2. 提交已在远端（某个远端分支能拿到这个提交，或对应的合并请求已合入／已关闭，且与该提交一致）。分离头部也要能在远端找到。
3. 近 2 小时内目录里没有人改过文件（排除 `.git`）。
4. 没有进程的工作目录或打开的文件落在这里。
5. 没有被锁定。

任一条不满足就留下，并记下原因。

删的时候用 `git worktree remove <路径>`，不要一上来加 `--force`。只有当失败原因只是子模块没检出、或工作区缺少构建产物时，核对正文的 gitlink 没有变化之后，才可以加 `--force`。删完对各主仓跑 `git worktree prune`。不要删分支，不要删主仓。

## 4. 独立克隆和一次性目录

先看用途、最近修改时间、有没有进程占用、有没有未推送的提交、是否还有人在用。没有用户明确确认，只列建议，不要动。

就算用户说「把确定没用的删掉」，也要留下：

- 主仓
- 近期还在用的（网站预览、评审材料、还没做完的任务）
- 有未提交改动的
- 和远端有分叉、又不能确认这些提交已经在远端的

删之前再确认 `.git` 是独立仓的目录，不是指向别处主仓的 worktree 文件。是 worktree 就回到上一节处理，不要直接 `rm`。

## 5. 例程里怎么用

定时检查只扫描、分类和汇报，**不要自动删**。只有用户当次明确说可以删时，才按上面的安全条件删。

## 6. 汇报

说清楚：删了哪些（路径、分支、大小）、留了哪些及原因、清理前后的可用空间。对不能当 worktree 删的大目录，只给建议、不主动删。
