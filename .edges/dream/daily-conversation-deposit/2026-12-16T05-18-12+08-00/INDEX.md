# 2026-12-16 日复盘

## 范围

- 时间窗：2026-12-15 05:16:00 至 2026-12-16 05:18:12（Asia/Shanghai）。from 接上一窗（2026-12-15 日复盘）的 to，to 取本次运行开始时刻。
- 入口与 Skill 来自 VirusPC/edges-brain-viruspc 默认分支 main，commit `92f30f36dc919ba9b2a15d4097cb2b28e392bd2e`（`.edges/routines/daily-conversation-deposit/` 的 INDEX.md + SKILL.md，同一 commit）；edges-dream、edges-observe 用已发布的 `@viruspc/edges` 0.9.0。入口是 Compose 工作区根 VirusPC/edges-workspace-viruspc，先读它的根 AGENTS.md，去向按公开脑根 AGENTS.md 判断。
- 本次运行开始时刻：2026-12-16T05:18:12+08:00（定时触发）。当日复盘写入路径：`.edges/dream/daily-conversation-deposit/2026-12-16T05-18-12+08-00/INDEX.md`。
- Langfuse：经 edges-observe 拉取成功，`status=ok`，共 255 条根级 observation，1 页拉完：`Grok Bot Turn` 123 条、`Codex Turn` 63 条、`Codex Subagent Turn` 1 条，另有 68 条是 Langfuse 评测器运行记录（`Execute evaluator: user_disagreement_llm`），不是对话，只计入覆盖。按 `Cursor Turn` 补拉为 0 条，其余 turn 名补拉没有新增。落盘 `~/.local/share/edges/observe/langfuse/2026-12-16T05-19-12+08-00/`（含 `pull.json`），往期拉取目录未改动。运行环境本身只有 Langfuse 公私钥、没有地址变量，本次拉取前载入了本机 Langfuse 配置以取得地址；地址、密钥、原始 transcript 与 Langfuse 原始 payload 都不入库。
- 覆盖：对话类 187 条，最早一条在 2026-12-15 10:56，最晚一条在 2026-12-16 01:44（Asia/Shanghai），都带可核对的正文。
- 读到的助手：Grok Bot 各助手——通用 54 条、Grok Bot 51 条、全栈开发专家 9 条、Coding Agent 专家 6 条、Agent Memory 专家 1 条、日复盘 1 条、通用-辅助-2 1 条；以及本机 Codex 的五个会话（64 条）。没有读到 Cursor 的 turn，这里只如实记为「本窗没读到」。
- 上篇状态：2026-12-15 日复盘（目录 `2026-12-15T05-16-00+08-00`）当时已提交并推到分支 `dream/daily-2026-12-15T05-16-00`，但开 PR 的批准卡过期，至今没有 PR，内容也没进 main。它落的两张任务卡本窗没有被对话再次处理，所以随本篇一起带进本次 PR，交给人审。
- 去重核对：公开脑仍开放 [brain#667](https://github.com/VirusPC/edges-brain-viruspc/pull/667)（周检自动清理超过 3 个月没活动的干净 worktree）、[brain#670](https://github.com/VirusPC/edges-brain-viruspc/pull/670)（Grok Bot Langfuse 导出 409 修复）、[brain#647](https://github.com/VirusPC/edges-brain-viruspc/pull/647)（harness-runtime-internals 教学主题）；私密脑没有开放 PR。窗口内对话中新建并已合并的有公开脑 #673–#681，以及框架仓 VirusPC/edges #159–#164。

## 建议补充内容清单

- 公开脑（任务，自上篇带入）：梳理 Edges 主动和自动触发时机，在 skill description 和 AGENTS.md 里写清。来自 2026-12-15 日复盘，当时分支已推但没有开 PR，卡未进 main，本窗也没有新的处理。写入路径：`.edges/tasks/backlog/2026-12-15--梳理-Edges-主动和自动触发时机在-skill-description-和-AGENTSmd-里写清/INDEX.md`。
- 公开脑（任务，自上篇带入）：把 Agent 会话导出 Langfuse 的读写实现收进框架 edges-observe。同样来自 2026-12-15 日复盘，未开 PR、未进 main。写入路径：`.edges/tasks/backlog/2026-12-15--把-Agent-会话导出-Langfuse-的读写实现收进框架-edges-observe/INDEX.md`。
- 索引登记：`.edges/tasks/README.md` 补了上面两张卡的两行（与上篇分支上的登记行一致）。
- 私密脑：本次没有新的私人候选需要另开 PR。
- 已由对话直接落库，不重复：task 和 routine 都对应到运行日志（框架仓 #159）；补充更多人和 Agent 协作的材料，含 plugins、T3 Code 与 Mira 对比（#673、#677）；溯源卡补原始数据源优先级（#674）；阅读《12 篇 Agent Engineering 顶会论文》并补 Harness²（#675）；参考 Orca 补充清理规则（#676）；AI 工作流与最佳实践 Project 合并及 Lauren Tan 整理笔记（#678）；Impeccable 教学第 1 课（#679）；审计提示词原文笔记（#680）；unstructured-text-audit 与 correct 两个 skill（#681）；sub project 列表为空的 bug 卡及 mv 命令补充（框架仓 #160）；compose 挂上后所有材料都应能处理到被组合仓内容的紧急卡及梳理笔记（框架仓 #161、#163）；Compose 区分团队可回溯登记与个人隐藏登记（框架仓 #162）；两张 compose 卡互相关联并记下三种 Project（框架仓 #164）。
- 不做：PTC 跑通的代码存成 skill 复用、skill 里放 PTC 脚本。助手解释了做法并提议「可以帮你记一张任务卡」，用户没有采纳，属于助手提议但未采纳；其余是问答。
- 不做：Codex 中 Team Memory 的设计与实现（多服务多 scope 检索、servers → teams → scopes 分层、skill 脚本拆到 scripts/、插件包版本与会话更新检查、onboarding 改名、接入时安装上报 hooks、Antigravity 支持）。这是该项目仓库自己的设计与实现，决定已写进该仓库。
- 不做：Codex Record & Replay 录制发布镜像流程并生成技能。一次性操作已完成，技能落在用户本机 Codex，后续不需要在大脑里登记。
- 不做：从 Langfuse 还原简历内容、删除 Langfuse trace 的操作说明。前者涉及他人个人信息，不写公开仓，也没有要跟进的事项；后者是操作问答。
- 不做：长期维护项目如何保证设计原则一致、DESIGN.md 与配套 skill。讨论最终落到学习 Impeccable，课程已由 #679 入库。
- 不做：compose 与 submodule、subtree、直接登记的比较。用户随后定下的两种登记方式和三种 Project 已写进框架仓 #162、#164。
- 不做：brainstorming 与 grill-with-docs 的区别、橡皮鸭调试、Codex 或 Orca 自定义输出卡片、快手「日不落」跨端文章与阿里字节美团对比、方言词义、Grok Bot 负责人是谁。纯问答或检索，没有可跟进的事项。
- 不做：更新 edges workspace 及其子模块、把大脑 skills 同步到本地用户目录、派编码任务优先用 MiniMax Code 再 Kimi Code 再 Codex。前两项是一次性操作；派活顺序已有公开脑记忆 `project_dispatch_minimax_code_m4_first`。
