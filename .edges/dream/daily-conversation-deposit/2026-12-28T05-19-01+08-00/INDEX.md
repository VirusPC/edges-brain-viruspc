# 2026-12-28 日复盘

## 范围

- 时间窗：2026-12-27 05:19:45 至 2026-12-28 05:19:57（Asia/Shanghai）。from 取上一窗拉取的结束时刻，to 取本次拉取开始时刻。
- 入口与 Skill 来自 VirusPC/edges-brain-viruspc 默认分支 main，commit `5950c1aa621928c36f6530d4ddd863d9a443f38a`（`.edges/routines/daily-conversation-deposit/` 的 INDEX.md + SKILL.md，同一 commit）。流程按 edges-dream，痕迹经 edges-observe 的 Langfuse 后端拉取。入口是 Compose 工作区根 VirusPC/edges-workspace-viruspc，先读它的根 AGENTS.md，去向按公开脑根 AGENTS.md 判断。
- 本次运行开始时刻：2026-12-28T05:19:01+08:00（定时触发）。当日复盘写入路径：`.edges/dream/daily-conversation-deposit/2026-12-28T05-19-01+08-00/INDEX.md`。
- Langfuse：运行环境有公私钥；地址变量未直接出现在进程环境里，按上一窗的做法在同一 shell 载入本机已有的 Langfuse 地址配置后拉取，`status=ok`。`isRootObservation=true` 一页拉完，根级返回 198 条；按 turn 名补拉后，`Codex Subagent Turn` 新增 5 条。按 observation id 去重后共 203 条：`Grok Bot Turn` 82 条、`Codex Turn` 33 条、`Codex Subagent Turn` 13 条、`opencode.turn` 7 条、`Cursor Turn` 6 条，另有 62 条 Langfuse 内部评估器运行（`Execute evaluator: user_disagreement_llm`），不是对话，只计入条数、不作为沉淀来源。窗口内没有 Manus turn，也没有 Codex Cloud 工作区 turn。落盘 `~/.local/share/edges/observe/langfuse/2026-12-28T05-19-57+08-00/`（含 `pull.json`），往期拉取目录未改动。地址、密钥、原始 transcript 与 Langfuse 原始 payload 都不入库。
- 扫描局限：窗口内最早一条 turn 在 2026-12-27 05:24，最晚一条在 2026-12-28 01:09（Asia/Shanghai）。2026-12-27 05:35 之后到 11:08 之间没有读到对话 turn。这段是否有对话无法从本次落盘判断。01:09 之后到窗口结束没有读到 turn。
- 覆盖：2 条 Cursor 云端行没有 I/O，只计入覆盖。另有部分 turn 只有一侧正文。没有足够正文的行不做沉淀候选。
- 读到的助手：Grok Bot 侧「IT资产管理」73 条、「日复盘」4 条、「Grok Bot」4 条、「Agent开发面试官」1 条；Codex 本机与 Codex 子代理；OpenCode；Cursor 云端。
- 去重核对：窗口内公开脑 main 合入了 #710（个人 SOP skill 的 viruspc- 前缀约定，以及约束 skill 复杂度的任务）和 #712（安装与使用分开，Kimi/MiniMax 订阅只给自家 harness）。公开脑仍开放 #709（2026-12-27 日复盘）、#711（multi-harness research 默认用最高思考强度）、#708（Harness 架构研究 Project）、#707、#704、#700、#699、#693、#688、#670、#667、#647。私密脑仍开放 #38（写面评总评改为强项与短板两条）、#37、#34。

## 建议补充内容清单

