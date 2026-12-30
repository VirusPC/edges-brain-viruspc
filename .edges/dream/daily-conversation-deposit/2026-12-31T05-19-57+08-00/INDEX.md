# 2026-12-31 日复盘

## 范围

- 时间窗：2026-12-30 05:25:08 至 2026-12-31 05:21:01（Asia/Shanghai）。from 取上一窗拉取的结束时刻，to 取本次拉取开始时刻。
- 入口与 Skill 来自 VirusPC/edges-brain-viruspc 默认分支 main，commit `5950c1aa621928c36f6530d4ddd863d9a443f38a`（`.edges/routines/daily-conversation-deposit/` 的 INDEX.md + SKILL.md，同一 commit）。流程按 edges-dream，痕迹经 edges-observe 的 Langfuse 后端拉取。入口是 Compose 工作区根 VirusPC/edges-workspace-viruspc，先读它的根 AGENTS.md，去向按公开脑根 AGENTS.md 判断。
- 本次运行开始时刻：2026-12-31T05:19:57+08:00（定时触发）。当日复盘写入路径：`.edges/dream/daily-conversation-deposit/2026-12-31T05-19-57+08-00/INDEX.md`。
- Langfuse：运行环境有公私钥；地址变量未直接出现在进程环境里，按上一窗的做法在同一 shell 载入本机已有的 Langfuse 地址配置后拉取，`status=ok`。`isRootObservation=true` 一页拉完，根级返回 149 条。按 turn 名补拉时，`Codex Subagent Turn` 有 121 条没有标成根，已补入。按 observation id 去重后共 268 条：`Codex Subagent Turn` 127 条、`Codex Turn` 50 条、`Grok Bot Turn` 22 条、`Cursor Turn` 2 条，另有 67 条 Langfuse 内部评估器运行（`Execute evaluator: user_disagreement_llm`），不是对话，只计入条数、不作为沉淀来源。窗口内没有 Manus turn。落盘 `~/.local/share/edges/observe/langfuse/2026-12-31T05-21-01+08-00/`（含 `pull.json`），往期拉取目录未改动。地址、密钥、原始 transcript 与 Langfuse 原始 payload 都不入库。
- 扫描局限：窗口内最早一条对话 turn 在 2026-12-30 05:27，最晚一条在 2026-12-31 01:54（Asia/Shanghai）。01:54 之后到窗口结束没有读到对话 turn。05:30 至 09:48、11:57 至 15:45 各有一段超过三个半小时没有对话 turn，这段是否另有未上报对话无法从本次落盘判断。
- 覆盖：1 条 Cursor 云端行没有 I/O，只计入覆盖；另 1 条 Cursor 行只有助手侧正文。1 条 Codex turn 两侧都没有正文。32 条 Codex 子代理行没有输入，但有输出，按输出判断是否只是重复上文。没有足够正文的行不做沉淀候选。Codex 子代理行大量重复同一段设计讨论的历史，只用来核对主 turn，不单独作为新候选。
- 读到的助手：Grok Bot 侧「Grok Bot」18 条、「全栈开发专家」2 条、「日复盘」1 条、「IT资产管理」1 条；Codex 本机（含 Orca / SuperBot 会话）；Cursor 云端。
- 去重核对：窗口内公开脑 main 没有新的合入，最新仍是 2026-12-27 合入的 #712。公开脑仍开放 #716（2026-12-30 日复盘）、#715（2026-12-29 日复盘）、#713（2026-12-28 日复盘）、#717（记忆只保存指向原始资料的指针笔记）、#714（2026-12-21 周复盘）、#709（2026-12-27 日复盘）等。私密脑仍开放 #38、#37、#34，没有未合并的日复盘私密 PR。VirusPC/edges #171（artifacts 上传上限提高到 50 MiB）已于 2026-12-30 22:56（Asia/Shanghai）合入。

## 建议补充内容清单

本次公开候选落成 1 条记忆，和本当日复盘在同一个 PR。没有新的私人内容需要在 edges-brain-viruspc-private 开 PR。

- 记忆：截至 2026-12-30，用户已把 ChatGPT / Codex 订阅升级到 Pro 500。建议去处：公开脑项目记忆。写入路径：`.edges/memory/projects/project_chatgpt_codex_subscription_is_pro_500/INDEX.md`。依据是 2026-12-30 10:02（Asia/Shanghai）「Grok Bot」里用户说「我Codex升级成500X了。」同一天上午用户刚问过 Pro 500 和 Pro 200 的区别。这是以后判断额度、Fast / Ultrafast 可用范围时还会用到的 durable 事实，公开脑记忆里还没有这一条。
- 不做：2026-12-30 18:06（Asia/Shanghai）用户要求把「已有原始资料时，记忆只保存指针」记成 Edges 笔记。笔记已由全栈开发专家开到公开脑 PR #717，尚未合并，不重复开。
- 不做：2026-12-30 22:41 至 22:43（Asia/Shanghai）用户问 artifacts publish 的文件大小限制，并同意放宽。代码改动已合入 VirusPC/edges #171。合入说明写了线上 Nginx 需要另行同步，窗口内没有核对线上是否已经同步的对话，不另开一张「是否已同步」的任务。
- 不做：公司内部的知迹 / Team Memory 工作，包括 Luno 自检与本机 Worker 升级、泳道二维码、知迹博客入口建议、异步写入的 Event / Task / Run 与后来的单事件循环方案、一期权限四角色、访客与私密团队可见性、权限预览页的发布和归档（2026-12-30 11:18 至 2026-12-31 01:48，Asia/Shanghai，Codex）。属于公司内部信息，不写入公开脑；权限调研和写入方案已记在该工作区自己的仓库里，本次也不另抄进私密脑。
- 不做：2026-12-30 21:59（Asia/Shanghai）「Grok Bot」询问数据库生成列是什么、为什么公司不让创建。助手只回复开始查团队资料，窗口内没有后续结论。这是公司内部规则问题，背景不足，写了就会编造，也不写入公开脑。
- 不做：2026-12-30 16:00（Asia/Shanghai）「IT资产管理」再次询问 FlipGo 在有人走过时黑一下是否和静电有关。助手给了静电或接触不良的排查方向，原因仍没有定下来。2026-12-19 日复盘已按同样理由不落结论。
- 不做：2026-12-30 09:48 至 11:07（Asia/Shanghai）「Grok Bot」比较 Pro 500 与 Pro 200、Fast 倍率，以及如何用提问判断模型有没有被降智。纯问答；订阅档位本身已作为上面的记忆候选。
- 不做：2026-12-30 15:45（Asia/Shanghai）询问七层网络协议，以及 17:49 至 17:50（Asia/Shanghai）询问「道爷我成了」的出处。纯问答，没有要跟进的事项。
- 不做：2026-12-30 19:34（Asia/Shanghai）询问 Orca 连接器是否开放。助手说明没有官方连接器，并提到社区插件，用户没有决定接入。助手提议未被采纳。
- 不做：日复盘回报 #716（2026-12-30 05:29，Asia/Shanghai），以及 Cursor 云端对同一 PR 的状态说明。属于例程运行记录，不是沉淀对象。
- 不做：没有 I/O 的 Cursor 行，以及两侧都没有正文的 Codex 行。没有可沉淀正文。
- 私密脑：本次没有新的私人内容需要开 PR。
