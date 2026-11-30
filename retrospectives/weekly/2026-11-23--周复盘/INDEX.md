# 2026-11-23 周复盘

## 范围

时间窗：2026-11-23 00:00:00 至 2026-11-29 23:59:59（Asia/Shanghai；UTC 对照 `2026-11-22T16:00:00Z`～`2026-11-29T15:59:59Z`）。文中时间均已换算为 Asia/Shanghai。上期周复盘把 [#575](https://github.com/VirusPC/edges-brain-viruspc/pull/575)–[#578](https://github.com/VirusPC/edges-brain-viruspc/pull/578) 划为「窗后」，本期把它们计入。

**本次未读到 trace，依据仅来自会话与仓库。** 日复盘只作旁证，不替代用户原话。被截断的原话只引能看到的部分，并标明「转写截断」，不作补全。

读过的入口：工作区根 [`AGENTS.md`](https://github.com/VirusPC/edges-workspace-viruspc/blob/main/AGENTS.md) 与 [`.edges/compose/README.md`](https://github.com/VirusPC/edges-workspace-viruspc/blob/main/.edges/compose/README.md)、公开脑根 `AGENTS.md`、[`retrospectives/weekly/README.md`](https://github.com/VirusPC/edges-brain-viruspc/blob/main/retrospectives/weekly/README.md)、上期 [2026-11-16 周复盘 INDEX.md](https://github.com/VirusPC/edges-brain-viruspc/blob/main/retrospectives/weekly/2026-11-16--周复盘/INDEX.md)。仓库层核对了公开脑、框架仓 [VirusPC/edges](https://github.com/VirusPC/edges)、工作区根，以及私密脑的 PR 列表元数据。对话层逐一扫描全部 73 个助手，其中 12 个在窗内有发言（覆盖 `user-messages.jsonl` 501 条用户消息、`search-window.jsonl` 1733 条窗内消息；400 条转写截断）。没有写入任何仓库，也没有改看板。

| 仓 | 窗内合入 PR | 窗内新建 PR | 备注 |
| --- | ---: | ---: | --- |
| [VirusPC/edges-brain-viruspc](https://github.com/VirusPC/edges-brain-viruspc)（公开脑） | 61 | 59 | first-parent 61 个 commit 全是 PR 合入（51 个 squash、10 个 merge commit），0 直推 main；窗内关闭未合入 6 个（#544、#550、#567、#572、#574，另有窗内开又关的 [#620](https://github.com/VirusPC/edges-brain-viruspc/pull/620)）。窗起 [`69dcf6ac`](https://github.com/VirusPC/edges-brain-viruspc/commit/69dcf6acfc4b4816490022f947feca62323e7255)（#571），窗末 [`99ba6a5e`](https://github.com/VirusPC/edges-brain-viruspc/commit/99ba6a5ef0c3e4b10f3487f8ff739b27f2970c9d)（Merge #634，11-29 19:19） |
| [VirusPC/edges](https://github.com/VirusPC/edges)（框架） | 6（#135 #136 #137 #138 #139 #141） | 7 | 窗末仍 open：[#140](https://github.com/VirusPC/edges/pull/140)（本周新建）、[#120](https://github.com/VirusPC/edges/pull/120)（2026-11-09 起）。窗起 [`53db33c0`](https://github.com/VirusPC/edges/commit/53db33c09a2483e2ede8a5d2bd8e6ca12e4084e4)，窗末 [`b3304e68`](https://github.com/VirusPC/edges/commit/b3304e6808ad43467e0ec38319cfa0c1a42cd5a3)（Merge #141，11-29 00:37） |
| [VirusPC/edges-workspace-viruspc](https://github.com/VirusPC/edges-workspace-viruspc)（工作区根） | 1（[#27](https://github.com/VirusPC/edges-workspace-viruspc/pull/27)，11-23 18:06，「chore: update submodule pointers」） | 1 | 此后无 PR；子模块指针停在 11-23，而公开脑后续又合了数十个 PR、框架又合了 #137–#141 |
| VirusPC/edges-brain-viruspc-private（私密脑） | 2（#18、#20，11-27 16:58 前后） | 0 | 已读 PR 列表元数据（编号、状态、时间）；公开正文只记编号，不写标题或正文。对话依据：日复盘，2026-11-27 16:57:47（Asia/Shanghai），用户说「18和20合掉。」 |

Issue：两个公开仓窗内无独立 Issue。PR 审阅只抽查了框架 #140，其余未逐个核。看板变化、CI 见「实际怎样」。

## 本该怎样

本周仓库内没有事先写下的显式周目标，不事后画靶。

上期（2026-11-16 周复盘，[#580](https://github.com/VirusPC/edges-brain-viruspc/pull/580)，11-23 17:26 合入）「下次做什么」三条，均为复盘建议，不是用户承诺。对话层在窗内未见用户叫停、改口或给这三条排期：

1. 公开脑 Deploy 写成仓内结论，并二选一落地（改 workflow，或书面写明「故意保留 ECS SSH + ghproxy、接受偶发 5xx」），列出全部 7 个失败 run。
2. 收口看板卡面：拆仓卡离开 `in_progress` 或写明对应关系；`feedback_retro_comments_in_separate_file` 迁入公开脑或书面写明故意只留框架；上期点名六张卡补可检验完成标准，插件化卡对齐 ADR 0046。
3. 写出 `edges-create-edges` skill 正文（是否排期待你定）。

周复盘在 2026-11-23 08:36:26（Asia/Shanghai）把这三条原样交给用户，并问「第三件要不要排期，你来定。」同日 12:13:25 再次摘要（**转写截断**），可见部分仍写「拆仓卡还停在进行中，Deploy 没写结论，那几张卡也还没补完成标准」「Deploy 失败 2 次，都是拉代码时 ghproxy 报 502 或 500」。用户听完摘要后，在该助手会话里没有再发言，也没有回答第 3 条要不要排期。此后 12 个有发言的助手、501 条用户消息里，用户未再点名这三条的原有对象。

## 实际怎样

### 上期行动逐条验收

1. **没做成，且恶化。**
   - 公开脑 [`.github/workflows/deploy.yml`](https://github.com/VirusPC/edges-brain-viruspc/blob/main/.github/workflows/deploy.yml) 窗内 0 commit（`git log 69dcf6ac..99ba6a5e -- .github/workflows/deploy.yml` 为空）；上期 `COMMENTS.md` 不存在（`retrospectives/weekly/` 下仅 2026-10-05、2026-10-12 两期有）。
   - Deploy 本周 61 次：成功 41、失败 18、取消 2，累计失败 7 → 25（见「CI 与 Deploy」）。
   - 对话层：用户只在 11-23 听过「失败 2 次、累计 7 例」，没有表态，也没有要求改 `deploy.yml` 或写「故意保留」。仓库所记「11-27 16:00 至 11-29 19:20 连败约 51 小时」没有进入对话——11-27 16:00:39（Asia/Shanghai）用户对记录员说「合并过去吧」，指的是把两篇迁进 `posts/` 的 [#615](https://github.com/VirusPC/edges-brain-viruspc/pull/615)；助手只回报「合进 main 了」，没有提到随后触发的 Deploy 失败。11-27 16:00 之后的转写里，已无「Deploy」「deploy.yml」「ghproxy」「连败」命中。不能把「用户没再提」写成用户已知情，或已经接受继续连败。

2. **没做成。**
   - 拆仓卡 [`in_progress/2026-10-20--把个人大脑从-VirusPCedges-系统仓拆出去`](https://github.com/VirusPC/edges/blob/main/.edges/projects/2026-09-09--edges-extensions/tasks/in_progress/2026-10-20--把个人大脑从-VirusPCedges-系统仓拆出去/INDEX.md) 仍在 `in_progress`，窗内 tree 对比无变更。
   - 公开脑 `.edges/memory/feedbacks/` 窗末 9 条，无 `feedback_retro_comments_in_separate_file`。
   - 上期点名的六张卡（框架 3 张评测卡、公开脑 `routines-目录下增加-Project-分组层` 卡、日复盘 Langfuse 旁路卡、框架 `harness-模块插件化` 卡）在窗起/窗末两棵 tree 的差异里都没有出现。窗内未见「ADR 0046」「插件化」的用户原话。
   - 局部旁证不能当成第 2 条已处理：任务记录员，2026-11-23 17:21:38（Asia/Shanghai），用户先说「550先合并」，17:21:53「不要squash，普通merge」；助手指出 [#550](https://github.com/VirusPC/edges-brain-viruspc/pull/550) 会与已在 main 的 in_review 卡冲突后，问题卡结果为「关掉 #550」。这只收口了上期点名的 #550 冲突，并未涉及拆仓卡、`feedback_retro_comments_in_separate_file`，或那六张待补完成标准的卡。同日 17:26:57 用户还说「544关掉，已经做过了」，#544 亦关闭未合入。

3. **没做成。**
   - `edges-create-edges` skill 不存在（框架 `.edges/skills/` 下只有 `managed/preview-tasks-with-box-obsidian`；公开脑无同名路径）。对应卡 [`tasks/backlog/2026-11-15--个人大脑根目录新建-edges存观点与判断并加-edges-create-edges-skill`](https://github.com/VirusPC/edges-brain-viruspc/tree/main/tasks/backlog/2026-11-15--个人大脑根目录新建-edges存观点与判断并加-edges-create-edges-skill) 仍在 `backlog`。
   - 本周框架 [ADR 0054](https://github.com/VirusPC/edges/blob/main/docs/adr/0054-three-entries-and-six-material-types.md)（[#138](https://github.com/VirusPC/edges/pull/138)）写明「框架对外只留 `edges`、`edges-onboarding`、`edges-langfuse-agent-tracing`」。对话可以说明「框架三入口」并不自动否定个人业务 skill，但用户本周没有对这张卡做一次书面裁定，也未见「先不管 / 先不做 / 推迟」，更不能写成「已被并进 edges 取消」。
   - 相关原话指向的是框架随包技能，不是这张卡：Grok Bot，2026-11-26 00:44:58（Asia/Shanghai），用户说「感觉edges只留几个skill就够了。一次性可观测指令 edges-langfuse-agent-tracing，一次性安装指令 edges-onboarding，剩下的都和并进edges，你觉得呢。」同日 13:00:11 用户提交 grill 表（**转写截断**），可见部分：问「是否仅收敛框架随包技能，保留用户及项目业务技能独立？」答案是「A · 仅框架收成三个入口（推荐）`framework-only`」。助手 13:01:13 复述「只收敛框架三个入口……目前仍不改实现。」随后写入 ADR 0054。11-26 16:55:38 用户对实现说「开工」，这是框架 [#140](https://github.com/VirusPC/edges/pull/140) 的方向，仍未点名 `edges-create-edges`。

上期「建议补充内容清单」里两条本周有结果：第 9 条（按指定顺序执行）已随 [#573](https://github.com/VirusPC/edges-brain-viruspc/pull/573) 于 11-23 17:31 合入根 `AGENTS.md`（新增硬约束「用户明确指定步骤先后或阶段依赖时，按该顺序执行。」）；第 4 条（AI 资讯三阶段）由 #575–#578、[#586](https://github.com/VirusPC/edges-brain-viruspc/pull/586) 落地。`site-and-content` 双位置仍在（见下）。上期「复盘的复盘」routine 未见落仓：`.edges/routines/` 窗末共 6 个，无该项。

### 本周沉淀：Memory / Skill / Task / Routine / Note / Project

**Memory**

已落仓（公开脑，时间均为合入时间）：

- [#575](https://github.com/VirusPC/edges-brain-viruspc/pull/575)（11-23 00:04）`.edges/memory/feedbacks/feedback_ai_news_three_stages/INDEX.md`：「产物是 raw、cleaned、summary；规则版本是 Skill 的 semver；数据仓库只写 URL，站点不是 Skill 输入。」对话依据：Grok Bot，2026-11-23 00:02–00:53（Asia/Shanghai），用户先要求把流程图与数据存储写进 skill，一度说「先不迁移」「先改skill」，随后改口「合并。迁移。skill保持清爽不要做过多兼容，要兼容就改数据本身格式。」并定下「整体目标是，从整个数据处理skill，到数仓数据，到网站渲染，全部使用最新版。网站部署和渲染成功。」
- [#586](https://github.com/VirusPC/edges-brain-viruspc/pull/586)（11-23 17:37）`feedback_data_processing_skill_leads_scripts`：「数据处理类流程以 skill 为主体串联步骤、调用脚本……脚本只是被 skill 调用的工具」；并改了 `project_workspace_is_deposit_entry`，加入「长期约定、偏好和事实按同一入口落仓……助手自身记忆可以留一条指向仓库条目的索引，正文以仓库为准」；根 `AGENTS.md` 同步加硬约束「助手和 bot 要记住的长期约定、偏好、事实，必须优先写进 Edges 仓库」。对话依据：Grok Bot，2026-11-23 12:35:10（Asia/Shanghai），「记住，以skll为主体串流程和调用脚本。」12:35:17「edges记住了么」。
- 2026-11-23 日复盘（[#579](https://github.com/VirusPC/edges-brain-viruspc/pull/579)，11-23 17:26）`feedback_ai_news_migration_updates_skill_data_and_site`：「一次迁移同时把 skill、数仓数据和网站渲染切到这一版，三处都是最新版，这次迁移才算完成。」依据同上 00:53:51 的目标句；当时对话里的「网站部署」被落实为 Pages 站点，而不是公开脑 `deploy.yml`。
- 2026-11-24 日复盘（[#598](https://github.com/VirusPC/edges-brain-viruspc/pull/598)，11-27 16:49 合入）一条周复盘内容排除类 feedback，并同步改了 `weekly-retrospective/SKILL.md`。（路径与关键词按公开周复盘不写某类敏感内容的规则，不在公开正文列出。）
- 2026-11-27 日复盘（[#614](https://github.com/VirusPC/edges-brain-viruspc/pull/614)，11-27 16:51）`feedback_grill_revisions_stack_on_one_pr`：「一轮多回合的设计讨论（grill），文档修订都叠在同一个分支和 PR 上，讨论全部结束后一次性合并。」
- 2026-11-28 日复盘（[#631](https://github.com/VirusPC/edges-brain-viruspc/pull/631)，11-29 18:51）`feedback_local_repo_no_second_clone`：「任何情况下都不要再克隆第二份，包括云端 Agent 额度用完或不可用……隔离由 worktree 完成，不由新 clone 完成。」对话依据：日复盘，2026-11-27 16:42:15（Asia/Shanghai），「不用clone吧，你本地不是本来就有这个仓库么」；16:42:35「你怎么不记得了」；16:49:16「这个问题很严重。」助手当场改用已有仓库开 worktree；11-28 问题卡「今天的复盘 PR 怎么开？」结果为「用本机已有仓库开 worktree」。
- `weekly-ai-blogs-digest` 子作用域 3 条项目记忆：[#589](https://github.com/VirusPC/edges-brain-viruspc/pull/589) `project_when_changing_this_skill`、[#590](https://github.com/VirusPC/edges-brain-viruspc/pull/590) `project_weekly_overview_wait_for_two_tracks`、[#593](https://github.com/VirusPC/edges-brain-viruspc/pull/593) `project_version_patch_only`（「永远只升 patch（+0.0.1）」）；站点 `project_note_card_design` 被改（#564、#575）。对话依据：Grok Bot，2026-11-23 14:34:04（Asia/Shanghai），「记录这个skill的edges里。」对象是「每次改周报 skill 要考虑哪些点」。同日 17:08:17「edges里记住，永远不要升 major和minor版本，目前只允许升 patch版本。」17:08:32「针对这个skill。」
- `AGENTS.md` 硬约束：#573、#586（见上）；#589 更新根 `AGENTS.md` 对该 skill 的入口描述。另有一组尚未写成已完成实现的材料约束讨论：Grok Bot，2026-11-26 00:46:30（Asia/Shanghai），「另外，agents.md硬约束里，那只提到了Memory，实际上应该提到所有类型的材料。」13:04:37「所有材料的检索和沉淀时机，一定要在AgentsMD里面就写清楚，不要只依赖 edges skill 的 description。」这些已进入框架 ADR 0054–0059 的文档路线，实现尚未做成。

只开卡没做成：框架 [#135](https://github.com/VirusPC/edges/pull/135)「接入时提示客户端优先把记忆写入项目记忆」、[#137](https://github.com/VirusPC/edges/pull/137)「让助手在做事前稳定读到大脑入口并先查记忆」两张卡在 `backlog`（公开脑根 `AGENTS.md` 已先在 #586 写入同向规则，框架 onboarding 尚未改）。对话依据：Grok Bot，2026-11-23 12:36:47（Asia/Shanghai），「记录个task吧，可能edges框架的onboarding里也要改，接入的时候提示客户端agent，优先存项目记忆。」18:34:51「这里有个关键是，应该让AI自己的记忆去记住这个入口。」18:35:40「两个一块记录一个任务吧。」

用户明确说「不用写入edges」的约定，不列为仓内缺口：Grok Bot，2026-11-27 17:19:49–17:19:56（Asia/Shanghai），「不用写入edges。」「你们bot记住就行。」后来只写进了助手侧个人档案。

**Skill**

已落仓：

- [#626](https://github.com/VirusPC/edges-brain-viruspc/pull/626)（11-27 19:25）`.edges/skills/managed/box-disk-cleanup/SKILL.md`（「grok-bot 工作盘清理」）与 `publish-article-as-post/SKILL.md`（「把笔记或知识条目做成对外成稿」）。对话依据：记录员，2026-11-27 19:12:09（Asia/Shanghai），「我觉得你需要整理经验，沉淀skill和routine。」19:17:22「你放到Edges个人大脑了吗？」19:22:48「合并吧。」
- `skills/managed/weekly-ai-blogs-digest`：本周 24 个 PR 改它；[#596](https://github.com/VirusPC/edges-brain-viruspc/pull/596) 重构为「周报技能改为子步骤说明驱动脚本」（`references/` 拆成 prepare / clean / summarize / publish 子步骤）；新增 `docs/adr/0001`–`0009`；[#625](https://github.com/VirusPC/edges-brain-viruspc/pull/625) 到 0.0.12，「站点只从结构化字段渲染」；[#594](https://github.com/VirusPC/edges-brain-viruspc/pull/594)「将已发布的 0.1.0 改回 0.0.6」。对话依据见上 11-23 00:02–00:53 与 12:35 的 skill 编排要求；Grok Bot，2026-11-23 00:09:54（Asia/Shanghai），「应该尽量沉淀脚本。」
- [#595](https://github.com/VirusPC/edges-brain-viruspc/pull/595)（11-23 18:03）用 edges 0.6.1 刷新仓内随包 skill 副本：`edges-conversation-to-notes` → `edges-create-notes`、`edges-conversation-to-tasks` → `edges-create-tasks`，新增 `edges-onboarding/.edges/memory/feedbacks/` 三条。
- 框架 [#136](https://github.com/VirusPC/edges/pull/136)（11-23 16:24）删除 `grill-me` skill。

只开卡 / 开 PR 没做成：框架 #140「按 ADR 0054–0059 实现初始化与三个公开技能」仍 open，正文写明「尚未发 npm 版本，也不要合并」；公开脑卡 `2026-11-26--收敛-Edges-skill-入口并修订材料硬约束` 仍在 `backlog`，写着「目前未改实现」。11-27 16:02 助手仍在等用户说「合并 #140」，不要把这张 PR 写成已做成。`edges-create-edges` 仍只有卡、没有 skill 正文（见上期行动第 3 条）。

**Task**

- 公开脑新增 13 张卡，全在 `backlog`：根板 9 张（`2026-11-22--整理-notes-根下不带日期前缀的语雀主题草稿`、`11-23--文章拉取在-feed-截断时启用退路`、`11-23--正式重跑五期并补回被裁精选文章`、`11-24--AI-资讯一键订阅能力`、`11-24--AI-资讯内嵌阅读容器与-AI-侧边栏`、`11-26--收敛-Edges-skill-入口并修订材料硬约束`、`11-26--清理-herdr-会话失效分屏以消除耳机提示音`、`11-27--把时序数据分析和实时阴影渲染笔记起草成-post-稿`、`11-29--日复盘开出-PR-后紧跟一份-review-HTML-审阅页`）；`projects/2026-09-13--site-and-content/tasks/backlog/` 下 4 张（`11-24--自研扩展为…分屏阅读与会话沉淀`（[#619](https://github.com/VirusPC/edges-brain-viruspc/pull/619)）、`11-25--AI-资讯订阅的个性化关键词筛选`、`11-27--AI-资讯补充播客数据与多-Tab-卡片`（[#630](https://github.com/VirusPC/edges-brain-viruspc/pull/630)）、`11-28--纠正-weekly-ai-blogs-digest-未进-OPML-的列表页源不应算进扫描`）。另改了 1 张旧卡（`2026-11-12--AI-资讯周报补充推文和播客并单独成章`）。专门的开卡 PR：#619、#630、[#634](https://github.com/VirusPC/edges-brain-viruspc/pull/634)，其余随日复盘或功能 PR 带入。
- 框架新增 3 张：#135、#137、[#141](https://github.com/VirusPC/edges/pull/141)（`high`，「Compose 不把个人记忆绑进项目」，11-29 00:37 合入）。
- **看板只增不出：** 公开脑各状态 `backlog 54→67、done 16→16`，`in_progress 1`、`in_review 3`、`todo 4`、`cancelled 2` 不变；框架 `done 56→56`。窗内无卡移入 `done`（差异里没有 rename，也没有路径含 `/done/` 的变更）。
- 完成标准：13 张公开脑新卡里 4 张通篇没有「完成标准」字样（`11-26--收敛…`、`11-26--清理-herdr…`、`11-27--…post-稿`、`11-29--日复盘…review-HTML`）；框架 #137、#141 写着「完成标准待 grill-with-docs 补」，#135 有三条勾选项。对话印证助手在落卡时主动把标准留到以后：Grok Bot，2026-11-27 16:22:23（Asia/Shanghai），「等你哪天想细聊了，我们再一起把完成标准定下来」；11-28 12:04:45 起草 Compose 卡时写「完成标准先留到后续设计再补」（**转写截断**）；日复盘 11-29 18:56:25「完成标准留着以后再细化」。用户合并了这些卡，没有补标准。
- 卡与现实脱节两例：`11-27--把时序数据分析和实时阴影渲染笔记起草成-post-稿` 写「放在 `posts/` 之外，由本人审阅后自己贴入」，但 11-27 16:00 起 #615 已把这两篇直接迁进 `posts/`，卡仍在 `backlog`。对话里用户要的是「改成post」并当场破例写入，没有「先在 posts 之外起草、自己再贴入」的原话。另外，根板仍有一张 `11-24--AI-资讯内嵌阅读容器与-AI-侧边栏`，而用户最终记下的是 #619 的「自研扩展分屏阅读」（见「展望」第 4 条）；窗内转写未见用户在改口之后仍要求做站点内嵌。
- 对话里明确要求开出的任务还包括：Grok Bot，2026-11-24 11:19:46 与 11-27 16:03:57，记录分屏阅读扩展（#619）；11-27 23:35:33，记录播客数据与多 Tab 卡片（#630）；11-28 12:02:37，记录 Compose 高优任务（#141）；日复盘，11-29 18:51:47，「然后记录一个task，复盘后应该紧跟一个review html页面。」（#634）

**Routine**

- [#598](https://github.com/VirusPC/edges-brain-viruspc/pull/598) 带入 `.edges/routines/grokbot-box-disk-check/`（`cron: 0 10 * * *`，每天约 10:00，剩余低于 30% 时提醒、不自动删）。对话依据：Grok Bot，2026-11-23 16:28:47（Asia/Shanghai），「加个routine，每天检查grok bot computer磁盘剩余量是否<30%，如果小于则提醒。」
- [#626](https://github.com/VirusPC/edges-brain-viruspc/pull/626) 带入 `grokbot-box-disk-residue-check/`（`cron: 0 9 * * 1`，周一约 09:00，用量 ≥80% 或残留大于约 5G 才提醒）。依据见上 11-27 19:12 起「沉淀skill和routine」。
- `weekly-ai-blogs-digest` routine 入口被改 5 次（#575 #577 #578 #584 #612）；[#612](https://github.com/VirusPC/edges-brain-viruspc/pull/612)（11-25）把发布收尾改为自动合并、部署并核验，依据 skill 内 [ADR 0006](https://github.com/VirusPC/edges-brain-viruspc/blob/main/skills/managed/weekly-ai-blogs-digest/docs/adr/0006-ai-news-routine-ends-on-successful-deploy.md)：「站点部署成功，且 `latest.json` 已指向新上线的期。」
- `weekly-retrospective/SKILL.md` 在 #598 中加了一句敏感内容排除规则。
- 没有新建「复盘的复盘」routine。11-23 00:55:38、11-24 00:33:38 两次要求加「每 20 / 15 分钟监督完成任务」的例程，属于当时任务的临时候监，未见要求做成长期例程正文。

**Note**

- [#607](https://github.com/VirusPC/edges-brain-viruspc/pull/607)（11-26 22:27）`notes/2026-11-24--jsondumps-与-jsonstringify-的默认差异/INDEX.md`。对话依据：记录员，2026-11-24 17:50:48（Asia/Shanghai），「记录笔记。」
- [#633](https://github.com/VirusPC/edges-brain-viruspc/pull/633)（11-29 18:52）新增 1 条 `edges/` 下的知识条目（正文不在本稿展开）。对话依据：2026-11-29 18:46:42（Asia/Shanghai），「记录到edges。」18:46:52「个人大脑的edges分类。」
- 对外成稿（不属 `notes/`，但是本周内容产出）：`posts/2025-10-08--时序数据可视分析`（及实时阴影渲染）#615、「第一课：大模型基础」[#629](https://github.com/VirusPC/edges-brain-viruspc/pull/629)（11-27 22:51）。这两个 PR 的 commit 都写明「对『AI 不得写入 posts』的一次性破例，未改该规则本身」；根 `AGENTS.md` 的 `posts/` 约束窗末原样保留。对话依据：记录员，2026-11-26 22:27:09（Asia/Shanghai），用户「我有个时序数据分析 和 实时阴影渲染 的note，改成post吧」；助手先声明「`posts/` 只能由你自己维护，AI 不能往里新建、移动或改写文件」；问题卡结果为「这次破例，你直接开 PR 写进 posts/」。11-27 16:00:39「合并过去吧」（#615）。同日 22:40:44 用户又说「把他也放到posts吧，公开大脑的posts」（第一课，#629），22:49:26「合并」。
- 迁入之后的排版修补也是用户要求的：11-27 17:34:00 用户指出渲染问题，17:40:12「修复下」（合入 [#623](https://github.com/VirusPC/edges-brain-viruspc/pull/623)）；18:01:50「还是有问题，怎么没区分多级标题？」18:02:33「文章的目录也很奇怪，混进去了图片」18:09:07「目录支持三级标题」18:09:15「再多就算了」19:22:48「合并吧」（[#624](https://github.com/VirusPC/edges-brain-viruspc/pull/624) 与技能例程 PR 一并合入）。#623、#624 的 commit 未写授权依据，但并不是在用户不知情时改 `posts/`。用户没有说「以后都可以随便改 `posts/`」，也没有改写根 `AGENTS.md` 里的禁写规则。

**Project**

- 没有新建 Project 目录。窗内未见「新建一个 Project」的用户原话；新卡被助手放入已有 Site and Content 项目。
- 双位置未收口：窗末 `.edges/projects/2026-09-10--site-and-content/`（6 张卡）与 `projects/2026-09-13--site-and-content/`（13 张卡）并存，`agent-clients-ux` 同样两处各一份 `INDEX.md`；本周 4 张站点新卡全落在 `projects/…` 一侧。本周用户未讨论双位置，也未见合并两份 INDEX 的指示。
- 框架 ADR 0054–0059（Project 之外的设计底稿）：#138（11-26 13:11，ADR 0054）、[#139](https://github.com/VirusPC/edges/pull/139)（11-26 16:55，ADR 0055–0059）。

### CI 与 Deploy

- **公开脑 Deploy（`deploy.yml`，窗内 61 次）：成功 41、失败 18、取消 2。累计失败 7 → 25。**
  - 失败全部倒在同一步 `Pull personal checkout on ECS`，该步 `git remote set-url origin https://ghproxy.net/https://github.com/VirusPC/edges-brain-viruspc.git`（job 日志）。
  - 11-23 一次：[45145250778](https://github.com/VirusPC/edges-brain-viruspc/actions/runs/45145250778)（#593），日志 `error: RPC failed; HTTP 502 curl 22 The requested URL returned error: 502`。
  - **11-27 16:00 起连败：** 第一败 [45962444089](https://github.com/VirusPC/edges-brain-viruspc/actions/runs/45962444089)（#615），日志 `error: RPC failed; curl 92 HTTP/2 stream 5 was not closed cleanly: INTERNAL_ERROR (err 2)`、`fatal: early EOF`、`fatal: fetch-pack: invalid index-pack output`，该步从 08:01 跑到 08:08（UTC）才失败；此后到 11-27 23:55 的每次 push 都失败（共 15 次，中间 1 次取消），其后 11-28 无合入。
  - 11-29 18:51–18:52 又败 2、取消 1；**11-29 19:20 的 [46256707297](https://github.com/VirusPC/edges-brain-viruspc/actions/runs/46256707297)（#634）才转成功**，连败约 51 小时、中间没有成功 run。
  - 18 个失败 run：`45145250778`、`45962444089`、`45962985738`、`45965137821`、`45966006923`、`45968642135`、`45968881238`、`45972638112`、`45975662785`、`45989539380`、`45989590449`、`45990362324`、`45993456803`、`46014501621`、`46019741066`、`46029215314`、`46254384169`、`46254437631`；取消：`45990343641`、`46254409611`。
  - 影响面：`deploy.yml` 头注释写明它「只 fast-forward 个人 checkout」，对应 ECS 上 `/teaching/`；AI 资讯上线走的是 `Pages site` 工作流（ADR 0006 引的「部署」）。本周没有因 Deploy 变红而阻断 AI 资讯发布。#615 合入时间与连败第一跑重合，这是并置的两件事实；对话里这次合并只被说成「两篇进了 `posts/`」，没有 Deploy 结果，也不从中推断用户态度。
- **Pages site（`pages-site.yml`）：** 窗内 119 次，成功 109、失败 10（PR 触发 7、push 1、手动 2）。失败 run：`45103330711`、`45106773673`、`45107035755`、`45110943415`、`45142317410`、`45219673284`、`45220869875`、`45221676449`、`45224016293`、`45336441749`。这 10 次的日志未逐条读，原因未核；对话里用户也没有过问这 10 次失败。工作流本周改了 4 次（#578、#584、#597、#605；新增 Chrome 安装、`AI_NEWS_DATA_REF: main`、按 ref 分组并行取消）。
- **框架：** Frozen install 14/14 成功；窗内无 Publish / Deploy run；无新 tag（最高仍 `@viruspc/edges@0.6.1`）。

### 未合入与关闭

公开脑关闭未合入 6 个：#544、#550、#567、#572、#574、#620。其中 #550、#544 的关闭有用户原话（见上）；#567 先不要交出去，任务记录员 11-23 17:25:34 用户说「停」，与仓库关闭未合入一致。框架 #120（2026-11-09 起）、#140 仍 open；上期 open 的 #573 已合入；私密脑上期 open 的 #18、#20 已合入。

## 为什么

- **Deploy 本周从偶发失败变成连续不可用，而当事人在后半段并未被这件事打断。** 日志支持的事实是：失败全部倒在经 `ghproxy.net` 拉取个人 checkout 的同一步；11-23 仍是 HTTP 502，11-27 起则是 HTTP/2 中途断流与 `early EOF`；`deploy.yml` 窗内没有改动。可能因为每次 push 仍走这条拉取路径，失败形态已经不再只是上期记录的「偶发 5xx」。这一条直接决定「下次做什么」第 1 条该选改 workflow 还是写「故意保留」：现在若继续「故意保留」，等于连这约 51 小时连败一并接受。但用户只在 11-23 听过「失败 2 次、累计 7 例」，后半段连败没有进入对话，不能写成用户已知情或已接受。另外，用户 11-23 00:53:51 说的「网站部署和渲染成功」在对话里指向 Pages 站点 / `latest.json`，不要把 ECS Deploy 变红误读成 AI 资讯发布失败。
- **上期收口类建议连续两期未动，且本周新增卡面也在同一模式里。** 可能因为这些事需要你先做取舍（例如 `feedback_retro_comments_in_separate_file` 迁不迁、拆仓卡算不算完、`edges-create-edges` 还要不要单独成 skill），而本周精力在 AI 资讯改版（24 个 PR 改该 skill，三阶段契约从 memory、skill、迁移到长期记忆入口闭环落仓）与框架 ADR 0054–0059；窗内看板 `backlog` +13、`done` +0。新卡继续把完成标准留到「以后再 grill」，用户合并了卡，但没有补标准。
- **`posts/` 的一次性破例，在对话里已经扩大到第二次迁入和迁入后的排版修补，但规则正文没有改。** #615、#629 的 commit 明说是「一次性破例，未改该规则本身」；#623、#624 继续改 `posts/` 内文件，commit 未写授权依据。对话表明这不是助手擅自改：用户两次授权写入 `posts/`（「这次破例，你直接开 PR 写进 posts/」「把他也放到posts吧」），并要求修复迁入后的渲染、标题和目录，随后点头合并。可能因为授权范围（只许当次迁移，还是含迁移后的修补、再迁一篇是否要重新开口）从未写成规则，下一个助手无法判断能不能继续动 `posts/`。
- **该保持的：**
  - 公开脑 61/61 经 PR 合入、0 直推 main（`git log --first-parent` 逐条核过）。合并复盘类 PR 时，用户多次要求「不要squash，普通merge」（任务记录员 11-23 17:21:53；日复盘 11-27 16:28:20「merge最近的复盘pr，不要squash」）。
  - 上期「按指定顺序执行」硬约束 #573 在下一个工作日合入；AI 资讯三阶段契约从 memory（#575）、skill（#576–#578）、迁移 memory（#579）到长期记忆入口（#586）闭环落仓，并且是按用户指定的「先改 skill，再迁移」顺序推进。
  - 框架在动实现前先落 ADR（#138、#139），#140 明确标注「不要合并」，没有越过设计直接发版。
  - 本周一次最明确的纠正已经落仓：不要因云端额度用完再 clone 第二份仓库，隔离用 worktree（#631，原话见「Memory」）。

## 下次做什么

（至多 3 条；均为复盘建议，不是用户已批承诺。）

1. **Deploy 连败写成仓内结论，并二选一落地。**
   - **来源：** 上期第 1 条（第四次结转）+ 本周 18 个失败 run、11-27 16:00–11-29 19:20 连败（见「CI 与 Deploy」）。对话层补充：这轮连败没有转述给用户，本条仍是建议，不是对「用户已接受继续连败」的执行。
   - **完成标准：** 有 PR 改 `.github/workflows/deploy.yml`（例如换掉整仓经代理拉取的方式，或给该步加超时与重试）并有一次连续成功的证据；**或**在公开脑写入短说明 / 本期 `COMMENTS.md`，写明「故意保留 ECS SSH + ghproxy」并列出本稿 18 个失败 run id 与累计 25 例。
2. **看板卡面收口一次（只做最小集）。**
   - **来源：** 上期第 2 条 + 本周新增 4 张无完成标准卡（公开脑）、框架 #137/#141「待 grill 补」、`11-27--…post-稿` 卡与 #615/#629 脱节，以及根板 `11-24--AI-资讯内嵌阅读容器与-AI-侧边栏` 与用户最终记下的 #619 方向可能不一致。
   - **完成标准：** 拆仓卡离开 `in_progress` 或卡内写明与公开脑 `done` 的对应关系；`feedback_retro_comments_in_separate_file` 迁入公开脑 `.edges/memory/feedbacks/` 或书面写明故意只留框架；`11-27--…post-稿` 卡改 `cancelled` 或写明仍有效；`11-24--AI-资讯内嵌阅读容器与-AI-侧边栏` 与 #619 对齐或关闭其中过时的一张；其余卡面如决定继续占位，在本期 `COMMENTS.md` 写明，下期不再重复验收。
3. **决定 `edges-create-edges` 卡的去留（是否排期待你定）。**
   - **来源：** 上期第 3 条 + 本周 ADR 0054 把框架随包技能收成三个入口（#138）。grill 同时写明用户及项目业务技能保持独立；这张个人脑卡没有被点名取消，也没有被并进 `edges`。
   - **完成标准：** 卡内写明三选一——并入 `edges` 的 `references/`、按原计划单独成 skill 并落 `SKILL.md`、或取消；并注明与 ADR 0054 的关系。

## 展望

以下为本周会话和仓库里已冒出、尚未收成可执行路线的方向。不重复上期未完成项，不把已开卡或正在推进的改版写成已做成，也不把 AI 资讯三阶段流水线再列为新展望（它是本周正在推进并已部分落仓的工作，见「实际怎样·Memory / Skill」）。上期展望里「日复盘沉淀为 dream 机制」「主框架与 personal harness 拆分」「用记忆作用域讲清 edges」「notes 收成可嵌套 projects」在本周对话里均未见用户新原话，这里不抄成新方向。

1. **框架技能入口收敛与初始化实现。**
   - **依据：** 用户 11-26 00:44:58 提出框架只留几个 skill，随后 grill 表（**转写截断**）选择「仅框架收成三个入口」；ADR 0054「框架对外只留 `edges`、`edges-onboarding`、`edges-langfuse-agent-tracing`」、ADR 0055「旧技能名硬切断」。同日 16:55:38「开工」，21:26:27「MCP 目录先标记deprecated吧，已经过时了。」框架 #140 仍 open，正文提到的 ADR 0060 尚未合入；公开脑卡 `2026-11-26--收敛-Edges-skill-入口并修订材料硬约束` 写着「实现尚未改」。
   - **与「下次做什么」的区别：** 这是框架实现路线（#140 审阅、npm 发版、存量迁移），不是看板卡面收口或 Deploy，也不等于已经裁定 `edges-create-edges` 的去留。不要把 #140 写成已做成。
2. **Compose 不把个人记忆绑进项目。**
   - **依据：** Grok Bot，2026-11-28 12:00:54（Asia/Shanghai），「compose很多时候都是个人行为，不应该直接git modules进项目，应该想个办法。……关键点在于，项目不应该绑定个人记忆。」12:02:37「我觉得你先记录一个Task吧。涉及整和模块设计。高优。」后落为框架 #141。卡尾「完成标准待 grill-with-docs 补」，`high`。
   - **与「下次做什么」的区别：** 涉及整合模块重设计，本周只有卡，没有设计。第 2 条只收口卡面，并不展开这项设计。
3. **日复盘后紧跟一页 review HTML。**
   - **依据：** 日复盘，2026-11-29 18:51:47（Asia/Shanghai），「然后记录一个task，复盘后应该紧跟一个review html页面。」后落为 #634。助手 18:56:25 说明「完成标准留着以后再细化」；用户 19:19:41 说「合并」，卡进入 main。卡面非目标写明「页面具体展示什么、如何接到例程步骤，留到后续 grill」。
   - **与「下次做什么」的区别：** 改的是 `daily-conversation-deposit` 例程交付形态，尚未 grill；不是看板最小集收口本身。
4. **AI 资讯站点从「读」走向「订阅、自研扩展分屏阅读、播客多 Tab」。**
   - **依据：**
     - 订阅：Grok Bot，2026-11-24 21:13:00（Asia/Shanghai），「补充个一键订阅能力。核心是让复制粘贴一句提示词，让用户贴给自己的agent，设置routine，在合适的时间去查询最新 ai 资讯，返回文字总结和详情链接。功能和ui分开设计。」11-25 用户提交功能与界面两轮 grill 表（均 **转写截断**）。助手把个性化筛选另开待办，并写 ADR。
     - 自研扩展分屏阅读：11-24 11:13:44 用户先想「加个内置浏览器」，11:15:27 改口「也不是内置浏览器，就是开一个内嵌外源html容器」。助手说明多数原文站点会拒绝 iframe。用户 11:16:06 问「除了iframe还有更好的方案么」，11:18:09「自研浏览器扩展细说」，11:19:46「听起来可以。先记录一个task，后面再grill细聊」。11-27 16:03:57 又说「记录呀」，卡以「自研扩展为 AI 资讯站点做分屏阅读与会话沉淀」落入 #619。不要再写成站点内嵌原文容器。根板另有一张 `11-24--AI-资讯内嵌阅读容器与-AI-侧边栏`，与用户最终记下的方向可能不一致，不把两张卡当成同一条已确认产品方向。
     - 播客多 Tab：Grok Bot，2026-11-27 23:35:33（Asia/Shanghai），「记录一个任务，我接下来要为AI资讯补充播客类型的数据和卡片。播客的话，主要先从portwise去取内容。」「包括总览、要点、章节大纲、高光片段、问答、关键词、思维导图。不需要完整的转写，中文。」23:35:49「从UI的角度讲，我希望这个卡片是一个多Tab的卡片。」后落为 #630。
   - **与「下次做什么」的区别：** 这是产品方向，相关卡都未开工，也未排先后；不是 Deploy 或看板最小集收口。
5. **`posts/` 写入授权的规则化。**
   - **依据：** 用户两次授权写入 `posts/`，并要求修复迁入后的排版（原话见「Note」）；#615、#629 的 commit 仍写「一次性破例，未改该规则本身」，根 `AGENTS.md` 约束未变。
   - **与「下次做什么」的区别：** 需要你把口头破例写成规矩，目前不属于任何已有卡，也不属于第 2 条里那张已经脱节的 `post-稿` 卡面收口。不要把已经发生的迁入写成「规则已改」。

## 建议补充内容清单

以下将仓库层 6 条与对话层 8 条候选合并去重，共列出 **8 条**。已有完整模块正文的不重复列入（如 #573 顺序硬约束，#575–#578 / #586 三阶段与「skill 为主体串脚本」，#589 / #590 / #593 周报 skill 项目记忆，「优先写进 Edges 仓库」硬约束，#598 周复盘内容排除规则与磁盘检查例程，#614 grill 修订叠在同一 PR，#626 清理 skill 与成稿 skill，#631「不要再克隆第二份、隔离用 worktree」）。只有卡、没有模块正文的仍算缺口。用户明确说「不用写入edges」的约定不列。状态均为待你确认。

### 1. Memory / Skill / AGENTS.md：`posts/` 写入的授权边界

- **类型：** Memory / Skill / `AGENTS.md`
- **正文要点：** 写清：一次性破例是否只覆盖当次迁移；同一篇迁入之后的渲染 / 标题 / 目录修补要不要再授权；再迁一篇是否要重新开口。
- **落点：** 公开脑 `.edges/skills/managed/publish-article-as-post/SKILL.md` 的授权段，或根 `AGENTS.md` 的 `posts/` 约束旁一句。
- **依据：** 用户两次授权写入 `posts/`（记录员，2026-11-26 问题卡「这次破例，你直接开 PR 写进 posts/」；11-27 22:40:44「把他也放到posts吧，公开大脑的posts」），并要求修复迁入后的排版（17:40:12「修复下」，以及随后对多级标题和目录的纠正，#623、#624 点头合并）。规则正文本身未改；#623、#624 的 commit 未写授权依据。
- **为什么值得补：** 口头授权已经从「一篇迁移」扩大到「再迁一篇 + 迁入后改 `posts/` 内文件」，但仓里仍写「一次性破例、未改规则」。
- **不补的代价：** 下一个助手要么把后续修补当成越权，要么把一次破例理解成规则作废。
- **状态：** 待你确认。

### 2. Note：Deploy 与 Pages site 是两条不同的「部署」

- **类型：** Note
- **正文要点：** 一句说明——用户说的「网站部署和渲染成功」看的是 Pages site / `latest.json`；公开脑 `deploy.yml` 只 fast-forward 个人 checkout（对应 ECS 上 `/teaching/`），两者不要混读。
- **落点：** skill ADR 0006 末尾或 `deploy.yml` 头注释。
- **依据：** 用户 11-23 00:53:51 的目标句；助手当场把「网站部署」落实为 Pages。11-27 起 ECS Deploy 连败未进入对话，用户也未把任何发布失败归到 Deploy。`deploy.yml` 头注释写「This workflow only fast-forwards the personal checkout」，ADR 0006 引的是「站点部署」。
- **为什么值得补：** 本周 Deploy 连败约 51 小时，容易被误当成 AI 资讯发布失败。
- **不补的代价：** 下次变红时重新排查一遍。
- **状态：** 待你确认。

### 3. Note / `COMMENTS.md` 或 workflow：Deploy 连败的仓内结论

- **类型：** Note / `COMMENTS.md` 或 workflow PR
- **正文要点：** 汇总本周 18 个失败 run id 与日志（11-23 为 502，11-27 起为 HTTP/2 中途断流与 `early EOF`），累计 25 例，并在「修改 `.github/workflows/deploy.yml`」与「书面写明故意保留 ECS SSH + ghproxy」之间二选一落地。
- **落点：** 公开脑 `.github/workflows/deploy.yml` PR，或短说明 / 本期 `COMMENTS.md`。
- **依据：** `deploy.yml` 窗内 0 commit；失败全部倒在经 `ghproxy.net` 拉取的同一步。用户只在 11-23 听过「失败 2 次、累计 7 例」，后半段连败未进入对话，未见用户要求改 workflow 或「故意保留」。
- **为什么值得补：** 失败已从偶发变成连续不可用，且已连续多期结转；当事人本周后半段并未被这件事打断，容易一直悬空。
- **不补的代价：** 下次 Deploy 变红仍要从零查日志，或在不知情中继续连败。
- **状态：** 待你确认（已列为「下次做什么」第 1 条）。

### 4. Task：补完成标准（公开脑本周新卡 + 框架 #137、#141）

- **类型：** Task
- **正文要点：** 为通篇没有「完成标准」字样的 4 张公开脑新卡（`11-26--收敛…`、`11-26--清理-herdr…`、`11-27--…post-稿`、`11-29--日复盘…review-HTML`），以及把标准留到后续 grill 的 #619、#634、框架 #137 / #141 补上可检验的完成标准。
- **落点：** 各卡 `INDEX.md`。
- **依据：** 仓库全量核对这些卡的完成标准段；对话里用户没有提「完成标准」四字，助手在落卡时主动把标准留到以后（原话见「实际怎样·Task」），用户合并了卡，没有补标准。框架 #137、#141 卡内已标「待 grill-with-docs 补」。
- **为什么值得补：** 与上期同类缺口重复，`high` 卡（#141）没有验收线。
- **不补的代价：** 看板继续只增不出。
- **状态：** 其中框架 #137/#141 已在卡内标「待 grill-with-docs 补」，其余待你确认。部分收口可并进「下次做什么」第 2 条。

### 5. Task：把已与现实脱节的卡改状态

- **类型：** Task
- **正文要点：** 将 `11-27--把时序数据分析和实时阴影渲染笔记起草成-post-稿` 改为 `cancelled` 或写明仍有效；将根板 `11-24--AI-资讯内嵌阅读容器与-AI-侧边栏` 与 #619「自研扩展分屏阅读」对齐，或关闭其中过时的一张。
- **落点：** 公开脑 `.edges/tasks/backlog/2026-11-27--把时序数据分析和实时阴影渲染笔记起草成-post-稿/INDEX.md`，以及根板对应的内嵌阅读卡 `INDEX.md`。
- **依据：** 前者卡面写「放在 `posts/` 之外」，但 #615 已把两篇直接迁进 `posts/`，对话里用户要的也是当场改成 post。后者仍停在「内嵌阅读容器」，而用户最终记下的是自研扩展分屏阅读（#619）；改口之后未见仍要求做站点 iframe 内嵌的原话。
- **为什么值得补：** 两张卡的前提都已被后续决定推翻，继续留在 `backlog` 会误导下次开做的人。
- **不补的代价：** 看板留两张过时卡，也可能把已经放弃的内嵌方案重新做起来。
- **状态：** 待你确认（可并进「下次做什么」第 2 条）。

### 6. Project / AGENTS.md：`site-and-content`、`agent-clients-ux` 双位置收口

- **类型：** Project / `AGENTS.md`
- **正文要点：** 明确 Project 放根 `projects/` 还是 `.edges/projects/`，并合并两份。
- **落点：** 公开脑根 `AGENTS.md` 或一条项目记忆，随后迁移。
- **依据：** 上期已列，本周无动作。窗末两边 INDEX 仍并存；本周 4 张站点新卡全落在 `projects/2026-09-13--site-and-content/…`（助手建议路径，例如 Grok Bot 11-24 11:25:16、11-27 23:52:48），用户未裁定双位置。
- **为什么值得补：** 同一主题的任务分散在两个位置，开卡容易继续落错。
- **不补的代价：** 看板检索与计数漏卡。
- **状态：** 待你确认（上期已列，本周对话无新裁定）。

### 7. Skill：`edges-create-edges` 正文

- **类型：** Skill
- **正文要点：** 写出把观点写成「一句话 + 解释 + 参考资料」的 skill 正文，并初始化 `edges/.edges`。
- **落点：** 仍按上期卡面，个人公开脑对应 skill 路径（不另开卡）。
- **依据：** 仓内 skill 与卡仍在 `backlog`、正文不存在。对话层本周无排期、无「先不做」，也无点名改形态；ADR 0054 只收敛框架随包技能，并不自动取消这张个人业务 skill。
- **为什么值得补：** 卡面格式已定却长期只有卡；ADR 0054 之后若长期不裁定，后续 agent 可能误把它当成「应并入框架三入口」或「应取消」。
- **不补的代价：** 向 `edges/` 写条目缺少统一 skill 规范，去留也会继续悬空。
- **状态：** 待你确认（已列为「下次做什么」第 3 条，是否排期、是否仍单独成 skill，仍待你定）。

### 8. Routine：「复盘的复盘」例程正文

- **类型：** Routine
- **正文要点：** 周复盘产出后，检查「上期行动」是否被执行、哪类建议连续不动。
- **落点：** 公开脑 `.edges/routines/`（上期已有相关卡，未见例程正文）。
- **依据：** 检索「复盘的复盘」在本周用户消息与窗内消息中均为 0；`.edges/routines/` 窗末共 6 个，无该项。
- **为什么值得补：** 上期三条再次全部没做成，且 Deploy 恶化也没有被再讨论。
- **不补的代价：** 收口类建议继续逐期结转，失败加剧时当事人也不一定会被打断。
- **状态：** 待你确认（上期已列，未见落仓）。
