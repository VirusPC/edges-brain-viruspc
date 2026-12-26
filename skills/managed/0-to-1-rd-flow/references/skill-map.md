# 阶段与 skill 速查

按 [SKILL.md](../SKILL.md) 的阶段编号，对照本仓现有的 skill。表中 skill 都是按需选用的可选参考。

| 阶段 | 可选参考的 skill | 适用场景 |
| --- | --- | --- |
| 全程通用 | `skills/managed/grill-plan-and-publish/` | 需要先理清取舍、细化方案并交付可审查链接时 |
| 全程通用 | `skills/referenced/html-plan/` | 方案已成形，只需做成中文页面交给用户审阅和批注时 |
| 全程通用 | `skills/referenced/handoff/` | 换人或换 Agent 接着做，需要交接文档时 |
| 1.1 环境初始化 | `.agents/skills/edges-onboarding/` | 需要接入 Edges 时 |
| 1.1 环境初始化 | `.agents/skills/edges-observe/` | 需要接上运行痕迹记录时 |
| 1.1 环境初始化 | `edges compose`（`.agents/skills/edges/references/compose.md`） | 使用 Edges 时，需要把个人大脑或外部 harness 的规范与 skill 挂入当前项目 |
| 1.1 环境初始化 | `edges projects`（Edges CLI） | 使用 Edges 时，准备多轮迭代，需要为该项目建立对应的 Edges Project |
| 1.2 规划排期节奏，并设置 routine 提醒 | `.agents/skills/edges/`（routines） | 需要创建或调整 routine 提醒时 |
| 1.2 规划排期节奏，并设置 routine 提醒 | `skills/referenced/loop-me/` | 想把重复性工作流问清楚、写成规格时 |
| 2.1 确定主题 | edges-memory-ask（`.agents/skills/edges/references/memory-ask/guide.md`） | 使用 Edges 时，在对应 Project 下检索已有调研结论、决策与经验 |
| 2.1 确定主题 | edges-memory-remember（`.agents/skills/edges/references/memory-remember/guide.md`） | 使用 Edges 时，把调研结论、决策与经验沉淀到对应 Project |
| 2.2 需求和产品调研，产出需求文档 | `skills/managed/grill-plan-and-publish/` | 需要理清需求取舍并交付可审查链接时 |
| 2.2 需求和产品调研，产出需求文档 | `skills/referenced/research/` | 某个问题要靠一手资料回答时 |
| 2.2 需求和产品调研，产出需求文档 | `skills/managed/horizontal-vertical-research/` | 需要对产品、公司或技术做横纵深度研究时 |
| 2.2 需求和产品调研，产出需求文档 | `skills/referenced/last30days/` | 需要了解近 30 天的讨论和动态时 |
| 2.2 需求和产品调研，产出需求文档 | `skills/managed/paper-10-questions/`、`skills/managed/summarize-ai-article/`、`skills/managed/summarize-ai-article-ultra/` | 调研材料是论文或文章，需要结构化阅读或摘要时 |
| 2.3 产品设计，产出产品文档 | `skills/managed/grill-plan-and-publish/` | 需要理清范围与优先级取舍并交付可审查链接时 |
| 2.3 产品设计，产出产品文档 | `skills/referenced/domain-modeling/` | 需要统一术语或记录设计决策时 |
| 2.3 产品设计，产出产品文档 | edges-create-tasks（`.agents/skills/edges/references/create-tasks/guide.md`） | 使用 Edges 时，把拆解出的任务落成 Edges Tasks，并归入对应 Project |
| 3.1 粗糙原型，交给用户试用 | `skills/referenced/prototype/`（Logic 分支） | 需要快速做一次性可交互原型时 |
| 4.1 视觉交互设计，产出设计稿 | `skills/referenced/prototype/`（UI 分支） | 探索多套视觉方向、对比变体时 |
| 4.1 视觉交互设计，产出设计稿 | `skills/referenced/impeccable/` | 做视觉和交互设计、评审或打磨界面时 |
| 4.2 技术评审，产出技术方案 | `skills/managed/grill-plan-and-publish/` | 需要理清技术选型取舍并交付可审查链接时 |
| 4.2 技术评审，产出技术方案 | `skills/referenced/writing-plans/` | 动手写代码前，需要把方案写成实施计划时 |
| 4.2 技术评审，产出技术方案 | edges-create-tasks（`.agents/skills/edges/references/create-tasks/guide.md`） | 使用 Edges 时，把技术方案拆出的任务落成 Edges Tasks，并归入对应 Project |
| 4.3 MVP，产出代码原型和讲解说明 | `skills/referenced/test-driven-development/` | 实现功能或修 bug，想先写测试时 |
| 4.3 MVP，产出代码原型和讲解说明 | `skills/managed/pr-comprehension-quiz/` | 开 PR 或审 PR，想确认人是否理解这次改动时 |
| 5.1 体验和评测 | `skills/referenced/impeccable/` | 体验评测涉及界面评审时 |
| 5.2 优化版本 | `skills/referenced/impeccable/` | 体验优化涉及界面评审、打磨或适配时 |
| 5.2 优化版本 | `skills/managed/grill-plan-and-publish/` | 优化取舍需要先理清并交付可审查链接时 |
| 5.2 优化版本 | edges-create-tasks（`.agents/skills/edges/references/create-tasks/guide.md`） | 使用 Edges 时，把待优化项落成 Edges Tasks，并归入对应 Project |
| 6.1 分发触达，拿收益 | `.edges/skills/managed/publish-article-as-post/` | 需要把笔记或介绍整理成对外成稿时 |
| 6.3 复盘，产出 future work | `.agents/skills/edges-dream/`、`.agents/skills/edges-observe/` | 使用 Edges 时，结合运行痕迹做复盘 |
| 6.3 复盘，产出 future work | `.agents/skills/edges-create-dream-routine/` | 需要为复盘设置定时 dream 例程时 |
| 6.3 复盘，产出 future work | `skills/managed/grill-plan-and-publish/` | 规划下一轮、需要先理清取舍并交付可审查链接时 |
| 6.3 复盘，产出 future work | edges-create-tasks（`.agents/skills/edges/references/create-tasks/guide.md`） | 使用 Edges 时，把复盘产出的下一轮 future work 落成 Edges Tasks，并归入对应 Project |
| 6.3 复盘，产出 future work | edges-tasks-classify（`.agents/skills/edges/references/tasks-classify/guide.md`） | 使用 Edges 时，把落成的 Tasks 按主题归入对应 Project |
| 收尾或交接 | `skills/managed/agent-workspace-cleanup/` | 工作区磁盘紧张、需要清理无用 worktree 时 |

