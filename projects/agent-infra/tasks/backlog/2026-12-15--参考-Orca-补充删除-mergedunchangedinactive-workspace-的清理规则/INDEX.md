---
metadata:
  edges-type: task
  edges-updated-at: '2026-12-15T08:41:51.474Z'
  edges-title: 参考 Orca 补充删除 merged、unchanged、inactive workspace 的清理规则
  edges-tasks-status: backlog
  edges-task-priority: none
name: 参考_orca_补充删除_mergedunchangedinactive_workspace_的清理规则
description: >-
  参考 Orca 自动工作区清理里删除已合并、没有改动、不活跃工作区的三类规则及其保护条件，补充磁盘清理 skill
  agent-workspace-cleanup。
---
**背景：**
2026-12-15 16:37（Asia/Shanghai），用户在 Grok Bot 的对话里说：「记录个优化方向，参考orca补充下 删除 merged\unchanged\inactive workspace」，并附上了 Orca（stablyai/orca）「Automatic workspace cleanup」（自动工作区清理）设置对话框的截图。于是记下这个优化方向。

截图里 Orca 的设置内容如下：
- Delete merged workspaces（删除已合并的工作区，标为 Recommended，即推荐）：对应的拉取请求已经合并，并且工作区里的内容都已经包含在合并结果里。
- Delete unchanged workspaces（删除没有改动的工作区）：相对默认分支没有新的提交，也没有编辑。
- Delete inactive workspaces（删除不活跃的工作区）：30 天没有活动。
- Advanced（高级）：自动化和编排 worker 的工作区，截图里是折叠起来的。
- Protection（保护），Always kept（始终保留）：置顶的工作区、正在运行的 agent 或终端、编辑器里未保存的修改、未提交的改动、未推送的提交（在具名分支上的 bot 工作区会保留它的分支）。
- 开关 Keep workspaces with ignored files（保留含有被忽略文件的工作区），截图中是打开的：像 .env 和本地配置这样的文件删掉后无法恢复；node_modules 和构建产物不算在内；这条保护不适用于 Delete finished bot workspaces（删除已结束的 bot 工作区）规则。
- 每条规则下面都有「N matching now」（当前匹配 N 个）的预览，对话框底部有 Cancel 和 Apply 按钮。

Orca 的文档和源码里也有这部分说明：自动清理的规则默认关闭，开启前可以先预览会匹配哪些工作区。见 [Orca 文档 worktrees.mdx 的 Automatic workspace cleanup 一节](https://github.com/stablyai/orca/blob/f44de5c507c2a333c81d3e8c52e8a385095fbfb8/docs/site/content/docs/model/worktrees.mdx#L138)和[设置界面的英文文案](https://github.com/stablyai/orca/blob/f44de5c507c2a333c81d3e8c52e8a385095fbfb8/src/renderer/src/i18n/locales/en.json)。

- 相关现状：磁盘清理 skill 是 `skills/managed/agent-workspace-cleanup/`，2026-12-13 由 box-disk-cleanup 改名而来（大脑 PR #663）。它自己的 `.edges/` 下有笔记，其中包括一篇 Manus worktree 管理对照笔记。skill 正文目前判断 worktree 能不能删时要同时满足五条：工作区干净、提交已经在远端、近 2 小时内没有人改过文件、没有进程占用、没有被锁定；例程一节写的是定时检查只扫描、分类和汇报，不自动删。Grok Bot 工作盘的每周残留检查自 2026-12-14 起有一条例外：超过 3 个月没有活动的 git worktree，在干净、没有未推送提交、没有进程占用时可以自动删除，删除用 `git worktree remove` 且不加 `--force`，分支保留，删完告诉用户；其余情况仍然只汇报，等用户同意后再删。
- 关联：用户发来的 Orca 截图；skill `skills/managed/agent-workspace-cleanup/`。

**目标：**
参考 Orca 自动工作区清理里「删除已合并、没有改动、不活跃的工作区」这三类规则，以及它的保护条件，补充磁盘清理 skill `agent-workspace-cleanup`。
