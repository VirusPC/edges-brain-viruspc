---
metadata:
  edges-type: task
  edges-updated-at: '2026-12-27T21:26:40.732Z'
  edges-title: 补详细八个 Harness 上下文构成与提示词缓存的可视化
  edges-tasks-status: backlog
  edges-task-priority: medium
name: 补详细八个_harness_上下文构成与提示词缓存的可视化
description: >-
  2026-12-27 18:19 用户要求把 Memory、时间戳、AGENTS.md、skills 以及图片、音频、视频、PDF
  引用等上下文元素写得更详细，并增加可视化；窗口内没有完成回报。
---
**背景：**
2026-12-27 16:44（北京时间），用户在「IT资产管理」里要求把 Deep Research 的结论讲一下或可视化。16:49 用户说看起来不够详细。17:58 用户要求 publish artifacts，助手把详细版调研页发布到 Edges Artifacts。18:19 用户又说：「感觉很多元素没详细指出。例如：Memory、时间戳、AGENTS.md、skills 等，我想再详细些。」同一分钟又说：「另外，多可视化」。18:20 用户补充：「还有图片&音频&视频&pdf 引用啥的上下文元素」。助手回复会逐个补这些元素，并多加图。窗口内没有后续完成回报。研究结果此前按用户要求放在仍开放的 PR #708（Harness 架构研究 Project）。该 PR 在 2026-12-27 16:07（北京时间）之后没有再更新。

**目标：**
把八个学习目标 Harness 的上下文构成与提示词缓存说明补详细，覆盖 Memory、时间戳、AGENTS.md、skills，以及图片、音频、视频、PDF 等附件引用这些上下文元素，并增加可视化。结果仍归入 PR #708 的 Harness 架构研究，不另起一份重复调研。

**动作：**
- 对照 PR #708 里已有的汇总和调研原文，找出 Memory、时间戳、AGENTS.md、skills，以及图片、音频、视频、PDF 引用还没写细的地方。
- 按每个 harness 说明这些元素何时进入请求、放在哪里，以及变化后会不会影响提示词缓存。
- 增加可视化，并在需要时更新已发布的调研页。

**完成标准：**
- [ ] Memory、时间戳、AGENTS.md、skills 这些上下文元素已按 harness 写明进入请求的时机、位置和对缓存的影响。
- [ ] 图片、音频、视频、PDF 等附件引用已补进说明。
- [ ] 可视化比 2026-12-27 已发布的详细版更多，用户能直接看到上述元素。
