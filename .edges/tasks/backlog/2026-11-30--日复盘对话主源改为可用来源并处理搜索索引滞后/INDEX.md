---
metadata:
  edges-type: task
  edges-updated-at: '2026-11-29T21:25:12.186Z'
  edges-title: 日复盘对话主源改为可用来源并处理搜索索引滞后
  edges-tasks-status: backlog
  edges-task-priority: medium
name: 日复盘对话主源改为可用来源并处理搜索索引滞后
description: ReadTranscript 在例程里读不了其他助手，子运行曾因此卡死；搜索索引又滞后 10 小时以上。主源写法要和实际一致，并补上滞后空缺。
---
**背景：**
日复盘例程 `.edges/routines/daily-conversation-deposit/SKILL.md` 现在把 ReadTranscript 写成对话主源：逐个传 agent_id 读每个助手。实际运行里，这条路径走不通，已经连着出问题：

- 2026-11-29 日复盘的「范围」已经写明：自动化运行里 ReadTranscript 只能读本助手「日复盘」的会话，传其他 agent_id 会被拒。那一次改读本机搜索索引（`search-index.db`）按 agent_id 导出，才拿到其他助手的对话。
- 2026-11-30 的 05:00 例程子运行卡在 ReadTranscript，什么都没产出。后来按 11-29 的做法改用搜索索引导出，才补跑完成（见 [2026-11-30 日复盘](../../../../.edges/dream/daily-conversation-deposit/2026-11-30T05-00-00+08-00/INDEX.md)）。
- 搜索索引本身也有明显滞后：11-29 那次最新一条比窗口结束晚约 13.9 小时，11-30 这次约 9.9 小时。滞后期间的对话日复盘看不到，只能等下一天的窗口。窗口按 24 小时滚动，滞后时段可能在两天之间都漏掉。Langfuse 旁路（Grok Bot Turn）这两次的截止时间也和索引差不多，补不上这段空缺。
- 关联：旁路卡 [日复盘旁路接入 Langfuse](../2026-10-25--日复盘旁路接入-LangfuseCodexCursorGrok-主源仍用-ReadTranscript/INDEX.md)（主源仍写 ReadTranscript）；[日复盘开出 PR 后紧跟 review HTML 审阅页](../2026-11-29--日复盘开出-PR-后紧跟一份-review-HTML-审阅页/INDEX.md)。

**目标：**
日复盘的对话主源和 Skill 写法一致，子运行不会卡在读不了的接口上。每次运行都能看清索引覆盖到哪里，滞后造成的空缺不会悄悄漏掉。

**动作：**
- 改 SKILL：主源写成实际能用的方式（搜索索引按 agent_id 导出，或其他已确认可用的接口），ReadTranscript 只用于本助手会话或作补充。
- manifest 和「范围」固定记录索引最新时间戳和滞后时长。
- 决定滞后时段怎么补：窗口起点改成接上次索引截止时间，或在下一次运行时补扫上次的空缺。
