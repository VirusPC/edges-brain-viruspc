---
metadata:
  edges-type: task
  edges-updated-at: '2026-12-14T21:21:26.470Z'
  edges-title: 梳理 Edges 主动和自动触发时机，在 skill description 和 AGENTS.md 里写清
  edges-tasks-status: backlog
  edges-task-priority: none
name: 梳理_edges_主动和自动触发时机在_skill_description_和_agentsmd_里写清
description: edges 没有梳理好主动和自动触发时机，skill description 与各仓 AGENTS.md 写法不一致；方案页已发布，待用户定稿。
---
**背景：**
2026-12-15 01:03（Asia/Shanghai），用户在 Grok Bot 对话里说：「我觉得edges没有梳理好主动和自动触发时机，没有在skilk description 和agentsmd里体现好」。起因是当天凌晨在 Codex 里改团队记忆的 Ask、Remember skill 时，用户指出这两个 skill 的 description 要讲清楚自动触发和主动触发的时机，并问 AGENTS.md 里要不要也写。助手核对后认为问题成立：2026-12-01 的 ADR 0062 把按类型写明的检索、沉淀时机从硬约束里拿掉，换成一句「用户提问时、agent 动手前，先根据 edges skill 查询」和一句「同时，注意随时沉淀新的内容」，但接手的 edges skill 没有把这些时机写清楚。

- 现状（助手核对，供之后 grill 参考）：edges skill 的 description 只写了「用户提问时、agent 动手前」去查，「需要沉淀时也加载」；正文里只有 memory 和 skills 两节讲了何时查，notes、tasks、routines、projects 只讲怎么操作。
- 现状：框架仓的 AGENTS.md 已换成 ADR 0062 的新文案，公开脑和私密脑的 AGENTS.md 仍保留旧的按类型时机，同一个规则在不同入口写法不一致。
- 关联：框架仓 VirusPC/edges 的 backlog 卡「让助手在做事前稳定读到大脑入口并先查记忆」（2026-11-23）提议把 edges-memory-ask 的触发条件扩大到开始或恢复 grill、出设计方案或做取舍判断之前，并提到上下文压缩后要重新查；该卡仍在 backlog。
- 进展：用户问「你觉得怎么整理比较合适？」并同意出一轮方案页。2026-12-15 01:15 全栈开发专家发布了「Edges 主动与自动触发时机整理」方案页，列了六个待用户决定的点（检索是否算自动触发、沉淀按类型怎么分、记忆主动写入后是否告知用户、时机分几处写、是否刷新两个大脑的 AGENTS.md、是否用新 ADR 修订 0062），都还没定案。当时助手说「任务卡这次先不记」，窗口内用户还没有回复方案页。
- 非目标：本卡只登记待办，不替用户选定方案页上的决定，也不在本卡 PR 里改 skill 或 AGENTS.md。

**目标：**
edges skill 的 description、edges 正文和各仓 AGENTS.md 能一致地写清：哪些时机由 agent 主动或自动触发检索与沉淀，哪些要先提议、等用户同意。

**动作（待方案页定稿后细化）：**
- 等用户对方案页的回答，按定稿修改 edges skill 的 description 与正文、框架仓和两个大脑的 AGENTS.md。
- 与 2026-11-23 那张卡的触发条件扩展合并考虑，避免两处写法冲突。
