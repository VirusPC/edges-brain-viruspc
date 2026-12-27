# 2026-12-07 周复盘

## 范围

时间窗：2026-12-07 00:00:00 至 2026-12-13 23:59:59（Asia/Shanghai；UTC 对照 `2026-12-06T16:00:00Z`～`2026-12-13T15:59:59Z`）。文中时间均已换算为 Asia/Shanghai。

**本次未读到 trace，依据仅来自会话与仓库。** 日复盘正文（`.edges/dream/daily-conversation-deposit/`）只作仓库内旁证引用，不当用户原话。

对话扫描覆盖：76 个助手全部覆盖，其中 10 个有窗内发言、66 个为空、0 个未翻完。窗内共 614 条消息，其中用户消息 222 条；121 条被截断，其中用户消息 3 条，被截断的原话只引能看到的部分并标「转写截断」。本周新建 1 个助手（manus studio 专家），窗内无发言。窗内另有若干敏感对话已按规则排除，不写入公开正文。

读过的入口：工作区根 [`AGENTS.md`](https://github.com/VirusPC/edges-workspace-viruspc/blob/main/AGENTS.md) 与 [`.edges/compose/README.md`](https://github.com/VirusPC/edges-workspace-viruspc/blob/main/.edges/compose/README.md)（工作区 main `74ae31a1`）；公开脑根 `AGENTS.md`、[周复盘 SKILL](https://github.com/VirusPC/edges-brain-viruspc/blob/75199420b2fe899d300e9f17d1b09c13ed11f210/.edges/routines/weekly-retrospective/SKILL.md)、[`retrospectives/weekly/README.md`](https://github.com/VirusPC/edges-brain-viruspc/blob/75199420b2fe899d300e9f17d1b09c13ed11f210/retrospectives/weekly/README.md)（均取公开脑 main `75199420`）。**上一期 `2026-11-30--周复盘` 在仓库里不存在**（原因见「实际怎样·周复盘自身」），所以「本该怎样」取最近一期已落仓的 [2026-11-23 周复盘](https://github.com/VirusPC/edges-brain-viruspc/blob/75199420b2fe899d300e9f17d1b09c13ed11f210/retrospectives/weekly/2026-11-23--周复盘/INDEX.md)（[#636](https://github.com/VirusPC/edges-brain-viruspc/pull/636)）。同目录没有 `COMMENTS.md`。

| 仓 | 窗内合入 PR | 窗内新建 PR | 备注 |
| --- | ---: | ---: | --- |
| [VirusPC/edges-brain-viruspc](https://github.com/VirusPC/edges-brain-viruspc)（公开脑） | 12 | 12 | first-parent 12 个 commit 都是 PR 合入（merge commit），0 直推 main。窗起 [`1d236ad0`](https://github.com/VirusPC/edges-brain-viruspc/commit/1d236ad083846abc4d22605659abebfac6dfd8a5)（#654，12-08 11:58），窗末 [`819bc614`](https://github.com/VirusPC/edges-brain-viruspc/commit/819bc614825f7eec89afe03564a785968600a27a)（#660，12-13 19:53）。[#663](https://github.com/VirusPC/edges-brain-viruspc/pull/663) 窗内开出，窗后（12-14 00:09）合入。窗末仍开着：[#647](https://github.com/VirusPC/edges-brain-viruspc/pull/647)（12-03 起） |
| [VirusPC/edges](https://github.com/VirusPC/edges)（框架） | 3（[#155](https://github.com/VirusPC/edges/pull/155) [#156](https://github.com/VirusPC/edges/pull/156) [#157](https://github.com/VirusPC/edges/pull/157)，全是任务卡） | 3 | 窗末 [`85834732`](https://github.com/VirusPC/edges/commit/85834732931b4038f8981e9b3e56a503262d2302)。仍开着：[#149](https://github.com/VirusPC/edges/pull/149)（12-01 起）、[#120](https://github.com/VirusPC/edges/pull/120)（11-09 起）。窗内没有代码改动，没有新 tag 或 Release（最新 `@viruspc/edges@0.9.0`，12-01） |
| [VirusPC/edges-workspace-viruspc](https://github.com/VirusPC/edges-workspace-viruspc)（工作区根） | 0 | 0 | 最后一次合入是 #35（12-06 23:29，更新子模块指针）。指针停在公开脑 `a11c9c7f`、框架 `0eeb4e25`（都是 12-06 23:28）；此后公开脑又合入 12 个 PR，框架合入 3 个 |
| VirusPC/edges-brain-viruspc-private（私密脑） | 7 | 7 | 已读 PR 列表元数据（#26–#32）；公开正文只记编号，不写标题或正文 |

Issue：三个公开或工作区仓窗内都没有 Issue 活动。PR 审阅：公开脑 13 个窗内 PR 的正式 review 都是 0 条，全部由仓主直接合入（个人仓，不当问题）。CI 与看板见「实际怎样」。

## 本该怎样

本周仓库里没有事先写下的周目标，不事后画靶。上期行动取自最近一期已落仓的 [2026-11-23 周复盘「下次做什么」](https://github.com/VirusPC/edges-brain-viruspc/blob/75199420b2fe899d300e9f17d1b09c13ed11f210/retrospectives/weekly/2026-11-23--周复盘/INDEX.md)。这几条都是复盘建议，不是用户承诺。中间隔的 11-30 期定稿已交付但没有落仓（见「实际怎样·周复盘自身」），所以本期对这三条算第二次验收：

1. **Deploy 连败写成仓内结论，并二选一落地**：改 `.github/workflows/deploy.yml` 并有连续成功的证据；或者写明「故意保留 ECS SSH + ghproxy」。
2. **看板卡面收口一次（最小集）**：拆仓卡离开 `in_progress` 或写明对应关系；`feedback_retro_comments_in_separate_file` 迁入公开脑或写明只留在框架；`11-27--…post-稿` 卡改 `cancelled` 或写明仍有效；`11-24--AI-资讯内嵌阅读容器与-AI-侧边栏` 与 #619 对齐。
3. **决定 `edges-create-edges` 卡的去留**：三选一写进卡内，并注明与 ADR 0054 的关系。

对话层：这三条在窗内对话里都没有被用户提到，既没有叫停，也没有改口或排期。

## 实际怎样

### 上期行动验收

1. **没做成。**
   - 仓库：`deploy.yml` 最后一次改动还是 2026-10-20 的 [`da1be56a`](https://github.com/VirusPC/edges-brain-viruspc/commit/da1be56ae002cf2d01ec3e548ae0d5cdd24a841e)（#332），没有书面结论，`2026-11-23--周复盘/` 下也没有 `COMMENTS.md`。窗内 Deploy 12 次：成功 9、取消 3（12-13 19:52–19:53 连续合入日复盘 PR 时被并发取消：`49106147257`、`49106182528`、`49106221568`），**0 失败**。但连败并没有确认结束：窗前的 11-30、12-01、12-06 仍有失败 run（例如 12-06 23:29–23:32 的 `47667225679`、`47667452382`、`47667542980`）。本周全绿，更可能是这周合入少，不能当成已经修好。
   - 对话：窗内未见用户谈到 Deploy。唯一提到 Deploy 的是周复盘自己在 12-07 08:40:10 交付 11-30 期定稿时的助手消息：「Deploy 本期又失败了 6 次，还是倒在同一处「Pull personal checkout on ECS」，这 6 次也没有人在对话里提到。」（**转写截断**）。这是助手对上一周的陈述，不是用户表态。
2. **没做成。** 点名的几张卡窗内都没有改动：
   - 拆仓卡 [`in_progress/2026-10-20--把个人大脑从-VirusPCedges-系统仓拆出去`](https://github.com/VirusPC/edges/tree/main/.edges/projects/2026-09-09--edges-extensions/tasks/in_progress/2026-10-20--把个人大脑从-VirusPCedges-系统仓拆出去) 仍在 `in_progress`，最后一次改动是 11-02 的 [`3d3534da`](https://github.com/VirusPC/edges/commit/3d3534da4a6bebcdfe0053756f20877331ecb548)。
   - `feedback_retro_comments_in_separate_file` 仍然只在框架仓 `.edges/memory/feedbacks/`（最后一次改动是 10-27 的 [`24fdc02d`](https://github.com/VirusPC/edges/commit/24fdc02d5feb61017fcb9a33fa12700610723dec)），公开脑 `.edges/memory/feedbacks/` 里没有。
   - `.edges/tasks/backlog/2026-11-27--把时序数据分析和实时阴影渲染笔记起草成-post-稿` 最后一次改动是 11-27（[`e0a85b68`](https://github.com/VirusPC/edges-brain-viruspc/commit/e0a85b688281f9c9c743bf73df40812ddd38013d)）；`.edges/tasks/backlog/2026-11-24--AI-资讯内嵌阅读容器与-AI-侧边栏` 最后一次改动是 11-24（[`383fe86c`](https://github.com/VirusPC/edges-brain-viruspc/commit/383fe86c68622874a99d0b2e059f0236a8484848)），和 `projects/2026-09-13--site-and-content/tasks/backlog/2026-11-24--自研扩展为-AI-资讯站点做分屏阅读与会话沉淀` 两张卡仍然并存。
   - 新发现一张过时卡：[`backlog/2026-12-01--更新-edges-workspace-viruspc-子模块指针以跟上-070`](https://github.com/VirusPC/edges-brain-viruspc/blob/75199420b2fe899d300e9f17d1b09c13ed11f210/.edges/tasks/backlog/2026-12-01--更新-edges-workspace-viruspc-子模块指针以跟上-070/INDEX.md) 的完成标准是「三个子模块 SHA 分别等于三个远程仓当时的 main tip」。工作区 #33（12-01）、#34（12-01）、#35（12-06）已经更新过指针，卡却还在 `backlog`。是否已满足完成标准，由用户判断。
   - 对话：窗内用户没有谈到拆仓卡、`feedback_retro_comments_in_separate_file`、post-稿卡或内嵌阅读容器卡。12-13 用户集中记了新卡，但没有顺带处理这些旧卡。相近但不算表态：日复盘 12-08 22:21:53，用户说「该合并的合并吧。」这是针对当时开着的日复盘 PR，不是对看板收口的表态。
3. **没做成。** 仓库：`tasks/backlog/2026-11-15--个人大脑根目录新建-edges存观点与判断并加-edges-create-edges-skill` 最后一次改动是 11-15 的 [`4d245e64`](https://github.com/VirusPC/edges-brain-viruspc/commit/4d245e64a05377b231bef7d05b583e69478e9832)，卡内没有三选一结论。对话：窗内未见。

三条都已结转多期（第 1 条在 11-23 期就已是第四次结转），本周仍然一条没动，对话里也没有用户表态。

### 周复盘自身

- 仓库现状：`retrospectives/weekly/` 下没有 `2026-11-30--周复盘/`，也找不到对应 PR（按「周复盘」「2026-11-30」搜 PR，只有日复盘 #635 等）。仓库内的旁证是 [2026-12-08 日复盘](https://github.com/VirusPC/edges-brain-viruspc/blob/75199420b2fe899d300e9f17d1b09c13ed11f210/.edges/dream/daily-conversation-deposit/2026-12-08T05-19-06+08-00/INDEX.md) 的一行：「不做：周复盘通报上周（11-30 到 12-06）周复盘草稿与建议，属于周复盘自己的产出，由那条线处理。」
- 对话层补正：2026-11-30 期**定稿已经合成**，并于 12-07 08:40（Asia/Shanghai）发给用户。周复盘，12-07 08:40:10：「上周（11-30 到 12-06）的周复盘写好了，附件就是正文。」（**转写截断**）。
- 没落仓的原因：交付后 33 秒弹出写入公开脑的批准卡，结果过期、无人应答。周复盘，12-07 08:40:43：「[approval card] Create branch and commit weekly retro via gh API on Grok Bot's computer | outcome: expired without an answer」。这是批准卡过期，不代表用户作出了决定。
- 之后：周复盘这个聊天窗内用户消息为 0 条；其他助手的窗内消息里检索「周复盘」「11-30」，用户没有问及那期去哪了，也没有要求补开 PR。

### 本周主线

- **日复盘每天都跑了，但 Langfuse 拉取 7 天里有 6 天是缺口。** 12-07 到 12-13 的日复盘都已合入：[#652](https://github.com/VirusPC/edges-brain-viruspc/pull/652)、[#653](https://github.com/VirusPC/edges-brain-viruspc/pull/653)、[#656](https://github.com/VirusPC/edges-brain-viruspc/pull/656)–[#660](https://github.com/VirusPC/edges-brain-viruspc/pull/660)。各篇「范围」记的 Langfuse 状态如下：
  - 12-07、12-08：HTTP 530（Cloudflare error 1033），`status=gap`。对话旁证：Grok Bot，12-08 11:56:58，助手报告 Langfuse 返回 Cloudflare 530；用户 12-08 15:04:15 说那台主机停了、已重启（原话含主机名，此处略去），15:04:31「我怀疑是断电过」，15:04:58「历史数据我想都补上」。
  - 12-09：`status=ok`，拉到 107 条根 / turn 级 observation。
  - 12-10 至 12-13：连通检查在 TLS 握手阶段被断开。**缺口原因有两种说法，并列如下，不下结论：**
    - 日复盘正文：12-10、12-11、12-12 各篇写「实例只在用户自己的电脑所在内网可达」（[12-10](https://github.com/VirusPC/edges-brain-viruspc/blob/75199420b2fe899d300e9f17d1b09c13ed11f210/.edges/dream/daily-conversation-deposit/2026-12-10T05-21-48+08-00/INDEX.md)、[12-11](https://github.com/VirusPC/edges-brain-viruspc/blob/75199420b2fe899d300e9f17d1b09c13ed11f210/.edges/dream/daily-conversation-deposit/2026-12-11T05-23-53+08-00/INDEX.md)、[12-12](https://github.com/VirusPC/edges-brain-viruspc/blob/75199420b2fe899d300e9f17d1b09c13ed11f210/.edges/dream/daily-conversation-deposit/2026-12-12T05-19-35+08-00/INDEX.md)）。
    - 日复盘对话：日复盘，12-13 19:34:54，助手：「前 4 天（12-10 到 12-13）一直报缺口，是定时任务读错了配置：默认环境里只有公私钥，没有 `LANGFUSE_HOST` / `LANGFUSE_BASE_URL`……隔离运行的定时任务没加载这个文件，转而误读了内网 Langfuse 的 `.env`，才在 TLS 握手阶段断开。」（**转写截断**）。
  - 12-12 和 12-13 的第一次拉取，还因为运行环境里没有地址变量记成「配置缺失」。
  - 缺口期间，补充输入的搜索索引每天也有 2–16 小时没有新消息（见 [12-10](https://github.com/VirusPC/edges-brain-viruspc/blob/75199420b2fe899d300e9f17d1b09c13ed11f210/.edges/dream/daily-conversation-deposit/2026-12-10T05-21-48+08-00/INDEX.md)、[12-11](https://github.com/VirusPC/edges-brain-viruspc/blob/75199420b2fe899d300e9f17d1b09c13ed11f210/.edges/dream/daily-conversation-deposit/2026-12-11T05-23-53+08-00/INDEX.md)、[12-13](https://github.com/VirusPC/edges-brain-viruspc/blob/75199420b2fe899d300e9f17d1b09c13ed11f210/.edges/dream/daily-conversation-deposit/2026-12-13T05-17-09+08-00/INDEX.md) 各篇）。
  - 用户对缺口的处理：日复盘，12-13 19:34:04，用户：「langfuse 还缺口么」；19:35:50：「数据找人补充下」。助手 19:39:24 报告补拉 404 条，核对后没有遗漏的新候选（**转写截断**）。
  - 窗后的 12-14 日复盘（[#666](https://github.com/VirusPC/edges-brain-viruspc/pull/666)，未合入）记 `status=ok`、74 条。
- **日复盘 PR 积压后集中合入。** #656–#660 分别在 12-09 至 12-13 的 05:2x 开出，12-13 19:51–19:53 一次合完。用户当天开的卡 [#664](https://github.com/VirusPC/edges-brain-viruspc/pull/664) 背景里直接写了「目前还有多份日复盘 PR（#656–#660）开着待审」，并把它当作降低 review 成本的动机。对话过程：
  - 日复盘，12-13 19:28:30，用户：「还有没看过的日复盘么」。助手 19:29:23：「还开着 5 天的日复盘 PR（12-09 到 12-13），外加 2 个对应私密脑 PR」（**转写截断**）。
  - 日复盘，12-13 19:31:34，用户：「这5天有什么我特别的需要关注的吗」。
  - 日复盘，12-13 19:50:49，用户：「其他的复盘也都 正常merge吧。」（后半句与本题无关，略）。助手 19:56:02 报告 7 个日复盘 PR 都用普通 merge 合入（**转写截断**）。这与任务记录员 12-13 19:01:31 用户对框架卡说的「都合并，不要squash」一致。
- **12-13 晚集中记卡。** 19:02–19:33 合入框架 3 张卡（#155–#157）和公开脑 4 张卡（#655 更新、#661、#662、#664）。窗内只有卡，没有一张卡有对应的实现 PR。对话依据见下面六类盘点。

### CI

- **公开脑 Deploy**：12 次，成功 9、取消 3、失败 0（详见上期行动第 1 条）。
- **公开脑 Pages site**：13 次，成功 10、失败 1、取消 2。失败的是 `47982079585`（#654 分支，12-08 11:51），日志报 `error: 'Chrome socket failed'`（测试里 Chrome websocket 连接失败），同分支后续 run 和 main 都是绿的。只出现一次，先不当成问题。
- **框架 Frozen install**：4/4 成功。窗内没有 Publish run。

### 六类沉淀盘点

**Memory**
- 落仓（公开脑）：
  - 新增 [`project_codex_phone_resume_blocked_by_desktop_writer`](https://github.com/VirusPC/edges-brain-viruspc/blob/75199420b2fe899d300e9f17d1b09c13ed11f210/.edges/memory/projects/project_codex_phone_resume_blocked_by_desktop_writer/INDEX.md)，经 [#658](https://github.com/VirusPC/edges-brain-viruspc/pull/658)（12-11 日复盘）合入。内容是：手机续接 Codex 会话报 active writer 时，要重启电脑端的 Codex 后台服务。
  - 更新 [`project_langfuse_traces_immutable_keep_dirty`](https://github.com/VirusPC/edges-brain-viruspc/blob/75199420b2fe899d300e9f17d1b09c13ed11f210/.edges/memory/projects/project_langfuse_traces_immutable_keep_dirty/INDEX.md)，经 [#656](https://github.com/VirusPC/edges-brain-viruspc/pull/656) 合入，补了「同 id 重复写入不要按 id 删」一节（来自 12-08 补历史导出时的重复记录，Grok Bot 12-08 15:18:13 问题卡，用户选「删掉 44 轮重复记录」）。这次更新把 frontmatter 的 `edges-origin-session-id` 从原来的 `sand-subagent-…` 改成了 `daily-retro-2026-12-09`，见「建议补充内容清单」第 2 条。
- 框架仓：无。`feedback`、`user` 类型：无。
- 仅卡：无。
- 对话：窗内用户没有明确要求记录 memory。12-08 15:09 Agent Memory 专家的两条用户消息是问 memory benchmark 评测集规模，属于知识问答，不是沉淀要求。

**Skill**
- 窗内落仓：无。
- 窗内开出、窗后合入：[#663](https://github.com/VirusPC/edges-brain-viruspc/pull/663) 把 `.edges/skills/managed/box-disk-cleanup/` 迁到根 `skills/managed/agent-workspace-cleanup/`，改写成通用 skill，附 `references/tool-and-host-conventions.md`、只读扫描脚本 `scripts/residue-scan.py`（752 行）和 skill 自带的 `.edges/` 笔记。PR 正文写了验证：`py_compile`、临时仓实测、隐私 rg 检查。
  - 对话来源：Grok Bot，12-13 18:40:48，用户：「我之前有个清理磁盘的 routine 是吧」；18:50:43：「发现 manus 有意识到 worktree的问题。（但没有意识到问 一次性仓库副本问题）」；18:55:40：「方案1。另外动手前我们先思考下，是否是个不绑定 grok bot 的 通用skill？」；19:00:16：「改成通用的 agent-workspace-cleanup，特殊逻辑放到skill下的referenced&scripts里」。Grok Bot 19:23:42 报告 PR 已开好、等用户审完确认后再合（**转写截断**）。窗内没有用户对 #663 的合并表态，合并发生在窗后 12-14 00:09。
  - 前置背景：12-10 用户要求清理 MacBook 本地 worktree。Grok Bot，12-10 17:35:53，用户：「帮忙清理下我macbook本地的worktree」。17:55:47 的问题卡「删哪些？」outcome 为 skipped；12-11 08:12:11 助手：「MacBook 的 worktree 我还没删，还在等你选删哪些。」窗内没有看到删除结果。
- 仅卡：
  - `grokbot-computer-recovery`：卡 [`projects/agent-infra/tasks/backlog/2026-12-13--补充-grokbot-computer-recovery-skill`](https://github.com/VirusPC/edges-brain-viruspc/blob/75199420b2fe899d300e9f17d1b09c13ed11f210/projects/agent-infra/tasks/backlog/2026-12-13--补充-grokbot-computer-recovery-skill/INDEX.md)（[#662](https://github.com/VirusPC/edges-brain-viruspc/pull/662)，high）。IT资产管理，12-13 19:17:53，用户：「另外记录一个task，后续补充一个 grokbot-computer-recovery skill」；19:18:52：「high」；19:18:56：「入库」。skill 正文未写。
  - 框架「skills 只保留 managed、去掉 referenced」：[#157](https://github.com/VirusPC/edges/pull/157)，high，完成标准待 grill。

**Task**
- 公开脑新卡 / 更新：
  - [#655](https://github.com/VirusPC/edges-brain-viruspc/pull/655)：「所有类型文件补充可选溯源字段」，12-08 开卡；12-13 补上要点级出处，并把优先级调为 high（[`5a9da5dc`](https://github.com/VirusPC/edges-brain-viruspc/commit/5a9da5dc)）。
    - 文件级：日复盘，12-08 22:21:53，用户：「该合并的合并吧。另外，记录一个task，所有类型文件都补充可选字段：记录langfuse来源、主机id、sessionId 等，能追溯会原始会话信息和langfuse来源信息。」助手 22:28:37 开出 #655。
    - 要点级：日复盘，12-13 19:37:25，用户：「另外记录一个task，edges里的所有材料，如果有可能需要记录每个点的出处session或者langfuse记录啥的」。19:37:41 问题卡，用户选择「直接补进 #655，把文件级和要点级出处合在同一张卡里」。19:38:10：「不然，不管是我还是agent都难以review内容的合理性。」19:38:14：「high 优先级」。19:45:36：「合并」。
  - [#661](https://github.com/VirusPC/edges-brain-viruspc/pull/661)：「放开 edges-dream 对 .edges 目录的限制」，urgent。日复盘，12-13 19:15:53，用户：「还有，现在限制的有点死。我认为整个 .edges 目录都应该可自进化就好，保持简单，不需要太多复杂逻辑。你觉得」；19:16:57：「urgent」。助手 19:19:31 报告开出 #661；用户 19:20:06：「合并」。用户当场定了 urgent，但没有谈框架侧落点。
  - [#662](https://github.com/VirusPC/edges-brain-viruspc/pull/662)：grokbot-computer-recovery skill，high，挂在 `projects/agent-infra` 下（**仅卡**）。
  - [#664](https://github.com/VirusPC/edges-brain-viruspc/pull/664)：「复盘产物拆成模板化数据 + HTML 展示」，medium。日复盘，12-13 19:28:29，用户：「记录个task，复盘后面最好也拆 模版化数据 + html 展示。」19:28:35：「降低review成本，节省注意力」；19:29:06：「medium 优先级」。19:33:46：「上个任务先合并进去」，助手 19:34:00 报告 #664 已合入。
- 框架新卡：
  - [#155](https://github.com/VirusPC/edges/pull/155)：artifacts 目录，medium。任务记录员，12-12 18:41:52，用户：「可能需要真实存在一个 aritfacts 目录，用于导入pdf 等各种非指定type的东西。」18:42:01：「与notes、memory 等平级」；18:48:15：「medium，落库吧」。
  - [#156](https://github.com/VirusPC/edges/pull/156)：create task 时用交互式提问确认优先级，medium。任务记录员，12-12 18:48:17，用户：「另外，create task 时，应该ask user question，提问优先级。这个也记录一个task。」12-13 18:36:56 助手报告 #156 已开出（12-12 当晚未落盘，次日才开 PR）。
  - [#157](https://github.com/VirusPC/edges/pull/157)：去掉 referenced，high。任务记录员，12-13 18:38:26，用户：「记录个task，skills 应该不需要referenced类型，只需要 managed。……」；18:46:41：「high 优先级」。
  - 合并方式：任务记录员，12-13 19:01:31，用户：「都合并，不要squash」。助手 19:04:10 报告 #155、#156、#157 都用普通 merge 合入。
- 状态迁移：两个仓窗内**没有任何卡进入 `in_progress` 或 `done`**，`git diff --name-status` 里只有新增，没有改名移动。
- 仅卡：上面 7 张卡都还在 `backlog`。其中 #155–#157 写了「完成标准待 grill-with-docs 补」；#662 没有完成标准一节。

**Routine**
- 落仓：[`.edges/routines/daily-conversation-deposit/SKILL.md`](https://github.com/VirusPC/edges-brain-viruspc/blob/75199420b2fe899d300e9f17d1b09c13ed11f210/.edges/routines/daily-conversation-deposit/SKILL.md) 经 [#656](https://github.com/VirusPC/edges-brain-viruspc/pull/656) 补了一条：「公网入口在 Cloudflare 后面：请求要带明确的 `User-Agent`……拿到 403 时先换 UA 重试一次」。版本说明也从 v4.38.0 改成了 v4.71.0。
- 新例程：无。`grokbot-box-disk-residue-check/INDEX.md` 只随 #663 改了链接（窗后合入）。
- 仅卡：无。
- 对话：窗内用户没有要求新建或修改 routine。用户 12-13 问「我之前有个清理磁盘的 routine 是吧」，是查询，不是修改要求。日复盘例程补 Langfuse 前置说明是助手提议，用户没有回应（见清单第 4 条）。

**Note**
- 落仓：
  - [`projects/2026-09-09--project-memory/notes/2026-12-08--腾讯-octop-memory-随读笔记/`](https://github.com/VirusPC/edges-brain-viruspc/blob/75199420b2fe899d300e9f17d1b09c13ed11f210/projects/2026-09-09--project-memory/notes/2026-12-08--腾讯-octop-memory-随读笔记/INDEX.md)，经 [#654](https://github.com/VirusPC/edges-brain-viruspc/pull/654) 合入，6 个 commit 逐步补了记忆配置对照表等内容。窗内对话没有出现相关讨论。
  - [`notes/2026-10-21--跨工具-skill-与-plugin-的一处编写多处安装/`](https://github.com/VirusPC/edges-brain-viruspc/blob/75199420b2fe899d300e9f17d1b09c13ed11f210/notes/2026-10-21--跨工具-skill-与-plugin-的一处编写多处安装/INDEX.md) 经 [#653](https://github.com/VirusPC/edges-brain-viruspc/pull/653) 补了「2026-12-07 补充：hooks 的分发」一节。其中助手提出的 `edges hooks add/install/…` 方案，原文标了「助手建议，用户未表态」。
- 窗后：#663 带了两篇 Manus worktree 对照笔记。对话来源：Grok Bot，12-13 18:53:03，用户：「在他下面初始化一下edges，补充notes如何」；18:53:11：「产品评测里也关联下」。
- 仅卡：无。
- 不列为缺口：12-13 把 n8n 服务迁到另一台主机后，用户问「清单里记录了么」（负责该主机的设备助手，12-13 19:19:55），助手随后补进了设备助手的本机资产/服务清单（IT资产管理，12-13 19:26:24，**转写截断**）。用户要求登记的是资产清单，不是 edges 模块。

**Project**
- 新 project：无。
- 已有 project 新增子层：`projects/agent-infra/` 新增 `tasks/` 看板（#662）；`projects/2026-09-09--project-memory/` 新增 `notes/`（#654）。
- 仅卡：无。
- 对话：窗内公开对话没有新建 Project 的请求。

### 未合入与关闭

窗内没有关闭未合入的 PR。公开脑 #647（教学主题，12-03 起）、框架 #149（12-01 起）、#120（11-09 起）仍开着，窗内没有新动静。私密脑 7 个 PR 全部合入。

## 为什么

- **结转三项连续多期没动，可能因为它们都是没有挂卡的收尾活，在 12-13 集中记卡时排不上。** 依据：三项涉及的卡和文件窗内都没有 commit；窗内对话里用户也没有提到这三项。同一时段用户点名新开的 7 张卡都有用户定的优先级（例如 #661「urgent」、#655「high 优先级」），这三项没有。继续原样结转的意义在下降，所以本期「下次做什么」第 1 条改成一次性裁决，可以写「不做」。
- **上一期周复盘没有落仓，因为定稿交付后写入公开脑的批准卡过期、无人应答。** 依据：周复盘 12-07 08:40:10 交付定稿，08:40:43 的批准卡「expired without an answer」（见「实际怎样·周复盘自身」）。之后窗内用户没有问及，也没有要求补开。结果是本期验收要跳回 11-23 期，中间一周的仓库活动（例如 11-30 到 12-01 的 0.7.0–0.9.0 发版与受控自进化接入，#644、框架 #146）没有经过周复盘。
- **日复盘依据在大多数天里只来自补充输入，原因有两种说法，并列如下。** 一是日复盘正文的说法：12-10 至 12-12 各篇写「实例只在用户自己的电脑所在内网可达」。二是日复盘对话的说法：日复盘，12-13 19:34:54，助手解释为定时任务没有加载本机 Langfuse 地址配置，「转而误读了内网 Langfuse 的 `.env`，才在 TLS 握手阶段断开」（**转写截断**）。两者都是助手的记录或解释，用户没有对此下结论。另外，#662 卡面写着共享电脑上的 Tailscale「离线 46 天」，12-13 才重装；12-14 拉取恢复正常。时间上吻合，但 12-09 那次也拉通了，所以不能断定唯一原因就是 Tailscale。
- **日复盘 PR 积压到 12-13 晚才集中合入，与用户想降低 review 成本有关。** 依据：日复盘，12-13 19:28:35，用户在提出「复盘后面最好也拆 模版化数据 + html 展示」时说「降低review成本，节省注意力」；19:50:49 要求「其他的复盘也都 正常merge吧。」
- **做得好、该保持：**
  - 日复盘的「范围」每天都如实记了缺口、补拉和索引滞后时长，没有把空白当成已经看完。这让本期能直接从仓库读出数据源的质量。
  - 新卡普遍写了背景、现状、关联卡和待讨论点。#157 还把 referenced 类型的历史追到了具体 commit（`cb3e6e21`、`b9f55552`）。
  - #663 带了只读扫描脚本、验证记录和隐私检查，符合「重复操作先写脚本」的硬约束。
  - 12-13 集中合入时，用户两次要求普通 merge、不 squash（任务记录员 19:01:31「都合并，不要squash」；日复盘 19:50:49「其他的复盘也都 正常merge吧。」），合入历史保留了每个 PR。

## 下次做什么

（至多 3 条，均为复盘建议，不是用户承诺。）

1. **结转项一次性裁决，下期起不再原样结转。**
   - **来源：** 11-23 期「下次做什么」三条（本期验收全部没做成，窗内对话也没有用户表态），加上本期新发现的过时卡 `2026-12-01--更新-edges-workspace-viruspc-子模块指针以跟上-070`。
   - **完成标准：** 在本期 `COMMENTS.md`（或相关卡内）逐项写明「做 / 不做 / 留待某触发条件」：Deploy（改 `deploy.yml`，或写明故意保留）、拆仓卡、`feedback_retro_comments_in_separate_file`、`post-稿` 卡、内嵌阅读容器卡与分屏阅读卡、`edges-create-edges` 卡、workspace 指针卡。写「不做」的项，下期不再验收。
2. **确认 2026-11-30 周复盘是否补开公开脑 PR（或在 `COMMENTS.md` 写明不补）。**
   - **来源：** 11-30 期定稿 12-07 08:40 已交付，写入公开脑的批准卡 08:40:43 过期、无人应答，所以 `retrospectives/weekly/2026-11-30--周复盘/` 至今不存在；窗内用户未问及或要求补开。
   - **完成标准：** 用户确认后，该目录的 `INDEX.md` 经 PR 合入；或者用户确认不补，并在本期 `COMMENTS.md` 写明「该周不补」。
3. **给 urgent 卡 #661 定下框架侧落点。**
   - **来源：** [#661](https://github.com/VirusPC/edges-brain-viruspc/pull/661) 是窗内唯一的 urgent 卡，用户 12-13 19:16:57 定「urgent」、19:20:06「合并」，但没有谈框架侧落点；窗内卡没有进展。要改的 `edges-dream` 正文在框架仓 [`packages/skills/edges-dream/SKILL.md`](https://github.com/VirusPC/edges/blob/main/packages/skills/edges-dream/SKILL.md)，卡却在公开脑看板。框架已有相关卡 `.edges/projects/2026-09-13--observation/tasks/backlog/2026-11-30--结合运行监控与日复盘让-Edges-自进化`，两张卡互相没有链接。
   - **完成标准：** 卡内写明框架侧对应的卡或 PR，并链接上述框架卡；或者框架仓已有改 `edges-dream` SKILL 的 PR。

## 展望

下面是本周冒出来、但还没收成可执行路线的方向。这些不是上期结转项的重抄，相关卡也都还在 `backlog`，不当作已做成。

1. **Edges 材料模型的四处改动：溯源字段、artifacts 目录、去掉 referenced、`.edges` 整体可增删。**
   - **依据：** 四件事都由用户分别提出。artifacts：任务记录员，12-12 18:41:52「可能需要真实存在一个 aritfacts 目录……」（框架 #155）。去掉 referenced：任务记录员，12-13 18:38:26「记录个task，skills 应该不需要referenced类型，只需要 managed。……」（框架 #157）。溯源：日复盘，12-08 22:21:53 文件级、12-13 19:37:25 要点级（#655）。`.edges` 整体自进化：日复盘，12-13 19:15:53「我认为整个 .edges 目录都应该可自进化就好……」（#661）。仓库侧：#155 卡内写明与 ADR 0054「固定六类」的关系待讨论；#157 写「managed 可以定义是否允许 agent 自己修改」。
   - **说明：** 用户是在不同助手、不同时间分别提的，窗内没有一句话要求把它们放在一起讨论或排序。四张卡都会改材料的 schema 或权限边界，**把它们合并讨论、统一排期，是复盘建议，不是用户意图**。
   - **与「下次做什么」的区别：** 第 3 条只给 #661 定落点；这里说的是四张卡可能要一起考虑，目前没有任何路线。
2. **复盘交付从纯 Markdown 走向「结构化数据 + HTML」。**
   - **依据：** 日复盘，12-13 19:28:29，用户：「记录个task，复盘后面最好也拆 模版化数据 + html 展示。」19:28:35：「降低review成本，节省注意力」；19:28:44：「前期简单快速跑通没啥问题，现在觉得很好用，该打磨了」。[#664](https://github.com/VirusPC/edges-brain-viruspc/pull/664) 关联了 11-29 的「日复盘开出 PR 后紧跟一份 review HTML 审阅页」卡。本周 #656–#660 积压后集中合入，是同一问题的仓库表现。
   - **与「下次做什么」的区别：** 这是例程产物形态的改版方向，还没有 schema 或模板。不属于结转项裁决。
3. **共享电脑作为常驻运行面的可恢复性。**
   - **依据：** IT资产管理，12-13 19:04:37，用户：「你 grokbot 上的tailscale开着么」；19:04:58 助手回报 Tailscale 程序和状态在之前电脑更新重置时被清掉（**转写截断**）；19:05:19 用户：「开一下」；19:09:54：「done」。随后 19:17:53 用户：「另外记录一个task，后续补充一个 grokbot-computer-recovery skill」。仓库侧：[#662](https://github.com/VirusPC/edges-brain-viruspc/pull/662) 卡面写着 Tailscale 状态「在之前某次电脑更新重置后被清掉」、「离线 46 天」；已有记忆 `project_grok_bot_box_tailscale_silent_loss`（10-25）记的是同一类事。本周日复盘 6 天拉不到 Langfuse。
   - **与「下次做什么」的区别：** 这里说的是把共享电脑恢复做成固定流程（skill、自检），涉及每日例程的依据质量；不是看板收口。
4. **hooks 跨 agent 分发。**
   - **依据：** Grok Bot，12-07 15:10:12，用户：「hooks怎么分发」；15:15:54：「这么强诉求的东西，没人做？」；15:17:09：「或者说，我中央仓库可以针对不同 agent 定义不同的hooks，但是这堆东西要方便在不同项目里分发」；15:17:50：「我是想要现成的成熟开源工具」。15:18:52 助手回应目前这类开源工具都很早期，「我不建议拿来当底座。」（**转写截断**）。15:24:19 助手：「我的建议：Edges 自己的 CLI 做主路径，抄 Spec Kit 的统一事件名和各家翻译；各家的 plugin marketplace 只当补充。」（**转写截断**）。此后窗内没有用户回复。
   - **说明：** 用户认为这是强诉求，但他要的是现成的成熟开源工具；由 Edges CLI 做主路径只是助手提议，用户没有表态。
   - **与「下次做什么」的区别：** 只是待用户表态的方向，不建议在用户表态前开卡。笔记 [#653](https://github.com/VirusPC/edges-brain-viruspc/pull/653) 写入的一节也标了「助手建议，用户未表态」。

## 建议补充内容清单

（新模块候选默认待你确认，复盘不自行写入。已开且卡面写全的卡，例如 #664、#156，不重复列。）

1. **Task（补卡面正文）：#655 溯源卡的「现状」漏了已有的文件级出处字段。**
   - **类型：** Task（补卡面正文）
   - **正文：** 记忆类型早已有 `edges-origin-session-id` / `edges-agent-client`。框架 [`packages/skills/edges/references/memory/references/frontmatter-fields.md`](https://github.com/VirusPC/edges/blob/main/packages/skills/edges/references/memory/references/frontmatter-fields.md) 写着取自 `CURSOR_CONVERSATION_ID` / `CLAUDE_SESSION_ID`，并「**保留创建时的值**」。公开脑 `.edges/memory/` 41 个 INDEX.md 里有 40 个带这个字段，`.edges/tasks/` 和 `notes/` 里 0 个。Grok Bot 例程写入的值是 `daily-retro-2026-12-10` 这类自拟标签，不是真实 session 或 Langfuse id。
   - **建议去处：** #655 卡的「现状」，或框架看板对应的卡。
   - **依据：** 上述文件；卡内原文「目前没法追溯到产生它们的原始会话」。对话层没有新依据：用户两次谈溯源（日复盘，12-08 22:21:53；12-13 19:37:25）都没有提到 `edges-origin-session-id` 等现有字段，助手也没有指出。
   - **为什么值得补：** 设计时可以直接沿用或扩展现有字段，不用另起一套字段名。
   - **不补的代价：** grill 时可能重新发明字段，和 40 份现存记忆不兼容。
   - **处理结果：** 待你确认。
2. **Task（新卡候选）：dream 更新已有记忆时覆盖了出处字段。**
   - **类型：** Task（新卡候选）
   - **正文：** [#656](https://github.com/VirusPC/edges-brain-viruspc/pull/656) 更新 `project_langfuse_traces_immutable_keep_dirty` 时，把 `edges-origin-session-id: sand-subagent-92a59a87-…`、`edges-agent-client: cursor` 改成了 `daily-retro-2026-12-09` / `grok-bot`，和框架约定的「保留创建时的值」相反，原始出处丢了。还需要核实这是 CLI 行为还是例程手改。
   - **建议去处：** 框架看板（edges-dream 或 memory CLI 所在项目），或并入 #655 卡的动作。
   - **依据：** #656 diff；`frontmatter-fields.md` 第 13 行。对话层没有新依据，窗内没有人谈到这次覆盖。
   - **为什么值得补：** 这正是用户 12-13 19:38:10 强调的「不然，不管是我还是agent都难以review内容的合理性」的具体反例；#661 放开增删改以后，这类覆盖会更多。
   - **不补的代价：** 每次自进化更新都可能抹掉一条原始出处，而且无法事后恢复。
   - **处理结果：** 待你确认。
3. **Task（补卡面正文）：#662 grokbot-computer-recovery 卡缺完成标准和关联。**
   - **类型：** Task（补卡面正文）
   - **正文：** 补「完成标准」，例如 skill 落在哪、覆盖 Tailscale 重装与持久化状态目录、验收步骤；并关联已有记忆 [`project_grok_bot_box_tailscale_silent_loss`](https://github.com/VirusPC/edges-brain-viruspc/blob/75199420b2fe899d300e9f17d1b09c13ed11f210/.edges/memory/projects/project_grok_bot_box_tailscale_silent_loss/INDEX.md)。该记忆最后更新于 10-27，没有记 12-13 这一次「状态目录改存到持久化主目录」的新做法。
   - **建议去处：** 卡内，以及该记忆的 How to apply。
   - **依据：** 卡内没有「完成标准」一节，也没有链接该记忆（rg 0 命中）。对话层没有新依据：用户只定了优先级和入库（IT资产管理，12-13 19:18:52「high」、19:18:56「入库」），没有谈完成标准。
   - **为什么值得补：** 同一故障已经出现过至少两次（10-25、12-13）。
   - **不补的代价：** skill 写出来可能和记忆两处说法不一，下次重置后还是靠临场排查。
   - **处理结果：** 待你确认。
4. **Routine（例程定义候选）与 Task（卡面过时）：日复盘的 Langfuse 前置条件。**
   - **类型：** Routine（例程定义候选）与 Task（卡面过时）
   - **正文：** 在 `daily-conversation-deposit/SKILL.md` 写明两点：拉取前先载入本机 Langfuse 地址配置（运行环境只有公私钥）；连不上时按缺口记并标出可能原因。同时 [`2026-11-30--日复盘对话主源改为可用来源并处理搜索索引滞后`](https://github.com/VirusPC/edges-brain-viruspc/blob/75199420b2fe899d300e9f17d1b09c13ed11f210/.edges/tasks/backlog/2026-11-30--日复盘对话主源改为可用来源并处理搜索索引滞后/INDEX.md) 卡还在讲 ReadTranscript，而 #644 之后主路径已经是 Langfuse，卡面需要改写。
   - **建议去处：** 上述 SKILL 与卡。
   - **依据：** 12-12、12-13 日复盘都记了第一次拉取「配置缺失」；窗后 [#666](https://github.com/VirusPC/edges-brain-viruspc/pull/666) 原文「助手两次提议把 5:00 例程说明补上『拉取前先加载本机 Langfuse 地址配置……』，用户没有回应，属于助手提议但未采纳」。对话：日复盘，12-13 19:34:54，助手第一次提议补例程说明（**转写截断**）；用户 19:35:50 回的是「数据找人补充下」。19:39:24 助手补拉完成后再次提议（**转写截断**），之后用户只谈了溯源卡和合并，没有回应。另外，12-10 至 12-13 缺口原因有两种说法（见「实际怎样·本周主线」），补说明时应把两种可能都写上。
   - **为什么值得补：** 一周 6 天缺口，日复盘的依据大多降级成了补充输入；用户两次要求补数据（12-08 15:04:58「历史数据我想都补上」、12-13 19:35:50「数据找人补充下」），都是临时补拉。
   - **不补的代价：** 每次运行都要先失败一次再重拉；卡面和实际脱节，后来者会按错误的现状去修。
   - **处理结果：** 待你确认（例程那半条是助手提议、用户未表态，须先问）。
5. **Memory（更新已有记忆）：Langfuse 历史导出长期缺数据的原因。**
   - **类型：** Memory
   - **正文：** 在 `project_langfuse_traces_immutable_keep_dirty` 的 12-08 补充里加一句：Grok Bot 导出首次只回填最近 24 小时，且进度只往后走，所以导出开始之前的历史一直没有进去；12-08 补齐前就缺 5777 轮，另有 29 个 bot 从未导出过，这次一并补上。
   - **建议去处：** 公开脑 [`.edges/memory/projects/project_langfuse_traces_immutable_keep_dirty/INDEX.md`](https://github.com/VirusPC/edges-brain-viruspc/blob/75199420b2fe899d300e9f17d1b09c13ed11f210/.edges/memory/projects/project_langfuse_traces_immutable_keep_dirty/INDEX.md)。
   - **依据：** Grok Bot，12-08 15:18:11，助手：「实际缺的比停机这段多很多，补之前就缺 5777 轮。原因是导出 Skill 第一次只回填最近 24 小时，而且进度只往后走……有 29 个 bot 从来没导出过」（**转写截断**）。本地仓库核对：「首次：只回填过去 24 小时」这条规则已写在 `projects/routines/grokbot-langfuse-export/SKILL.md`、同目录 README、`.edges/routines/grokbot-langfuse-export/INDEX.md` 和卡 `.edges/tasks/backlog/2026-10-24--Grok-Bot-会话每小时写入-Langfuse`；但上述记忆的 12-08 补充只记了同 id 重复写入，没有记这次长期缺口及其原因。12-09 日复盘把「历史补齐」列为「已做完的一次性操作」，没有另开卡。
   - **为什么值得补：** 它解释了 Langfuse 里为什么会长期缺历史，影响日复盘和周复盘的依据质量；规则本身有记录，但「规则造成过什么后果」没有记录。
   - **不补的代价：** 以后再发现历史缺口时，要重新定位是导出进度的行为造成的。
   - **处理结果：** 待你确认。

**会话新挖候选的核对结果：**
- Mac mini FileVault 一条：[2026-12-09 日复盘](https://github.com/VirusPC/edges-brain-viruspc/blob/75199420b2fe899d300e9f17d1b09c13ed11f210/.edges/dream/daily-conversation-deposit/2026-12-09T05-15-21+08-00/INDEX.md) 已写明这类设备安全配置「只写进私密脑」，对应私密脑 #27（12-09 日复盘私密沉淀）。公开脑和框架仓没有相关记忆或任务卡，按该决定不收进公开清单。
- Langfuse「首次只回填 24 小时」一条：规则已落仓，实际后果未记进记忆，收为上面第 5 条。

已取消话题（#251、#255、doctor 断软链接、RAG/PageIndex、「笔记不强制走云端代理」）没有重开；窗内公开对话检索这些话题 0 命中。

敏感项：另有 1 条敏感项，未在私密脑开 PR，也不写入公开正文。
