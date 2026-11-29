---
metadata:
  edges-type: task
  edges-updated-at: '2026-11-29T10:55:19.105Z'
  edges-title: 日复盘开出 PR 后紧跟一份 review HTML 审阅页
  edges-tasks-status: backlog
  edges-task-priority: none
name: 日复盘开出_pr_后紧跟一份_review_html_审阅页
description: 每日对话沉淀开出日复盘 PR 后，应紧接着生成一份供人审阅的 review HTML 页面，方便直接看当日沉淀，而不是只拿到 PR 链接。
---
**背景：**
2026-11-29（Asia/Shanghai），在合并近日日复盘 PR（含 [#631](https://github.com/VirusPC/edges-brain-viruspc/pull/631)、[#632](https://github.com/VirusPC/edges-brain-viruspc/pull/632)）之后，peng cheng 要求记下一项后续工作：「记录一个 task，复盘后应该紧跟一个 review html 页面」。意思是每日对话沉淀开出日复盘 PR 之后，应立刻跟上一份供人审阅的 review HTML 页面。本卡只记录这件事，开卡时不实现，也不改 routine 或 skill。

- 现状：`.edges/routines/daily-conversation-deposit/` 的现行做法是把当日复盘和沉淀候选写成文件并开到 main 的 PR，审阅放在 PR 上，对话里只回 PR 链接，不会再生成或发布一份审阅用的 HTML 页。
- 仓库里已经有可复用的审阅页做法，实现时应引用它们，不要另起一套页面形态：
  - CLI：`edges tasks review-page`（由 groups+items JSON 渲染 Project 任务审阅 HTML，不写看板）
  - 预览发布：`edges artifacts publish`（短生命周期公开 URL）
  - Project `2026-09-09--agent-clients-ux` 下的 Tasks review / review-page 工作（已完成的持久站点与三列审阅壳，以及写回仓等后续卡）
  - 相关但不等于本卡：根板「给个人大脑单独的 tasks 看板页」是常驻看板站点；记忆 `project_grill_memory_ask_then_html_plan` 是任务细化时出 html-plan。本卡针对的是日复盘交付后紧跟的那一次审阅页。
- 预期：日复盘 PR 开出后，人可以打开一页 HTML 审阅当日沉淀，而不只是在 GitHub PR 上翻 diff。
- 非目标：开这张卡时不改 `.edges/routines/daily-conversation-deposit/` 的 INDEX 或 SKILL，也不实现或发布页面。页面具体展示什么、如何接到例程步骤，留到后续 grill。
- 关联：用户原话「记录一个 task，复盘后应该紧跟一个 review html 页面」；例程 [`.edges/routines/daily-conversation-deposit/`](../../../routines/daily-conversation-deposit/)；近期复盘 PR [#631](https://github.com/VirusPC/edges-brain-viruspc/pull/631)、[#632](https://github.com/VirusPC/edges-brain-viruspc/pull/632)；[Tasks review / review-page 写回仓接口](../../../projects/2026-09-09--agent-clients-ux/tasks/backlog/2026-09-21--Tasks-review-review-page-写回仓接口/INDEX.md)；[给个人大脑单独的 tasks 看板页](../2026-11-15--给个人大脑单独的-tasks-看板页/INDEX.md)。

**目标：**
每日对话沉淀开出日复盘 PR 之后，紧接着有一份可供人审阅的 review HTML 页面。

**动作：**
- 实现时复用已有的 `edges tasks review-page`、Tasks review 审阅页和 `edges artifacts publish`，不另起一套页面形态。
- 页面内容范围、以及接到例程哪一步，先 grill 再改 skill。
