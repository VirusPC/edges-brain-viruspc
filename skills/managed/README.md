# skills/managed

不绑定 Edges 的通用 skill。跨机靠 Compose 挂本脑仓即可用，不再做全局 `~/.agents` 安装，也不再打 `shared-extensions@*`。

本仓维护向 skill 仍在 [`.edges/skills/managed/`](../../.edges/skills/managed/README.md)（现有 `linux-nas-direct-link`）。`.edges/skills` 是本仓 materials，不放这批通用 skill。

## 索引

- [agent-workspace-cleanup](agent-workspace-cleanup/SKILL.md) — 多 Agent 开发工作区（本机或云端沙箱）磁盘紧张、仓库体积异常膨胀、或要清理无用 worktree / 一次性克隆目录时使用。先分三类再判断安全，不碰主仓和还在用的目录；只读扫描脚本在 `scripts/residue-scan.py`，各工具与宿主的目录约定在 `references/tool-and-host-conventions.md`。
- [horizontal-vertical-research](horizontal-vertical-research/SKILL.md) — 当用户想要对某个产品、公司、技术概念或人物做一份完整的深度研究报告时使用。采用横纵分析法：纵向还原发展史与决策逻辑，横向对比竞品与生态位。
- [learn-repo](learn-repo/SKILL.md) — 当用户想长期学习、精读某个外部代码仓库，并把它关联进 teaching 教学工作区时使用。以 git submodule 挂到对应主题的 `repos/` 下，并在 RESOURCES.md 登记。
- [paper-10-questions](paper-10-questions/SKILL.md) — 当用户想要系统性地阅读、分析、审阅、总结或批判一篇学术论文时使用。应用沈向洋的「论文十问」做结构化分析。
- [pr-comprehension-quiz](pr-comprehension-quiz/SKILL.md) — 开 PR 或审 PR 时，同时出一份中文选择题理解问卷（HTML），发布后把链接交给人作答；人应在答对后再合并。出题本身也可暴露文档或实现缺口。
- [summarize-ai-article](summarize-ai-article/SKILL.md) — 当用户想要快速理解一篇 AI 技术文章的核心时使用：问题、解法、效果，加上后续行动建议和与最新进展的关联。要落盘的完整笔记改用 summarize-ai-article-ultra。
- [summarize-ai-article-ultra](summarize-ai-article-ultra/SKILL.md) — 当用户想把一篇文章或页面整理成可归档的中文结构化笔记时使用。按 Facts、Insights、Actions 组织，输出 `YYYY-MM-DD--主题简述.md`。
- [weekly-ai-blogs-digest](weekly-ai-blogs-digest/SKILL.md) — 汇总一段时间内的 AI / AI Coding 进展。按准备、清洗、总结三阶段写入数据仓库，产出到 summary/；发布收尾在 `references/publish/`。具体 URL 由 routine 给出。阶段入口在 `references/`。
- [langfuse-memory-ask-audit](langfuse-memory-ask-audit/SKILL.md) — 从自建 Langfuse 抽取 `edges-memory-ask` 相关 traces 的真实工具执行链，汇总启发式模式，并可写入/更新观测用 Dataset。
- [llm-arena-marked-chart](llm-arena-marked-chart/SKILL.md) — 当需要把 LLM Arena（或同类）排行榜画成带红圈/NEW 标注的 SVG 与 PNG 时使用。输入 Arena JSON 或显式模型名，输出矢量源和导出图。
- [grill-plan-and-publish](grill-plan-and-publish/SKILL.md) — 当用户要先把一个方案或任务细化清楚再动手时使用，例如说「先 grill 一下」「出个方案」「细化这个任务」。按顺序做：先检索记忆，再按轮 grill，适时调研；每轮的问题和建议做成中文 html-plan 并发布链接；每轮的决定先写进 ADR 和术语表，再进入下一轮或开工。
- [unstructured-text-audit](unstructured-text-audit/SKILL.md) — 当用户要审计或精简仓库里面向 agent 的非结构化文字时使用，例如 AGENTS.md、skills、rules、架构或规格文档。按盘点分类、删减并强制执行、盲测消融 eval、汇报并删除四步做，提示词原文可直接复制。
- [0-to-1-rd-flow](0-to-1-rd-flow/SKILL.md) — 从 0 到 1 的需求研发流程。由人指挥 Agent 队逐步完成，并审查每一步的结果。主题可以是用户给出的 topic，也可以通过模拟采访产出 topic。
- [viruspc-research-multi-harness](viruspc-research-multi-harness/SKILL.md) — 当用户要对一个主题做 deep research 时使用。用 Mac mini 上当前已登录的所有 harness 分别做 deep research，保留每个 harness 的研究原文，再写一份汇总。
- [viruspc-setup-new-machine-harness](viruspc-setup-new-machine-harness/SKILL.md) — 当要在一台新机器上装好 peng cheng 要用的 coding harness 时使用。目标是装上他要的 harness，给该登录的登录，并配好环境，让它们能直接用。
