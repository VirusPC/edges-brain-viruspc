# 2026-12-27 日复盘

## 范围

- 时间窗：2026-12-26 05:17:44 至 2026-12-27 05:19:45（Asia/Shanghai）。from 取上一窗拉取的结束时刻，to 取本次拉取开始时刻。
- 入口与 Skill 来自 VirusPC/edges-brain-viruspc 默认分支 main，commit `36c54d44798f38a46f7bb1ad63026ce3387696bf`（`.edges/routines/daily-conversation-deposit/` 的 INDEX.md + SKILL.md，同一 commit）。流程按已发布的 edges-dream，痕迹经 edges-observe 的 Langfuse 后端拉取。入口是 Compose 工作区根 VirusPC/edges-workspace-viruspc，先读它的根 AGENTS.md，去向按公开脑根 AGENTS.md 判断。
- 本次运行开始时刻：2026-12-27T05:18:17+08:00（定时触发）。当日复盘写入路径：`.edges/dream/daily-conversation-deposit/2026-12-27T05-18-17+08-00/INDEX.md`。
- Langfuse：运行环境有公私钥；地址变量未直接出现在进程环境里，按上一窗的做法在同一 shell 载入本机已有的 Langfuse 地址配置后拉取，`status=ok`。`isRootObservation=true` 一页拉完，根级返回 237 条；按 `Grok Bot Turn`、`Cursor Turn`、`Codex Turn`、`Codex Subagent Turn`、`Manus Turn` 补拉没有新增。按 observation id 去重后共 237 条：`Grok Bot Turn` 104 条、`Codex Turn` 48 条、`Codex Subagent Turn` 10 条、`Cursor Turn` 13 条、Codex Cloud 工作区 turn 4 条，另有 58 条 Langfuse 内部评估器运行（`Execute evaluator: user_disagreement_llm`），不是对话，只计入条数、不作为沉淀来源。窗口内没有 Manus turn。落盘 `~/.local/share/edges/observe/langfuse/2026-12-27T05-19-45+08-00/`（含 `pull.json`），往期拉取目录未改动。地址、密钥、原始 transcript 与 Langfuse 原始 payload 都不入库。
- 扫描局限：窗口内最早一条对话 turn 在 2026-12-26 05:20，最晚一条在 2026-12-27 03:22（Asia/Shanghai）。2026-12-26 05:23 之后到 16:29 之间没有读到对话 turn。这段是否有对话无法从本次落盘判断。03:22 之后到窗口结束没有读到 turn。
- 覆盖：部分 Cursor 云端行没有 I/O，只计入覆盖。另有部分 turn 只有一侧正文，包括日复盘状态回报、若干面试官短输入，以及只有助手输出的子代理行。没有足够正文的行不做沉淀候选。
- 读到的助手：Grok Bot 侧「Agent开发面试官」73 条、「IT资产管理」13 条、「Grok Bot」11 条、「日复盘」5 条、「全栈开发专家」2 条；Codex 本机与 Codex 子代理；Codex Cloud；Cursor 云端。
- 去重核对：窗口内公开脑 main 合入了积压的日复盘 PR #706、#705、#703、#702、#701、#698、#697、#689、#687、#684、#682。私密脑合入了 edges-brain-viruspc-private#36（开源 Agent Harness 外部贡献项目），以及日复盘私密沉淀 #35、#33。公开脑仍开放 #708（Harness 架构研究 Project）、#707（效果预测与排序场景的公开知识笔记）、#704、#700、#699、#693、#688、#670、#667、#647。私密脑仍开放 #37（陶泓宇面评、录音逐字稿与面后讨论笔记）、#34。

## 建议补充内容清单