## Edges 能力的来源

`.agents/skills/` 下现有的 Edges skill 是 `edges`、`edges-onboarding`、`edges-observe`、`edges-dream` 和 `edges-create-dream-routine`。edges-memory-ask、edges-memory-remember、edges-create-tasks、edges-tasks-classify，以及 `edges compose`、`edges routines` 的说明，都收在总入口 `.agents/skills/edges/` 的 `references/` 里；`edges projects`、`edges tasks`、`edges artifacts publish` 是 Edges CLI 的命令。

## 人类审查的交付方式

| 审查对象 | 可选方式 |
| --- | --- |
| 审文档、方案与取舍（需求文档、产品文档、技术方案、优化取舍、复盘与下一轮规划） | 需要多轮发问理清时，可参考 `skills/managed/grill-plan-and-publish/`；方案已成形、只需交给用户审阅和批注时，也可单独用中文 `skills/referenced/html-plan/` 打包，再通过 `edges artifacts publish` 发布链接 |
| 审可交互产物与界面（粗糙原型、视觉设计稿、MVP 代码原型、体验评测） | 可直接审真实产物本身；配套的讲解 HTML（如 4.3 讲解说明）或评测页，可按需直接用 `edges artifacts publish` 发布可访问链接 |

`skills/managed/grill-plan-and-publish/` 内部会用到 `skills/referenced/grill-with-docs/`、`skills/referenced/grilling/`、`skills/referenced/domain-modeling/`、`skills/referenced/research/` 和 `skills/referenced/html-plan/`，按它自身的依赖说明准备即可。
