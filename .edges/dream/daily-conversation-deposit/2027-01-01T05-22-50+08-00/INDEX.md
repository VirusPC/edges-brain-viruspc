# 2027-01-01 日复盘

## 范围

- 时间窗：2026-12-31 05:21:01 至 2027-01-01 05:23:54（Asia/Shanghai）。from 取上一窗拉取的结束时刻，to 取本次拉取开始时刻。
- 入口与 Skill 来自 VirusPC/edges-brain-viruspc 默认分支 main，commit `5950c1aa621928c36f6530d4ddd863d9a443f38a`（`.edges/routines/daily-conversation-deposit/` 的 INDEX.md + SKILL.md，同一 commit）。流程按 edges-dream，痕迹经 edges-observe 的 Langfuse 后端拉取。入口是 Compose 工作区根 VirusPC/edges-workspace-viruspc，先读它的根 AGENTS.md，去向按公开脑根 AGENTS.md 判断。
- 本次运行开始时刻：2027-01-01T05:22:50+08:00（定时触发）。当日复盘写入路径：`.edges/dream/daily-conversation-deposit/2027-01-01T05-22-50+08-00/INDEX.md`。
- Langfuse：运行环境有公私钥；地址变量未直接出现在进程环境里，按上一窗的做法在同一 shell 载入本机已有的 Langfuse 地址配置后拉取，`status=ok`。`isRootObservation=true` 一页拉完，根级返回 159 条。按 turn 名补拉时，`Grok Bot Turn`、`Cursor Turn`、`Codex Turn`、`Codex Subagent Turn` 都没有额外未标成根的行。按 observation id 去重后共 159 条：`Codex Turn` 59 条、`Codex Subagent Turn` 14 条、`Grok Bot Turn` 8 条、`Cursor Turn` 2 条，另有 76 条 Langfuse 内部评估器运行（`Execute evaluator: user_disagreement_llm`），不是对话，只计入条数、不作为沉淀来源。窗口内没有 Manus turn。落盘 `~/.local/share/edges/observe/langfuse/2027-01-01T05-23-54+08-00/`（含 `pull.json`），往期拉取目录未改动。地址、密钥、原始 transcript 与 Langfuse 原始 payload 都不入库。
- 扫描局限：窗口内最早一条有正文的对话 turn 在 2026-12-31 05:28，最晚一条在 2027-01-01 00:32（Asia/Shanghai）。00:32 之后到窗口结束没有读到对话 turn。12-31 17:25 至 01-01 00:32 有一段约 7 小时没有对话 turn，这段是否另有未上报对话无法从本次落盘判断。
- 覆盖：1 条 Cursor 云端行没有 I/O，只计入覆盖；另 1 条 Cursor 行只有助手侧正文。1 条 Grok Bot 行没有输出，同一问题在紧接着的下一轮有回答。1 条 Codex turn 没有输出，用户在下一轮把同一要求补全后得到回复。14 条 Codex 子代理行没有输入，但有输出，只用来核对主 turn，不单独作为新候选。没有足够正文的行不做沉淀候选。
- 读到的助手：Grok Bot 侧「Grok Bot」7 条、「日复盘」1 条；Codex 本机（含知迹相关会话、个人接入页修改、知迹使用周报，以及 Orca / Hi 会话值守）；Cursor 云端。
- 去重核对：窗口内公开脑 main 没有新的合入，最新仍是 2026-12-27 合入的 #712。公开脑仍开放 #718（2026-12-31 日复盘）、#716（2026-12-30 日复盘）、#715（2026-12-29 日复盘）、#713（2026-12-28 日复盘）、#717（记忆只保存指向原始资料的指针笔记）、#714（2026-12-21 周复盘）、#709（2026-12-27 日复盘）等。私密脑仍开放 #38、#37、#34，没有未合并的日复盘私密 PR。

## 建议补充内容清单

本次没有新的公开候选落成文件。当日复盘单独开 PR。没有新的私人内容需要在 edges-brain-viruspc-private 开 PR。

- 不做：公司内部的知迹 / Team Memory 工作，包括权限预览页归档、按团队拆分 data 仓库与审核隔离的多轮方案、个人接入页文案调整、是否支持 DSH 和 Pi 的接入询问，以及知迹使用周报的版式和数据更新（2026-12-31 07:35 至 17:01，Asia/Shanghai，Codex）。属于公司内部信息，不写入公开脑；方案和页面改动已在该工作自己的仓库或会话里，本次也不另抄进私密脑。DSH 和 Pi 的接入只问了现状和改动成本，窗口内没有决定要做，不另开任务。
- 不做：Orca / Hi 会话值守（2026-12-31 15:09 至 17:25，Asia/Shanghai，Codex）。这些 turn 是只读值守记录，多数回复为 SKIP，内容属于公司内部协作，不作为公开脑沉淀对象。
- 不做：2026-12-31 11:32（Asia/Shanghai）「Grok Bot」询问 Cohere 1M 是什么数据集，以及它和 RAG 的关系。纯问答，没有要跟进的事项。
- 不做：2026-12-31 11:58（Asia/Shanghai）「Grok Bot」询问 Comet 怎么打开匿名访客窗口。纯问答。
- 不做：2026-12-31 15:08 至 15:10（Asia/Shanghai）「Grok Bot」询问 Claude Code、MiniMax Code 是否支持 Code Mode / 程序化工具调用，以及这个思路最早由谁提出。纯问答，用户没有要求记录或跟进。
- 不做：2026-12-31 16:02（Asia/Shanghai）「Grok Bot」询问 AI 资讯的 RSS 订阅源能否看到任意时间段的数据。助手说明脚本可以按时间筛选，但历史覆盖取决于各源自己保留多久，已出各期仍可从数据仓库查阅。这是能力说明，用户没有决定要补历史来源，不落任务。
- 不做：2026-12-31 16:32（Asia/Shanghai）Codex 询问客户端容器化基建有没有知识库。助手给出了公司内部文档入口。属于公司内部资料查询，不写入公开脑。
- 不做：日复盘回报 #718（2026-12-31 05:28，Asia/Shanghai），以及 Cursor 云端对 PR #704 的状态说明（2027-01-01 00:32，Asia/Shanghai）。属于例程或云端状态记录，不是沉淀对象。
- 不做：没有 I/O 的 Cursor 行。没有可沉淀正文。
- 私密脑：本次没有新的私人内容需要开 PR。