- 公开脑：新增任务「补详细八个 Harness 上下文构成与提示词缓存的可视化」，写入 tasks/backlog/2026-12-27--补详细八个-Harness-上下文构成与提示词缓存的可视化/INDEX.md。来源是 2026-12-27 18:19 至 18:20（Asia/Shanghai）「IT资产管理」：用户说很多元素没详细指出，例如 Memory、时间戳、AGENTS.md、skills，想再详细些，并要求多可视化，还要补图片、音频、视频、PDF 引用这些上下文元素。助手表示会补，窗口内没有完成回报。研究结果按用户此前要求放在仍开放的 [brain#708](https://github.com/VirusPC/edges-brain-viruspc/pull/708)；该 PR 在这次追问之后没有更新，其中也没有这张后续任务，因此本 PR 在根看板另记这张卡，不改 #708。
- 已有未合并 PR，不重复开：2026-12-27 15:22（Asia/Shanghai），用户要求把默认最高思考强度写进 viruspc-research-multi-harness。该改动已在仍开放的 [brain#711](https://github.com/VirusPC/edges-brain-viruspc/pull/711)。本次只引用。
- 已有未合并 PR，不重复开：2026-12-27 15:15（Asia/Shanghai），用户要求把这次 Deep Research 的结果放到 #708。调研原文和汇总已在仍开放的 [brain#708](https://github.com/VirusPC/edges-brain-viruspc/pull/708)。本次只引用。
- 已合入，不重复写：2026-12-27 14:37（Asia/Shanghai），用户要求个人 SOP 类 skill 加 viruspc- 前缀，写得简单、重点是目标而不是过程，并写入个人大脑 AGENTS.md，同时记录一张整体约束 skill 复杂度的任务。这些已随 [brain#710](https://github.com/VirusPC/edges-brain-viruspc/pull/710) 合入。同一 PR 也合入了 viruspc-setup-new-machine-harness 和 viruspc-research-multi-harness。
- 已合入，不重复写：2026-12-27 16:19 至 16:41（Asia/Shanghai），用户要求正常使用时 Kimi 和 MiniMax 的订阅只给自家 harness，安装和使用分开，并在 skill 里标注正常使用哪些、先不用哪些；随后要求把 Orca 从正常使用清单拿掉。这些已随 [brain#712](https://github.com/VirusPC/edges-brain-viruspc/pull/712) 合入。
- 不做：2026-12-27 11:08（Asia/Shanghai）第一次要求深度调研 harness 上下文构成和提示词缓存，用户在 11:09 说「停」。这次没有结论，后来在 15:13 重新开始，结果已进入 #708。
- 不做：Mac mini 上升级、安装、登录和卸载 harness，以及中途把 OpenCode、Pi、dsh 改到某家订阅模型（2026-12-27 11:16 至 16:38，Asia/Shanghai，「IT资产管理」）。这些是当场完成的操作；后来的使用边界已写入已合入的 skill。对话里出现的登录授权码不入库。
- 不做：OpenRouter 免费模型路由的问答（2026-12-27 14:27 至 14:31，Asia/Shanghai，「Grok Bot」）。纯问答，没有要跟进的事项。
- 不做：面试官对话里用户贴出一版面评，助手建议改一处并询问是否同步到已有私密 PR（2026-12-27 18:13，Asia/Shanghai）。窗口内没有确认保存。相关面评材料已在仍开放的 edges-brain-viruspc-private#37，写面评模板的改动已在仍开放的 edges-brain-viruspc-private#38。本次不新开私密脑 PR，也不把面试正文写入公开脑。
- 不做：公司内部的团队记忆平台讨论与开发，包括知识冲突页、Skill 模板收敛和接入架构（2026-12-27 18:27 至 2026-12-28 01:09，Asia/Shanghai，Codex 与 Codex 子代理）。属于公司内部信息，不写入公开脑；这些工作在各自的工作区推进，本次也不另抄进私密脑。
- 不做：日复盘自身的 PR 状态回报，以及 Cursor 云端对复盘 PR 的说明（2026-12-27 05:24 至 05:35，Asia/Shanghai）。属于例程运行记录，不是沉淀对象。
- 不做：OpenCode 里要求只回复 ok 的探测，以及 Codex 里要求回复固定短词的探测。没有可沉淀内容。
- 私密脑：本次没有新的私人内容需要开 PR。