- 公开脑：新增任务「在 Mac mini 上建立 Harness 架构研究工作区并安装八个 Harness」，写入 `tasks/backlog/2026-12-26--在-Mac-mini-上建立-Harness-架构研究工作区并安装八个-Harness/INDEX.md`。来源是 2026-12-27 00:25（Asia/Shanghai）「IT资产管理」：用户要求在 Mac mini 里起一个工作区文件夹，并安装刚刚选定的这些 Harness。同一分钟用户把研究范围定为第一梯队 Pi、Codex、dsh，第二梯队 OpenCode、Kimi Code、ZCode、MiniMax Code、Step Code，并要求启动公开大脑 project。助手只回复开始处理，窗口内没有完成回报。该 project 已在仍开放的 [brain#708](https://github.com/VirusPC/edges-brain-viruspc/pull/708)，其中没有这张安装任务，因此本 PR 另记这张卡，不改 #708。
- 已有未合并 PR，不重复开：2026-12-26 20:57（Asia/Shanghai），「Agent开发面试官」里用户要求记一篇公开大脑笔记，且不要泄漏隐私。该笔记已在仍开放的 [brain#707](https://github.com/VirusPC/edges-brain-viruspc/pull/707)。本次只引用。
- 已有未合并 PR，不重复开：2026-12-27 00:25（Asia/Shanghai），用户要求启动公开大脑 project 研究上述八个 Harness。该 Project 已在仍开放的 [brain#708](https://github.com/VirusPC/edges-brain-viruspc/pull/708)。本次只引用。
- 已合入，不重复写：2026-12-26 17:06 至 17:17（Asia/Shanghai），用户要求在私密脑新建 project，记录开源 Agent Harness 外部 PR 调研的 note 和 task，并确认先合并。该项目已随 [edges-brain-viruspc-private#36](https://github.com/VirusPC/edges-brain-viruspc-private/pull/36) 合入。用户随后表示推荐把只读源码放在 Vault 外面、项目里只记索引；已合入的「搭建本机 Harness 只读源码对照库」任务写的就是本机独立只读目录浅克隆，不再另开。
- 私密脑：有 1 条私人内容已在 edges-brain-viruspc-private 开 PR：PRIVATE_PR_LINK。内容是用户确认修改「写面评」模板：总评默认分成「强项」「短板」，不写「判断与盲区」。仓库里的 `.edges/skills/managed/write-interview-review/SKILL.md` 仍写「总评：一两句话」，且没有这条规则。
- 已有未合并 PR，不重复开：2026-12-26 20:34 起，「Agent开发面试官」里用户要求把面评、录音稿和讨论笔记存进 project。这些材料已在仍开放的 [edges-brain-viruspc-private#37](https://github.com/VirusPC/edges-brain-viruspc-private/pull/37)。本次只引用，不把面试正文写入公开脑。
- 不做：开源 harness 选型与贡献方法的当场讨论（2026-12-26 16:41 至 16:56，Asia/Shanghai，「Grok Bot」）。结论已经记进已合入的私密脑项目，不再另写笔记。
- 不做：Tick + 3D 图标生成并写入该仓库 README（2026-12-26 16:29 至 16:35，Asia/Shanghai，Codex Cloud）。一次性操作，已经提交完成。
- 不做：Mac mini 磁盘占用查询与清理，包括删除 Trae、WorkBuddy（2026-12-26 23:49 至 23:52，Asia/Shanghai，「IT资产管理」）。一次性操作，助手已回报清理完成。
- 不做：minigtr 与 4070ts-win11 的 Orca 安装、配对和创建 bot（2026-12-26 20:05 至 21:17，Asia/Shanghai，「IT资产管理」）。同一意图已在公开脑 backlog 任务「在 minigtr 和 4070ts-win11 上补装 Orca」。窗口内 minigtr 已登录并开始安装，但没有看到两台都装好的完成证据，因此不改这张已有任务，也不重复开卡。内部网络地址不入库。
- 不做：提示词缓存、时间戳放置、Memory 文件变化后的缓存处理（2026-12-26 21:42 至 22:26，Asia/Shanghai，「Agent开发面试官」）。当场问答；随后用户叫停了让各个 harness 分别调研的安排，没有要求把这段写成笔记。
- 不做：公司内部工作相关对话，包括接入架构评审、配置发现、更新机制和流量核对（2026-12-26 18:13 至 2026-12-27 03:22，Asia/Shanghai，Codex）。属于公司内部信息，不写入公开脑；这些工作在各自的工作区推进，本次也不另抄进私密脑。
- 不做：日复盘自身的 PR 状态回报，以及 Cursor 云端对复盘 PR 合并或订阅到期的说明。属于例程运行记录，不是沉淀对象。
