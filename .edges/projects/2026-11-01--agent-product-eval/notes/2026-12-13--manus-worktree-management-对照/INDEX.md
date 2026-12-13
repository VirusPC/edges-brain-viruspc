# Manus worktree management 对照

## 本笔记回答什么问题

Manus 桌面端设置页里的 worktree 管理管哪些对象、不管哪些对象，以及它对多 Agent 工作区清理有什么启示。

## 摘要

Manus 桌面端在 Data controls 下的 Worktree management 里给所有项目共用一个全局上限，默认 30，超限时按最近最少使用清理最旧的 worktree，清理前先存本地 code snapshot，目录正被使用或快照失败时原地保留，清理不删任务本身。它只管登记在 `.manus/worktrees/` 下的 worktree，看不到 Agent 和脚本随手克隆出来的一次性仓库副本，也管不到快照排除的被忽略产物和嵌套仓库，所以工作区清理仍然要自己分三类扫描。

## 唯一真源

全文在 [Manus 的 worktree 管理是怎么做的，对工作区清理有什么启示](../../../../../skills/managed/agent-workspace-cleanup/.edges/notes/2026-12-13--manus-worktree-management-对照/INDEX.md)，本条只做交叉引用，不复制全文。

## 补充说明

- 归属 Project：`2026-11-01--agent-product-eval`（Agent产品评测）
- 观察时间：2026-12-13，Manus 桌面端设置页
