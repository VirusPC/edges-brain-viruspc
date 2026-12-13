# 2026-12-09 日复盘

## 范围

- 时间窗：2026-12-08 05:19:06 至 2026-12-09 05:15:21（Asia/Shanghai）。from 接上一篇运行目录 `2026-12-08T05-19-06+08-00`（已合入 main），to 取本次运行开始时刻。
- 入口与 Skill 来自 VirusPC/edges-brain-viruspc main，commit `79f2268e37315a17d5e5797822532d6eb040a25f`（`.edges/routines/daily-conversation-deposit/` 的 INDEX.md + SKILL.md）；edges-dream / edges-observe 用已发布的 `@viruspc/edges` 0.9.0。入口是 Compose 工作区根 VirusPC/edges-workspace-viruspc 的根 AGENTS.md，去向按公开脑根 AGENTS.md 判断。
- 本次运行开始时刻：2026-12-09T05:15:21+08:00（定时触发）。
- Langfuse 经 edges-observe 拉通：`status=ok`，窗口内 107 条根 / turn 级 observation（`GET /api/public/v2/observations`，`fields=core,basic,io,metadata,trace_context`，按 `meta.cursor` 翻完所有页，另按 `Grok Bot Turn` / `Cursor Turn` / `Codex Turn` 补拉并按 id 去重）。落盘目录：主机本地 `~/.local/share/edges/observe/langfuse/2026-12-09T05-18-11+08-00/`（`pull.json` + `observations.jsonl`）。原始 payload 不入库。
- 拉通前有两次失败尝试，各自留了独立的 gap 目录（不覆盖、不清理）：`2026-12-09T05-16-46+08-00`（运行环境有密钥但没有 `LANGFUSE_BASE_URL` / `LANGFUSE_HOST`；改试另一份本机配置的内网实例，TLS 失败）；`2026-12-09T05-17-56+08-00`（地址改从本机官方 Edges 配置读入后，Python 请求被公网入口拦成 HTTP 403）。补上明确的 `User-Agent` 后第三次拉通，地址和密钥只在本次进程里用，不写入仓库。
- 读到的助手：Grok Bot 27 条 turn（含 IT资产管理、Agent Memory 专家、日复盘等 bot，其中 2 条没有 output），Codex 40 条 turn（`codex-local`，同一台工作笔记本，2 个 session）。另有 40 条 Langfuse LLM-as-a-judge 评估器运行，不是对话，只算覆盖。窗口内没有 Cursor turn，可能当天没用，也可能没接到本窗，这里不判断。
- 扫描局限：Langfuse 里本窗的 Grok Bot turn 从 12-08 15:01 开始；更早的 08:52 福利播报和 11:56 Langfuse 告警是例程或主动消息，不是用户发起的 turn，在 Langfuse 里没有对应行，本机搜索索引里能看到，只作核对。
- 去重核对：公开脑开放 PR 有 [brain#655](https://github.com/VirusPC/edges-brain-viruspc/pull/655)（所有文件类型补可选溯源字段的任务卡）和 [brain#647](https://github.com/VirusPC/edges-brain-viruspc/pull/647)（教学）；私密脑没有开放 PR。`.edges/dream/daily-conversation-deposit/` 历史运行里没有与本次候选同主题的已落盘候选。

## 建议补充内容清单

- 更新项目记忆（公开脑 memory）：在「Langfuse 历史 trace 不可改 environment/model，脏数据保留」里补一节 2026-12-08 的同 id 重复写入：Langfuse v4 写入时不按 id 去重，按 id 删会两份一起删，多余那份约半小时后自己消失（推断为后台合并），以后先等合并再核对，不按 id 手删。写入路径：`.edges/memory/projects/project_langfuse_traces_immutable_keep_dirty/INDEX.md`（及类型索引 `.edges/memory/projects/README.md`）。
- 例程定义候选（本例程 SKILL）：拉取要点里补一条「公网入口在 Cloudflare 后面，请求要带明确 User-Agent；Python urllib 默认 UA 会被拦成 403，不要误判成鉴权失败」，并把版本说明从 v4.38.0 更新为 v4.71.0（与已合入记忆 `project_self_hosted_langfuse_at_v4_71` 一致）。依据是本次运行的两次失败拉取。写入路径：`.edges/routines/daily-conversation-deposit/SKILL.md`。
- 有 1 条私人内容在私密 PR [VirusPC/edges-brain-viruspc-private#27](https://github.com/VirusPC/edges-brain-viruspc-private/pull/27)（本清单不写私人正文）。
- 已有，不重复：日复盘会话里用户要求记录的「所有类型文件补可选溯源字段」任务，已在开放的 [brain#655](https://github.com/VirusPC/edges-brain-viruspc/pull/655)。
- 不做（任务）：Grok Bot 补齐历史导出后，助手提出导出 Skill 的三处修改（写前查 Langfuse 已有记录跳过、加单实例锁、保留失败原因）。用户没有回应，属于助手提议但未采纳；导出这条线已有任务卡 [Grok Bot 会话每小时写入 Langfuse](../../../tasks/backlog/2026-10-24--Grok-Bot-会话每小时写入-Langfuse/INDEX.md)。重复写入的教训已经记进上面那条记忆。
- 不做：minigtr 断电停机后 Langfuse 恢复、历史 10390 轮补齐、重复清理。都是已做完的一次性操作，结论只留在记忆补充里。助手建议 BIOS 设「来电自动开机」，用户没有表态，不落卡。
- 不做（公开）：Mac mini 失联排查和关 FileVault 属于个人设备安全配置，只写进私密脑。
- 不做：Codex 两个 session 是工作项目（团队记忆服务的 Dream 配置表设计、SSO 用户与 team/scope 的权限）。内容属于公司内部仓库，相关任务已由 Codex 在那个仓库本地建卡，不进个人脑。其中「外部扫描器按目录通配符读不全 Edges 记忆，要按登记关系发现」是助手的分析，用户没有提出要改 Edges，不另开框架任务。
- 不做：memory benchmark 题量（Agent Memory 专家）是纯问答，已有 LongMemEval / LoCoMo 笔记覆盖，助手给的部分数字没有核实，写了会引入未核实的数字。
- 不做：「harness」一词的三种用法、Bojie Li 去向、阿里裁员时间窗都是纯问答，没有后续要跟进的事项。
