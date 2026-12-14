---
metadata:
  edges-type: task
  edges-updated-at: '2026-12-14T21:21:29.606Z'
  edges-title: 把 Agent 会话导出 Langfuse 的读写实现收进框架 edges-observe
  edges-tasks-status: backlog
  edges-task-priority: none
name: 把_agent_会话导出_langfuse_的读写实现收进框架_edges_observe
description: 把各客户端会话导出到 Langfuse 的读写实现收进框架包，挂在 edges-observe 下，并按客户端列出读取兼容方式；方案页已发布，待用户拍板。
---
**背景：**
2026-12-14 21:12–21:28（Asia/Shanghai），用户在 Grok Bot 对话里查看修复 Grok Bot 会话导出 Langfuse 409 的 PR（公开脑 [brain#670](https://github.com/VirusPC/edges-brain-viruspc/pull/670)，仍开放）时问：「诶，export 不是在 edges skill 里么」「edges-observe」，接着问「很多客户端是不是可以直接兼容掉」「为啥不放框架包。」，并提出：「读的那一部分也放进去，列出各种客户端的兼容方式不就好了」。

- 现状：edges-observe 的 references 里，Grok Bot 和 Codex Cloud 两份参考写明导出或轮询脚本不随包发布，由接入方在自己的 routine 里实现。这是 2026-10-25 迁移时任务卡的默认做法，当时没有写理由。Grok Bot 的导出实现目前在公开脑 `projects/routines/grokbot-langfuse-export/`；Cursor Cloud 的 hooks 模板已在包里；本机 Codex、Cursor、Claude Code、OpenCode、Pi 走官方插件。
- 用户已定的方向（助手转述）：把 Agent 会话导出到 Langfuse 的完整实现，读和写两半都收进框架包 VirusPC/edges，挂在 edges-observe 下面；读的那一半按客户端分别列出兼容方式，不再是「框架只给大纲，脚本由接入方自己实现」。
- 进展：用户同意先只出方案。全栈开发专家发布了「Langfuse 导出收进 edges-observe」方案页，列了六个待拍板的决定：导出核心的命令形式（推荐新顶层命令，但与框架仓根 AGENTS.md「不为 observation 发明命令」冲突，需先改规则并补 ADR）、写入端实现、Grok Bot trace id 规则、Grok Bot 读取适配器、Codex Cloud 轮询适配器是否默认开启、#670 的处理顺序。窗口内用户还没有回复方案页。
- 非目标：本卡只登记待办，不替用户选定方案页上的决定，也不在本卡 PR 里改代码。

**目标：**
Agent 会话导出到 Langfuse 的读写实现收进框架包并挂在 edges-observe 下，按客户端列出读取兼容方式；各接入方的 routine 收缩为调度和环境变量。

**动作（待方案页定稿后细化）：**
- 等用户对方案页六个决定的回答，再按定稿实施。
- 与仍开放的 #670 协调合并顺序，并处理「不为 observation 发明命令」这条规则是否要改。
