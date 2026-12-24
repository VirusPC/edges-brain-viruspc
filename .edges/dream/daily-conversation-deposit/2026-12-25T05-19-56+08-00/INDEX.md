# 2026-12-25 日复盘

## 范围

- 时间窗：2026-12-24 05:19:21 至 2026-12-25 05:21:09（Asia/Shanghai）。from 取上一窗拉取的结束时刻，to 取本次拉取开始时刻。
- 入口与 Skill 来自 VirusPC/edges-brain-viruspc 默认分支 main，commit `d0a91a4782b44d32e1a903bcc1ce3ae0d01abf0a`（`.edges/routines/daily-conversation-deposit/` 的 INDEX.md + SKILL.md，同一 commit）。流程按已发布的 edges-dream，痕迹经 edges-observe 的 Langfuse 后端拉取。入口是 Compose 工作区根 VirusPC/edges-workspace-viruspc，先读它的根 AGENTS.md，去向按公开脑根 AGENTS.md 判断。
- 本次运行开始时刻：2026-12-25T05:19:56+08:00（定时触发）。当日复盘写入路径：`.edges/dream/daily-conversation-deposit/2026-12-25T05-19-56+08-00/INDEX.md`。
- Langfuse：运行环境只有公私钥、没有地址变量，按上一窗的做法在同一 shell 载入本机已有的 Langfuse 地址配置后拉取，`status=ok`。`isRootObservation=true` 一页拉完，根级返回 237 条；按 `Grok Bot Turn`、`Cursor Turn`、`Codex Turn`、`Codex Subagent Turn`、`Manus Turn` 补拉没有新增。按 observation id 去重后共 237 条：`Codex Turn` 82 条、`Codex Subagent Turn` 14 条、`Grok Bot Turn` 37 条、`Cursor Turn` 4 条，另有 100 条 Langfuse 内部评估器运行（`Execute evaluator: user_disagreement_llm`），不是对话，只计入条数、不作为沉淀来源。窗口内没有 Manus turn。落盘 `~/.local/share/edges/observe/langfuse/2026-12-25T05-21-09+08-00/`（含 `pull.json`），往期拉取目录未改动。地址、密钥、原始 transcript 与 Langfuse 原始 payload 都不入库。
- 扫描局限：窗口内最早一条 turn 在 2026-12-24 05:23，最晚一条在 2026-12-25 01:58（Asia/Shanghai）。01:58 之后到窗口结束没有读到 turn。这段是否有对话无法从本次落盘判断。
- 覆盖：5 条 turn 没有 I/O，只计入覆盖：Cursor 云端 3 条（2026-12-24 05:23、05:25，以及 2026-12-25 00:30），Codex 2 条（2026-12-24 18:42、2026-12-25 01:00）。另有 1 条 Cursor 云端（2026-12-24 05:27）只有助手输出，是昨日日复盘 PR 的状态回报。Codex 记录里大量是 Hi 群聊值守（多数输出 SKIP）、Orca 调度与 worker 回报，按其中的用户消息与助手回复理解。
- 读到的助手：Grok Bot 侧「Agent开发面试官」12 条、「Grok Bot」16 条、「IT资产管理」3 条、「通用」3 条、「日复盘」2 条、「国内大模型四人」1 条；Codex 本机；Cursor 云端。
- 上篇状态：2026-12-24 日复盘在仍开放的 [brain#703](https://github.com/VirusPC/edges-brain-viruspc/pull/703)，其私密沉淀在仍开放的 [edges-brain-viruspc-private#35](https://github.com/VirusPC/edges-brain-viruspc-private/pull/35)；2026-12-23 日复盘在仍开放的 [brain#702](https://github.com/VirusPC/edges-brain-viruspc/pull/702)；2026-12-22 日复盘在仍开放的 [brain#701](https://github.com/VirusPC/edges-brain-viruspc/pull/701)；2026-12-21 日复盘在仍开放的 [brain#698](https://github.com/VirusPC/edges-brain-viruspc/pull/698)；2026-12-20 日复盘在仍开放的 [brain#697](https://github.com/VirusPC/edges-brain-viruspc/pull/697)；2026-12-19 日复盘在仍开放的 [brain#689](https://github.com/VirusPC/edges-brain-viruspc/pull/689)，其私密沉淀在仍开放的 [edges-brain-viruspc-private#33](https://github.com/VirusPC/edges-brain-viruspc-private/pull/33)；2026-12-18、2026-12-17、2026-12-16 日复盘分别在仍开放的 [brain#687](https://github.com/VirusPC/edges-brain-viruspc/pull/687)、[brain#684](https://github.com/VirusPC/edges-brain-viruspc/pull/684)、[brain#682](https://github.com/VirusPC/edges-brain-viruspc/pull/682)。
- 去重核对：窗口内公开脑 main 没有新合并（最新仍是 2026-12-20 合并的 #696）。公开脑仍开放 brain#704、#703、#702、#701、#700、#699、#698、#697、#693、#689、#688、#687、#684、#682、#670、#667、#647。私密脑仍开放 edges-brain-viruspc-private#35、#34、#33。

## 建议补充内容清单

- 公开脑：本次没有新的公开候选落成文件。
- 已有未合并 PR，不重复开：2026-12-25 00:26 至 00:30（Asia/Shanghai），「通用」里要求把 obra/superpowers 的 subagent-driven-development 与 using-git-worktrees 装进个人大脑根目录的 referenced skills。这件事已在开放的 [brain#704](https://github.com/VirusPC/edges-brain-viruspc/pull/704)（`skills/referenced/`），本次只引用。
- 私密脑：本次没有新的私人内容开 PR。
- 不做：一份候选人面评的多轮修改（2026-12-24 10:52 至 11:22，Asia/Shanghai，「Agent开发面试官」）。属于面试相关的私人内容。用户把改定稿交给助手保存，没有要求写入私密脑。用户要求总评也区分优点和缺点，助手提出以后若同样要求再更新模板，用户没有采纳为长期模板，因此不改仍开放的 [edges-brain-viruspc-private#35](https://github.com/VirusPC/edges-brain-viruspc-private/pull/35) 里的面评写法 skill。
- 不做：年末写信（2026-12-24 14:46，Asia/Shanghai，「Grok Bot」）。一次性写作，已当场完成。`posts/` 由人维护，不自动写入。
- 不做：Mac mini 启动 Orca、接入 MacBook 并准备创建 mac-mini-bot（2026-12-24 19:47 至 19:56，Asia/Shanghai，「IT资产管理」）。当场操作；随后窗口内已出现 MacMiniBot 的回报，没有另留待办要入库。
- 不做：MacBook 磁盘将满、清理本地 worktree（2026-12-24 21:57，Asia/Shanghai，「Grok Bot」）。当场清理已合入且干净的 worktree，并说明重启可释放交换文件。属于一次性运维，没有要求落成任务或笔记。
- 不做：国内大模型近况互评（2026-12-24 17:42，Asia/Shanghai，「国内大模型四人」）。一次性讨论，已当场回答。
- 不做：公司内部工作相关对话，包括团队记忆的审批默认值、机器人 Skill、群聊检索、个人接入方案、Remember 上报邮箱、团队与场景描述选路，以及 Hi 群聊值守和 Orca 协作（2026-12-24 09:37 至 2026-12-25 01:58，Asia/Shanghai，Codex；2026-12-24 15:58 至 18:49，Asia/Shanghai，「Grok Bot」）。属于公司内部信息，不写入公开脑；这些工作在各自的工作区推进，本次也不另抄进私密脑。其中「后期由个人大脑经每日 Dream 汇总再提一个 PR」已在当时的公司工作区记成后续任务。
- 不做：日复盘自身在 2026-12-24 05:26 收到 brain#703 与私密脑 #35 的回报，以及 Cursor 云端对昨日复盘 PR 的状态回报。属于例程运行记录，不是沉淀对象。
