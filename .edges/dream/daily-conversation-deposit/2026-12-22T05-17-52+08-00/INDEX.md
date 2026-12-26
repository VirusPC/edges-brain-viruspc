# 2026-12-22 日复盘

## 范围

- 时间窗：2026-12-21 05:22:24 至 2026-12-22 05:18:50（Asia/Shanghai）。from 接上一窗（2026-12-21 日复盘）的 to，to 取本次拉取开始时刻。
- 入口与 Skill 来自 VirusPC/edges-brain-viruspc 默认分支 main，commit `d0a91a4782b44d32e1a903bcc1ce3ae0d01abf0a`（`.edges/routines/daily-conversation-deposit/` 的 INDEX.md + SKILL.md，同一 commit）；edges-dream、edges-observe 用已发布的 `@viruspc/edges` 0.9.0。入口是 Compose 工作区根 VirusPC/edges-workspace-viruspc，先读它的根 AGENTS.md（main `74ae31a1`），去向按公开脑根 AGENTS.md 判断。
- 本次运行开始时刻：2026-12-22T05:17:52+08:00（定时触发）。当日复盘写入路径：`.edges/dream/daily-conversation-deposit/2026-12-22T05-17-52+08-00/INDEX.md`。
- Langfuse：运行环境只有公私钥、没有地址变量，按上一窗的做法在同一 shell 载入本机已有的 Langfuse 地址配置后拉取，`status=ok`。`isRootObservation=true` 一页拉完，共 256 条根级 observation：`Codex Turn` 88 条、`Codex Subagent Turn` 5 条、`Grok Bot Turn` 44 条、`Cursor Turn` 4 条、Codex 云端 turn 1 条，另有 114 条 Langfuse 内部评估器运行（`Execute evaluator: user_disagreement_llm`），不是对话，只计入条数、不作为沉淀来源。按各 turn 名补拉没有新增；窗口内没有 Manus turn。落盘 `~/.local/share/edges/observe/langfuse/2026-12-22T05-18-50+08-00/`（含 `pull.json`），往期拉取目录未改动。地址、密钥、原始 transcript 与 Langfuse 原始 payload 都不入库。
- 扫描局限：窗口内最早一条对话在 2026-12-21 05:26，最晚一条在 2026-12-22 01:21（Asia/Shanghai）。05:28 至 08:27、08:31 至 10:35、11:19 至 12:32、12:33 至 14:22、14:25 至 16:28、18:15 至 19:41、21:19 至 23:30 之间没有读到 turn；01:21 之后到窗口结束也没有 turn。这几段是否有对话无法从本次落盘判断。
- 覆盖：4 条 Cursor 云端 turn 中 3 条没有任何 I/O，1 条只有助手回复，只计入覆盖。Codex 记录里有大量 Orca 调度、worker 回报和 Hi 群聊值守 turn，按其中的用户消息与助手回复理解。
- 读到的助手：Grok Bot 侧「Grok Bot」18 条、「Agent开发面试官」11 条、「通用」5 条、「周复盘」3 条、「小红书公司助手」3 条、「全栈开发专家」2 条、「日复盘」1 条、「IT资产管理」1 条；Codex 本机与 Codex 云端；Cursor 云端 4 条。
- 上篇状态：2026-12-21 日复盘在仍开放的 [brain#698](https://github.com/VirusPC/edges-brain-viruspc/pull/698)；2026-12-20 日复盘在仍开放的 [brain#697](https://github.com/VirusPC/edges-brain-viruspc/pull/697)；2026-12-19 日复盘在仍开放的 [brain#689](https://github.com/VirusPC/edges-brain-viruspc/pull/689)，其私密沉淀在仍开放的 [edges-brain-viruspc-private#33](https://github.com/VirusPC/edges-brain-viruspc-private/pull/33)；2026-12-18、2026-12-17、2026-12-16 日复盘分别在仍开放的 [brain#687](https://github.com/VirusPC/edges-brain-viruspc/pull/687)、[brain#684](https://github.com/VirusPC/edges-brain-viruspc/pull/684)、[brain#682](https://github.com/VirusPC/edges-brain-viruspc/pull/682)。
- 去重核对：窗口内公开脑 main 没有新合并（最新仍是 2026-12-20 合并的 #696）。公开脑仍开放 brain#700、#699、#698、#697、#693、#689、#688、#687、#684、#682、#670、#667、#647。私密脑仍开放 edges-brain-viruspc-private#34、#33。

## 建议补充内容清单

- 笔记（公开）：玉伯记录启师傅 AI 客厅两周年活动，与大脑已有事项的关联与建议。2026-12-21 12:32 用户在 X 上明确要求「沉淀笔记」，12:33 交给「全栈开发专家」落盘并开 PR；笔记已在本机 worktree 提交（2c9b0832），但分支没有推送，也没有开 PR。本次把这份提交原样带进本 PR。写入 `projects/2026-12-15--ai-工作流与最佳实践/notes/2026-12-21--玉伯记录启师傅-ai-客厅两周年活动/INDEX.md`，并登记 `projects/2026-12-15--ai-工作流与最佳实践/notes/README.md`。
- 任务（公开）：在 minigtr 和 4070ts-win11 上补装 Orca。2026-12-21 20:31 用户要求在 Mac mini、minigtr 和「win7」（按 4070ts-win11 处理）上安装 Orca；Mac mini 已装好，另外两台因连接授权或离线没有装上，窗口内没有后续进展。写入 `.edges/tasks/backlog/2026-12-22--在-minigtr-和-4070ts-win11-上补装-Orca/INDEX.md`，并登记 `.edges/tasks/README.md`。
- 私密脑：本次没有需要新开 PR 的私人内容候选，未在 edges-brain-viruspc-private 开 PR。窗口内的面试准备、面试 Project 归并与面评已在对话当时写入私密脑，面评已在仍开放的 [edges-brain-viruspc-private#34](https://github.com/VirusPC/edges-brain-viruspc-private/pull/34)，不重复落盘。
- 不做（公开）：最近 30 天 skill 使用统计（2026-12-21 10:35 至 11:03，「Grok Bot」「全栈开发专家」）。一次性统计，结果已当场交付；委托时明确说只统计、不改仓库、不开 PR。
- 不做（公开）：询问最近拿来用的外部 skill，以及 correct 是什么（2026-12-21 11:01）。纯查询，已当场回答。
- 不做（公开）：核对 Lauren Tan 是否说过应删掉 AGENTS.md（2026-12-21 11:19）。纯问答；相关内容公开脑已有 2026-12-15 的 Lauren Tan 笔记与 unstructured-text-audit skill，本次对话没有提出新的结论。
- 不做（公开）：查询昨天下午 Manus 发布过哪些 artifacts、组合 A 的 PPT 是否生成完、story-and-storyboard 讲了什么故事（2026-12-21 16:37 至 17:00）。一次性查询，已当场回答；组合 A 宣传视频随后在 2026-12-22 01:21 由 Codex 交付成片。
- 不做（公开）：个人大脑是否因仓库太大压缩过图片，以及 GitHub 仓库大小限制（2026-12-21 17:02 至 17:05，「通用」）。纯查询，已当场回答；助手提出的瘦身方向只是建议，用户没有采纳。
- 不做（公开）：查询 combo-a-local-workbench 里 browser use 的实现（2026-12-21 17:48）。纯问答，已当场回答，没有要求沉淀。
- 不做（公开）：assignee 指发布任务的人还是接受任务的人（2026-12-21 19:41）。纯问答。
- 不做：公司内部工作相关对话，包括代码评审指标口径文档的读取与整理（2026-12-21 16:28 至 16:29，「小红书公司助手」），以及 Codex / Hi 上的群聊值守、机器人设置、工作项查询和 Ditto Plugin 记忆版本上报方案讨论（2026-12-21 19:41 至 2026-12-22 00:52）。属于公司内部信息，不写入公开脑；这些工作在各自的工作区推进，本次也不另抄进私密脑。
- 不做：日复盘自身在 2026-12-21 05:28 交付 brain#698 链接、周复盘交付 brain#699 与 #700 链接，以及 Cursor 云端回报。属于例程运行记录，不是沉淀对象。
