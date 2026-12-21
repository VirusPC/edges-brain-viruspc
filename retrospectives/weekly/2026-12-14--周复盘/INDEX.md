# 2026-12-14 周复盘

## 范围

时间窗：2026-12-14 00:00:00 至 2026-12-20 23:59:59（Asia/Shanghai；UTC 对照 `2026-12-13T16:00:00Z`～`2026-12-20T15:59:59Z`）。文中时间均已换算为 Asia/Shanghai。

**本次未读到 trace，依据仅来自会话与仓库。** 日复盘文件只作为仓库里的旁证引用，不替代用户原话。

**对话扫描覆盖：**

- 78 个助手全部覆盖：19 个在窗内有发言，59 个为空，0 个未翻完（没有分页没读完的助手）。
- 窗内共 1630 条消息，其中 561 条用户消息；479 条消息在转写里被截断，其中用户消息 4 条。被截断的原话下文标「转写截断」，不补全。
- 本周新建 2 个助手：Impeccable 实测 · 个人博客、英语老师。前者窗内 15 条消息、0 条用户发言，对话双方是主助手与该测试助手。
- 有窗内发言的助手里，消息量最大的是主助手 Grok Bot（1081 条，其中 399 条用户消息）和「通用」（239 条，其中 84 条用户消息）。
- 窗内另有若干敏感对话已按规则排除，不写入公开正文。

读过的规则与入口：

- 定义版本：公开脑 `main` commit [`d0a91a47`](https://github.com/VirusPC/edges-brain-viruspc/commit/d0a91a4782b44d32e1a903bcc1ce3ae0d01abf0a) 上的 [weekly-retrospective/SKILL.md](https://github.com/VirusPC/edges-brain-viruspc/blob/d0a91a4782b44d32e1a903bcc1ce3ae0d01abf0a/.edges/routines/weekly-retrospective/SKILL.md)，以及 [retrospectives/weekly/README.md](https://github.com/VirusPC/edges-brain-viruspc/blob/d0a91a4782b44d32e1a903bcc1ce3ae0d01abf0a/retrospectives/weekly/README.md)（正文结构以此为准）。
- 入口：工作区根 [AGENTS.md](https://github.com/VirusPC/edges-workspace-viruspc/blob/main/AGENTS.md)、[.edges/compose/README.md](https://github.com/VirusPC/edges-workspace-viruspc/blob/main/.edges/compose/README.md)、[.gitmodules](https://github.com/VirusPC/edges-workspace-viruspc/blob/main/.gitmodules)（挂公开脑、私密脑、框架仓三个子模块），以及公开脑根 [AGENTS.md](https://github.com/VirusPC/edges-brain-viruspc/blob/d0a91a4782b44d32e1a903bcc1ce3ae0d01abf0a/AGENTS.md)。
- 参照写法：上一篇已落仓周复盘 [2026-11-23 周复盘 INDEX.md](https://github.com/VirusPC/edges-brain-viruspc/blob/main/retrospectives/weekly/2026-11-23--%E5%91%A8%E5%A4%8D%E7%9B%98/INDEX.md)（[#636](https://github.com/VirusPC/edges-brain-viruspc/pull/636)，11-30 21:42 合入）。

**中间两周的周复盘：仓库内尚未落仓，但不是从未写过。**

- 公开脑 `main` 当前的 `retrospectives/weekly/` 只有 2026-10-05 至 2026-11-23 八篇，加 README。公开脑全部 PR 里，标题含「周复盘」的最后一个是 #636；按「周复盘」和 `retrospectives/weekly` 检索，没有 2026-11-30 周（11-30～12-06）与 2026-12-07 周（12-07～12-13）的 PR（含 open、已关闭未合入）；509 个分支里也没有这两周的周复盘分支；私密脑的目录树里没有周复盘路径。
- **2026-11-30 期：** 定稿已于 12-07 发给用户，但开 PR 写入公开脑需要用户批准，那张批准卡过期了，所以没有落仓。对话依据：周复盘，12-14 08:20，助手：「上周（11-30 到 12-06）的周复盘定稿 12-07 已经发给你了，但开 PR 时写入公开脑要你批准，那张批准卡过期了，所以那期一直没进仓库。」；周复盘，12-14 08:22，助手：「11-30 那期的 PR 我先不开，等你说要补再开。」这两条之后窗内没有任何用户回复。因此不能写成用户拒绝补开，也不能写成 11-30 期从未合成。
- **2026-12-07 期：** 在本时间窗内只完成了仓库层的初稿，尚未完成定稿与落仓，定稿在窗后补合成。对话依据：周复盘，12-14 08:20，助手告知 12-07 到 12-13 那期的仓库层初稿已经写好。窗内没有 12-07 期定稿交付的记录。
- 所以本期「本该怎样」仍按仓库内最近已落仓的 2026-11-23 期三条验收。

仓库层核对范围：

| 仓 | 窗内合入 PR | 窗内新建 PR | 备注 |
| --- | ---: | ---: | --- |
| [VirusPC/edges-brain-viruspc](https://github.com/VirusPC/edges-brain-viruspc)（公开脑） | 25 | 33 | first-parent 25 个 commit 全是 PR 合入（17 个 merge commit、8 个 squash），0 直推 main；窗内关闭未合入 0 个。窗起 [`819bc614`](https://github.com/VirusPC/edges-brain-viruspc/commit/819bc614825f7eec89afe03564a785968600a27a)（#660），窗末 [`d0a91a47`](https://github.com/VirusPC/edges-brain-viruspc/commit/d0a91a4782b44d32e1a903bcc1ce3ae0d01abf0a)（Merge #696，12-20 03:03） |
| [VirusPC/edges](https://github.com/VirusPC/edges)（框架） | 11（[#158](https://github.com/VirusPC/edges/pull/158)–[#168](https://github.com/VirusPC/edges/pull/168)） | 13 | 窗内关闭未合入 0 个。窗起 [`85834732`](https://github.com/VirusPC/edges/commit/85834732931b4038f8981e9b3e56a503262d2302)（#157），窗末 [`e96687bb`](https://github.com/VirusPC/edges/commit/e96687bb48172cfa8ec93d15a0ad702c6ae63084)（Merge #168，12-19 21:50） |
| [VirusPC/edges-workspace-viruspc](https://github.com/VirusPC/edges-workspace-viruspc)（工作区根） | 0 | 0 | 窗内无 commit；窗内新建 Issue [#36](https://github.com/VirusPC/edges-workspace-viruspc/issues/36)（12-14 17:37，仍 open，0 评论） |
| VirusPC/edges-brain-viruspc-private（私密脑） | 0 | 1（#33，12-19 05:21，仍 open） | 只读了 PR 与 commit 列表元数据，只记编号 #33；窗内 main 无 commit |

Issue：公开脑窗内无独立 Issue；框架窗内无新建或更新的独立 Issue（#148 为 12-01 所建，仍 open）。

PR 审阅：公开脑窗内仍 open 的 10 个 PR（#647、#667、#670、#682、#684、#687、#688、#689、#693、#697）都没有人工 review，只有 CodeRabbit 自动摘要评论；抽查的已合入 PR（#672、#678、#683、#690、#694、#695、#696）也没有 review 记录。框架 #169、#170 同样没有 review。

日复盘旁证（仓库内）：

| 日复盘 | PR | 状态 |
| --- | --- | --- |
| 2026-12-14 | [#666](https://github.com/VirusPC/edges-brain-viruspc/pull/666) | 已合入（12-15 11:06） |
| 2026-12-15 | 无 PR | 只推到分支 `dream/daily-2026-12-15T05-16-00`，未开 PR；12-16 日复盘写明「开 PR 的批准卡过期」 |
| 2026-12-16 | [#682](https://github.com/VirusPC/edges-brain-viruspc/pull/682) | open，带入 12-15 的两张任务卡 |
| 2026-12-17 | [#684](https://github.com/VirusPC/edges-brain-viruspc/pull/684) | open |
| 2026-12-18 | [#687](https://github.com/VirusPC/edges-brain-viruspc/pull/687) | open |
| 2026-12-19 | [#689](https://github.com/VirusPC/edges-brain-viruspc/pull/689) | open |
| 2026-12-20 | [#697](https://github.com/VirusPC/edges-brain-viruspc/pull/697) | open |

2026-12-21 日复盘 [#698](https://github.com/VirusPC/edges-brain-viruspc/pull/698) 在 12-21 05:27 创建，属于窗后，只用来核对 12-20 白天的仓库状态。

## 本该怎样

本周仓库内没有事先写下的显式周目标，不事后画靶。

上期（2026-11-23 周复盘，#636）「下次做什么」三条，均为复盘建议，不是用户承诺。11-30 期与 12-07 期尚未落仓，所以这三条在仓库里已经隔了两周没有被逐条验收：

1. **Deploy 连败写成仓内结论，并二选一落地。** 完成标准：有 PR 改 `.github/workflows/deploy.yml` 并有连续成功的证据；或在公开脑写入短说明 / 该期 `COMMENTS.md`，写明「故意保留 ECS SSH + ghproxy」并列出失败 run。
2. **看板卡面收口一次（只做最小集）。** 完成标准：拆仓卡离开 `in_progress` 或卡内写明与公开脑 `done` 的对应关系；`feedback_retro_comments_in_separate_file` 迁入公开脑 `.edges/memory/feedbacks/` 或书面写明故意只留框架；`11-27--…post-稿` 卡改 `cancelled` 或写明仍有效；`11-24--AI-资讯内嵌阅读容器与-AI-侧边栏` 与 #619 对齐或关闭其中过时的一张；其余卡面如决定继续占位，在该期 `COMMENTS.md` 写明。
3. **决定 `edges-create-edges` 卡的去留。** 完成标准：卡内写明三选一——并入 `edges` 的 `references/`、按原计划单独成 skill 并落 `SKILL.md`、或取消；并注明与 ADR 0054 的关系。

## 实际怎样

### 上期行动逐条验收

对话总况：窗内没有用户谈到这三条，也没有叫停、改口或排期。检索了 Deploy、deploy、看板、edges-create-edges、拆仓、feedback_retro、上期、11-23 等关键词：用户消息里没有出现「Deploy」「deploy」「edges-create-edges」「拆仓」；窗内命中的「看板」都在讲 GitLab、Jira、Linear、Multica 等工具，或是助手合并后说「看板状态请你更新」，没有与 edges 看板收口有关的讨论。

1. **没做成。**
   - 公开脑 [`.github/workflows/deploy.yml`](https://github.com/VirusPC/edges-brain-viruspc/blob/main/.github/workflows/deploy.yml) 最近一次改动仍是 10-20 的 [`da1be56a`](https://github.com/VirusPC/edges-brain-viruspc/commit/da1be56a)（#332）；`retrospectives/weekly/2026-11-23--周复盘/` 下只有 `INDEX.md`，没有 `COMMENTS.md`；公开脑里也没有 Deploy 结论说明。
   - 失败仍在发生，只是比上期少：本周 Deploy 25 次，成功 21、失败 3、取消 1。3 次失败都倒在 `Pull personal checkout on ECS` 一步，经 `ghproxy.net` 拉取，日志分别是 502（[49331841042](https://github.com/VirusPC/edges-brain-viruspc/actions/runs/49331841042)，12-15 00:13）、500（[49559268068](https://github.com/VirusPC/edges-brain-viruspc/actions/runs/49559268068)，12-15 22:09）、500（[49563678493](https://github.com/VirusPC/edges-brain-viruspc/actions/runs/49563678493)，12-15 22:30）。12-15 23:01 之后到窗末的 11 次全部成功。
   - 中间两周（11-30～12-13）Deploy 另有 6 次失败、6 次取消，同样没有仓内结论。
   - 对话依据：检索 Deploy、deploy、ghproxy，窗内均无命中；用户没有提及，也没有排期。

2. **没做成。**
   - 拆仓卡 [框架 `in_progress/2026-10-20--把个人大脑从-VirusPCedges-系统仓拆出去`](https://github.com/VirusPC/edges/blob/main/.edges/projects/2026-09-09--edges-extensions/tasks/in_progress/2026-10-20--%E6%8A%8A%E4%B8%AA%E4%BA%BA%E5%A4%A7%E8%84%91%E4%BB%8E-VirusPCedges-%E7%B3%BB%E7%BB%9F%E4%BB%93%E6%8B%86%E5%87%BA%E5%8E%BB/INDEX.md) 仍在 `in_progress`，该文件最近一次提交是 11-02 的目录迁移；完成标准 4 项里后 3 项仍未勾。公开脑另有一张同名卡在 `.edges/projects/2026-10-20--edges-extensions/tasks/done/`，框架卡内没有写明两者的对应关系。
   - [`feedback_retro_comments_in_separate_file`](https://github.com/VirusPC/edges/blob/main/.edges/memory/feedbacks/feedback_retro_comments_in_separate_file/INDEX.md) 仍只在框架仓；公开脑 `.edges/memory/feedbacks/` 窗末没有这一条。
   - [`11-27--…post-稿`](https://github.com/VirusPC/edges-brain-viruspc/tree/main/.edges/tasks/backlog/2026-11-27--%E6%8A%8A%E6%97%B6%E5%BA%8F%E6%95%B0%E6%8D%AE%E5%88%86%E6%9E%90%E5%92%8C%E5%AE%9E%E6%97%B6%E9%98%B4%E5%BD%B1%E6%B8%B2%E6%9F%93%E7%AC%94%E8%AE%B0%E8%B5%B7%E8%8D%89%E6%88%90-post-%E7%A8%BF) 与 [`11-24--AI-资讯内嵌阅读容器与-AI-侧边栏`](https://github.com/VirusPC/edges-brain-viruspc/tree/main/.edges/tasks/backlog/2026-11-24--AI-%E8%B5%84%E8%AE%AF%E5%86%85%E5%B5%8C%E9%98%85%E8%AF%BB%E5%AE%B9%E5%99%A8%E4%B8%8E-AI-%E4%BE%A7%E8%BE%B9%E6%A0%8F) 仍在 `backlog`，窗起、窗末内容相同。
   - 上期之前点名的六张卡（框架 3 张评测卡、`routines-目录下增加-Project-分组层`、日复盘 Langfuse 旁路卡、框架 `harness-模块插件化`）窗内也都没有变化。
   - 对话依据：与这一条相关的一张旧卡只有一次用户提问，不是收口表态。Grok Bot，12-20 17:10，用户：「自研 Chrome 侧边栏分屏阅读扩展任务 是啥时候创建的」。Grok Bot 12-20 17:11 回答该卡 2026-11-24 11:24 记录、11-27 入库，目前仍在 backlog。用户没有说这张卡是否仍有效或要不要关闭。

3. **没做成。**
   - 卡 [`tasks/backlog/2026-11-15--个人大脑根目录新建-edges存观点与判断并加-edges-create-edges-skill`](https://github.com/VirusPC/edges-brain-viruspc/tree/main/tasks/backlog/2026-11-15--%E4%B8%AA%E4%BA%BA%E5%A4%A7%E8%84%91%E6%A0%B9%E7%9B%AE%E5%BD%95%E6%96%B0%E5%BB%BA-edges%E5%AD%98%E8%A7%82%E7%82%B9%E4%B8%8E%E5%88%A4%E6%96%AD%E5%B9%B6%E5%8A%A0-edges-create-edges-skill) 仍在 `backlog`（`high`），最近一次提交 11-15；`edges/.edges` 不存在，仓内没有 `edges-create-edges` skill。
   - 卡的完成标准仍有 6 项未勾，包括「edges/ 里只剩 README、.edges 和新格式条目」「原历史内容都在 notes/ 下」。窗末 `edges/` 顶层仍有 49 个条目，多数是历史导入目录。
   - 本周 [#665](https://github.com/VirusPC/edges-brain-viruspc/pull/665)（12-14 00:54）在 `edges/领域胜出--先当负责淘汰别人的人/INDEX.md` 新增一条，按「核心观点 / 理由 / 例子」组织，并注明来源帖子。它沿用了 `主题--核心洞察` 路径，但没有 `edges-create-edges` skill，也没有初始化 `edges/.edges`。
   - 对话依据：窗内用户没有提到 `edges-create-edges`。相关的只有记录员，12-14 00:49，用户：「这里面的观点我觉得有必要存到edges里」，随后 #665 按 `edges/` 的「主题--核心洞察」写法入库；用户没有谈写入格式由哪个 skill 约束，也没有谈这张卡的去留。

上期「建议补充内容清单」里的旧项：`site-and-content`、`agent-clients-ux` 仍各有两份 `INDEX.md`（`.edges/projects/` 与 `projects/` 各一）；「复盘的复盘」只有卡 [`routines/.edges/tasks/backlog/2026-11-15--增加复盘的复盘…`](https://github.com/VirusPC/edges-brain-viruspc/tree/main/routines/.edges/tasks/backlog)，`.edges/routines/` 窗末仍是 6 个例程，没有这一项。

### 本周仓库活动概览

- 公开脑合入的 25 个 PR 以 skill、Project、笔记和任务卡为主，集中在 12-14～12-17 与 12-19～12-20；12-18 全天公开脑 main 没有合入。
- 框架本周前半段（12-15～12-16）合入 8 个任务卡 PR（#158–#165），12-19 合入 edges-observe 接入 Manus Studio 及发版（#166–#168）。
- 窗末仍 open 的公开脑 PR 有 10 个：日复盘 5 个（#682、#684、#687、#689、#697），另有 [#667](https://github.com/VirusPC/edges-brain-viruspc/pull/667)、[#670](https://github.com/VirusPC/edges-brain-viruspc/pull/670)、[#688](https://github.com/VirusPC/edges-brain-viruspc/pull/688)、[#693](https://github.com/VirusPC/edges-brain-viruspc/pull/693)，以及 12-03 起 open 的 [#647](https://github.com/VirusPC/edges-brain-viruspc/pull/647)。框架仍 open：[#169](https://github.com/VirusPC/edges/pull/169)、[#170](https://github.com/VirusPC/edges/pull/170)（均为 draft），以及更早的 [#149](https://github.com/VirusPC/edges/pull/149)、[#120](https://github.com/VirusPC/edges/pull/120)。
- **日复盘积压的对话情况：** 用户只在 12-15 让合入 12-14 的日复盘 #666，对其余积压没有表态。
  - 日复盘，12-15 11:06，用户：「合并」。日复盘 11:06 回复「好，这就用普通 merge commit 合并 12-14 的日复盘 #666。」，11:07 回报已合入（`4fc57efd`），并说明 12-15 那份因批准卡过期没有 PR：「开 PR 那一步要你批准，批准卡过期前没人点。」
  - 日复盘，12-16 05:22 起，#682、#684（12-17 05:20）、#687（12-18 05:27）、#689（12-19 05:23）、#697（12-20 05:22）都由日复盘交付链接，窗内没有用户回复，也没有用户说合入、关闭或先放着。
  - 日复盘，12-18 14:59，用户：「有哪天复盘沉淀了 skill 和 routine么」；15:00「或者 skill 和 memory」。这是查询历次日复盘的沉淀，不是对积压 PR 的处理表态。
  - Grok Bot，12-20 03:13，用户：「Browser use和P2P这个日复盘的时候就不要去复盘了。」Grok Bot 03:14 回复已给日复盘留言，当天日复盘跳过这两段。这是对日复盘内容范围的要求，与合入与否无关。

### 本周沉淀：Memory / Skill / Task / Routine / Note / Project

**Memory**

- 已落仓：没有。公开脑 `.edges/memory/` 在窗起、窗末两棵 tree 之间没有任何文件变化。
- 只在 open PR 里、尚未进 main：12-20 日复盘 [#697](https://github.com/VirusPC/edges-brain-viruspc/pull/697) 修改既有 feedback [`feedback_grok_bot_thinks_coding_agents_execute`](https://github.com/VirusPC/edges-brain-viruspc/blob/dream/daily-2026-12-20T05-16-26/.edges/memory/feedbacks/feedback_grok_bot_thinks_coding_agents_execute/INDEX.md)，补记 12-19「你永远不要亲自执行任务」，以及「只有用户在当次明确说由主助手自己做时，才自己动手，而且只限这一次」。
- 对话依据：窗内没有用户说「记住」「写进 memory」。最接近的是 Grok Bot，12-19 19:24，用户：「你永远不要亲自执行任务」，随后问「你的人设在哪里」；Grok Bot 19:24 回复「以后我只负责接单和路由给对应的专职助手，绝不再自己动手执行。」，19:25 回复已写进自己的简介（转写截断）。对应的 feedback 更新只在 #697 里。例外：Grok Bot，12-20 01:45，用户：「你先起worktree一个草稿吧。这次你直接自己做掉就行，不用找别人。」

**Skill**

已落仓：

- [#663](https://github.com/VirusPC/edges-brain-viruspc/pull/663)（12-14 00:09，窗前 12-13 19:23 创建）把 `.edges/skills/managed/box-disk-cleanup/` 迁到根 [`skills/managed/agent-workspace-cleanup/`](https://github.com/VirusPC/edges-brain-viruspc/tree/main/skills/managed/agent-workspace-cleanup)，改写为不绑定 Grok Bot 的通用「多 Agent 工作区清理」skill，新增 `references/tool-and-host-conventions.md`、只读脚本 `scripts/residue-scan.py`，并在 skill 下初始化 `.edges/` 与 `AGENTS.md`。
- [#672](https://github.com/VirusPC/edges-brain-viruspc/pull/672)（12-15 00:13）新增编排 skill [`skills/managed/grill-plan-and-publish/`](https://github.com/VirusPC/edges-brain-viruspc/blob/main/skills/managed/grill-plan-and-publish/SKILL.md)：「检索记忆 → 按轮 grill → 适时调研 → 中文 html-plan → 发布 → 落文档」。对话依据：Grok Bot，12-14 23:46，用户：「我觉得沉淀一个新的skill吧。这个skill依赖于另外几个。当其他几个skill没有安装的时候，自动安装。」
- [#681](https://github.com/VirusPC/edges-brain-viruspc/pull/681)（12-15 23:35）新增 [`unstructured-text-audit`](https://github.com/VirusPC/edges-brain-viruspc/blob/main/skills/managed/unstructured-text-audit/SKILL.md) 与 `correct`（后者随后由 #695 迁走）。对话依据：通用，12-15 23:25，用户：「我说的是，你应该沉淀一个Skill。」；23:26「correct 也放进去」。
- [#691](https://github.com/VirusPC/edges-brain-viruspc/pull/691)（12-19 19:02）把外部 skill `last30days` 原样装进 `skills/referenced/last30days/`，附 `SOURCE.md`（上游、tag `v5.0.1`、许可证）。PR 正文写明：「本仓原有约定里，`skills/referenced/` 是 edges 生成的索引……本次按用户明确指定放在 `skills/referenced/`。」对话依据：Grok Bot，12-19 18:18，用户：「last30days-skill 安装到 edges公开大脑的 /skills里」；18:19「放到 referenced 吧，标注好安装来源」。用户 12-19 19:01 说「合并」，#691 19:02 合入。
- [#694](https://github.com/VirusPC/edges-brain-viruspc/pull/694)（12-20 02:27）新增 [`skills/managed/0-to-1-rd-flow/`](https://github.com/VirusPC/edges-brain-viruspc/blob/main/skills/managed/0-to-1-rd-flow/SKILL.md) 草稿；[#696](https://github.com/VirusPC/edges-brain-viruspc/pull/696)（12-20 03:03）为它加上 `grill-plan-and-publish` 可选入口、两类人类审查的可选交付方式，以及 [`references/skill-map.md`](https://github.com/VirusPC/edges-brain-viruspc/blob/main/skills/managed/0-to-1-rd-flow/references/skill-map.md)。对话依据：Grok Bot，12-20 01:41，用户：「整个流程值得写一个skill。」；02:27「合并吧」；02:47「我觉得我现在的很多skill其实都可以和0-1结合一下。」
- [#695](https://github.com/VirusPC/edges-brain-viruspc/pull/695)（12-20 02:46）把 `html-plan`、`correct` 从 `skills/managed/` 迁到 [`skills/referenced/`](https://github.com/VirusPC/edges-brain-viruspc/tree/main/skills/referenced)，并新收进 `grill-with-docs`、`domain-modeling`、`research`、`grilling`、`prototype`、`handoff`、`loop-me`、`impeccable`、`writing-plans`、`test-driven-development`。窗末 `skills/referenced/` 下共 12 个外部 skill，[`skills/referenced/README.md`](https://github.com/VirusPC/edges-brain-viruspc/blob/main/skills/referenced/README.md) 在 edges 生成索引之外加了「本目录下的外部引用 skill（手工登记）」一节。对话依据：Grok Bot，12-20 02:28，用户：「问个问题，我现在managed skill里面有没有混入应该放到 referenced skill 的东西？」；02:29「前两个放过去」；02:33「把我managed的the skills里依赖的其他skill都安装到referenced里。」；02:45「合并吧」。
- 框架 [#166](https://github.com/VirusPC/edges/pull/166)（12-19 20:36）让 `edges-observe` 接入 Manus Studio，新增 [ADR 0065](https://github.com/VirusPC/edges/blob/main/docs/adr/0065-manus-studio-account-scoped-observe.md)；[#167](https://github.com/VirusPC/edges/pull/167) 补定时调度验收项；[#168](https://github.com/VirusPC/edges/pull/168)（12-19 21:50）发 `edges-observe` 0.2.1。`@viruspc/edges` 本周没有新版本，最新 tag 仍是 12-01 的 0.9.0。

只开 PR、尚未做成：

- [#667](https://github.com/VirusPC/edges-brain-viruspc/pull/667)（12-14 12:06 创建，仍 open，可干净合并）给周检加例外：worktree 超过 3 个月没活动，且干净、无未推送提交、无进程占用、未锁定时自动清理，只删工作副本、不删分支，用 `git worktree remove` 不加 `--force`。main 上的 skill 第 5 节仍写「定时检查只扫描、分类和汇报，**不要自动删**」。对话依据：记录员，12-14 12:02，用户：「补充规则，时间阈值，worktree 超过3个月的也自动清」「edges仓库里记得改」。记录员 12:02 回复「规则会改进 edges 仓库里的清理技能和周检例程，开 PR 等你说合并。」之后窗内没有用户对 #667 说合并。
- [#670](https://github.com/VirusPC/edges-brain-viruspc/pull/670)（12-14 19:49 创建，仍 open）修 Grok Bot 会话导出 Langfuse 的 OTLP 409：失败留痕、导出锁、写前查重、时间线偏移保护。对话依据：Grok Bot，12-14 19:56，用户：「我需要完全查清，查不清想办法做些事情让下次出现问题时能够查清」。12-15 10:56 的选择卡里有「合并 Langfuse 导出诊断 PR #670」，结果被跳过；之后窗内未见用户决定，#670 一直停在等合并。
- 框架 [#169](https://github.com/VirusPC/edges/pull/169)（draft，仍 open）让 `edges-dream` 支持无需例程的一次性复盘。
- 12-17 日复盘（#684，open）带入的卡「按常用 skill 盘点把选定的 skill 装进中央 skill 仓」，目标写的是装进 `skills/managed/`；#695 实际把外部 skill 放进了 `skills/referenced/`。这张卡没有进 main，也没有随之更新。对话依据：Grok Bot，12-16 11:33，用户：「里面多安装一些skill吧，这以后就是我的中央skill仓库了。review下我还有哪些常用skill，可以 langfuse 出个报告」。这里用户没有说中央仓里外部 skill 放 managed 还是 referenced。

**外部 skill 存放位置：两句用户原话针对的不是同一件事，分开记。**

- **框架 skill 类型（managed / referenced 的分类）：** 通用，12-16 01:04，用户：「而且我记得一个任务卡，后面skills就不分managed和referenced的了，referenced的删掉。」上下文是讨论 compose 与 skill 布局。通用回复找到框架 high 卡「skills 只保留 managed 类型，去掉 referenced」（#157 合入，卡仍在 `backlog`，转写截断）。这句是用户回忆框架任务卡，讲的是框架里 skill 的类型划分，不是本周指定公开脑里的存放位置。
- **公开脑目录（外部 skill 放哪个目录）：** Grok Bot，12-19 18:19，用户：「放到 referenced 吧，标注好安装来源」（#691 据此把 `last30days` 放进 `skills/referenced/`）；12-20 02:28，用户：「问个问题，我现在managed skill里面有没有混入应该放到 referenced skill 的东西？」；02:29「前两个放过去」；02:33「把我managed的the skills里依赖的其他skill都安装到referenced里。」（#695 据此迁移并新收外部 skill）。这几句明确指定了公开脑的目录。
- **含义仍未定义：** Grok Bot，12-20 02:45，用户：「什么叫只当索引，不改正文？」Grok Bot 02:45 引用根 AGENTS.md 原句「`referenced` 只当索引，不改它的正文」（转写截断），解释 referenced 是引用进来的外部 skill、不改原文。用户问了含义，但没有给出自己的定义。
- 两种说法并存：框架卡讲的是「不分类型、删掉 referenced」，公开脑目录却在本周被用户指定为外部 skill 的存放处。两者的关系没有写进任何一处仓内正文。

**Task**

- 公开脑 main 新增 4 张卡，全在 `backlog`：
  - [`tasks/backlog/2026-12-15--补充更多人和-Agent-协作的材料`](https://github.com/VirusPC/edges-brain-viruspc/tree/main/tasks/backlog/2026-12-15--%E8%A1%A5%E5%85%85%E6%9B%B4%E5%A4%9A%E4%BA%BA%E5%92%8C-Agent-%E5%8D%8F%E4%BD%9C%E7%9A%84%E6%9D%90%E6%96%99)（[#673](https://github.com/VirusPC/edges-brain-viruspc/pull/673)；[#677](https://github.com/VirusPC/edges-brain-viruspc/pull/677) 补充对比）
  - [learning 项目 `2026-12-15--阅读2026年最值得推荐的12篇Agent-Engineering顶会论文`](https://github.com/VirusPC/edges-brain-viruspc/tree/main/.edges/projects/2026-10-28--learning/tasks/backlog)（[#675](https://github.com/VirusPC/edges-brain-viruspc/pull/675)）
  - [`projects/agent-infra/tasks/backlog/2026-12-15--参考-Orca-补充删除-mergedunchangedinactive-workspace-的清理规则`](https://github.com/VirusPC/edges-brain-viruspc/tree/main/projects/agent-infra/tasks/backlog)（[#676](https://github.com/VirusPC/edges-brain-viruspc/pull/676)）。卡面写「没有写动作和完成标准，留给之后细化」。对话依据：Grok Bot，12-15 16:37，用户：「记录个优化方向，参考orca补充下 删除 merged\unchanged\inactive workspace」。
  - [`.edges/tasks/backlog/2026-12-17--dream-以节省人的注意力为目标减少长任务中的打断`](https://github.com/VirusPC/edges-brain-viruspc/tree/main/.edges/tasks/backlog)（[#686](https://github.com/VirusPC/edges-brain-viruspc/pull/686)）。卡面写「动作与完成标准留待后续细化」。对话依据：Grok Bot，12-17 12:36，用户：「记录一个task，dream 可能还要子节省人的注意力为目标。例如，对于一个长任务，用户通常因为什么事情被打断，希望未来尽可能地减少这种打断。」（原话如此）。
- 公开脑更新 1 张旧卡：溯源卡 [`2026-12-08--所有类型文件补充可选溯源字段…`](https://github.com/VirusPC/edges-brain-viruspc/tree/main/.edges/tasks/backlog/2026-12-08--%E6%89%80%E6%9C%89%E7%B1%BB%E5%9E%8B%E6%96%87%E4%BB%B6%E8%A1%A5%E5%85%85%E5%8F%AF%E9%80%89%E6%BA%AF%E6%BA%90%E5%AD%97%E6%AE%B5Langfuse-%E6%9D%A5%E6%BA%90%E4%B8%BB%E6%9C%BA-idsessionId-%E7%AD%89)。#666 补记 12-14 的「edges source」说法；[#674](https://github.com/VirusPC/edges-brain-viruspc/pull/674) 把「可选」改为「尽量都要有」，并写明「原始数据源优先指向 Langfuse 记录；拿不到 Langfuse 时再退回本地 session 记录」。对话依据：Grok Bot，12-14 00:53，用户：「记录一个task，所有文件都应该补充edges source字段，记录来源」，助手查到已有溯源卡，没有重复建卡；通用，12-15 11:16，用户：「所有资料，需要记录原始数据源。langfuse优先（跨设备共享，随时随地访问，持久化存储），其次本地session（换设备后消失）。这个任务有记录么」；11:22「补」。
- 另有 1 张旧卡随 #678 的 Project 合并整体移动位置，状态仍是 `backlog`，内容未变。
- 框架 main 新增 5 张卡，全在 `backlog`：[#158](https://github.com/VirusPC/edges/pull/158) onboarding 同时考虑客户端与服务端（high；对话：Grok Bot，12-15 00:14，用户：「记录一个todo，onboarding需要同时考虑客户端以及服务端。高优」）；[#159](https://github.com/VirusPC/edges/pull/159)「task 和 routine 都对应到运行日志」（high，卡面写「后面慢慢grill」；对话：Grok Bot，12-15 10:59，用户：「是的，task和routine都对应到日志」「同时，参考下orca」，随后「记录一个task，高优」「后面慢慢grill」）；[#160](https://github.com/VirusPC/edges/pull/160) 修复 `edges projects list` 在 sub project 索引为空时返回空列表（high）；[#161](https://github.com/VirusPC/edges/pull/161)「compose 挂上后，所有材料都应能处理到被组合仓库里的内容」（urgent，有两条完成标准）；[#165](https://github.com/VirusPC/edges/pull/165)「Edges 承接多任务并行开发」（medium）。另更新 1 张：[#162](https://github.com/VirusPC/edges/pull/162)、[#164](https://github.com/VirusPC/edges/pull/164) 把高优卡「Compose 不把个人记忆绑进项目」改名为「Compose 区分团队可回溯登记与个人隐藏登记」，补记两种登记方式与三种 Project 的前提，仍写「完成标准待 grill-with-docs 补」「以上尚未写入 ADR」。
- **只在 open PR 或分支里的卡（未进 main）：** #682 带入「梳理 Edges 主动和自动触发时机…」与「把 Agent 会话导出 Langfuse 的读写实现收进框架 edges-observe」；#684 带入「按常用 skill 盘点把选定的 skill 装进中央 skill 仓」；[#693](https://github.com/VirusPC/edges-brain-viruspc/pull/693)「edges-observe 增加数据漏报监控与监控后自动/一键恢复能力」（medium）；#697 带入「在公开大脑创建 bots 文件夹存放各种 bot 的定义文件」（medium）；框架 #170 带入「完善 Edges Dream 一次性复盘与改进闭环」。
- **看板只增不出：** 公开脑各状态 `backlog 79→83`，`done 16`、`in_progress 1`、`todo 4`、`in_review 3`、`cancelled 2` 不变；框架 `backlog 112→117`，`done 56` 不变。窗内没有卡移入 `done`。

**Routine**

- 没有新建例程。`.edges/routines/` 窗末仍是 6 个。
- [#663](https://github.com/VirusPC/edges-brain-viruspc/pull/663) 改了 [`grokbot-box-disk-residue-check/INDEX.md`](https://github.com/VirusPC/edges-brain-viruspc/blob/main/.edges/routines/grokbot-box-disk-residue-check/INDEX.md)：做法指向改名后的 `agent-workspace-cleanup`，并修正相对链接层级。
- 只在 open PR 里：#667 给同一例程加「自动清理」一节，尚未进 main（用户 12-14 12:02 要求「edges仓库里记得改」，见 Skill）。
- 对话依据：没有新建例程的用户原话。Grok Bot，12-20 01:54，用户谈到流程里「设置routine去提醒」，是 0-to-1 流程 skill 的内容，不是新建例程。

**Note**

已落仓：

- [#671](https://github.com/VirusPC/edges-brain-viruspc/pull/671)（12-15 11:06）[`projects/memory/notes/2026-12-14--检索质量各指标的含义`](https://github.com/VirusPC/edges-brain-viruspc/tree/main/projects/memory/notes)：Hit@k、Recall@k、MRR、nDCG@k、MAP@k 等。对话依据：Agent Memory 专家，12-14 20:02，用户：「记个note」；23:58「我重点是想要记录各个指标的含义。」
- [#678](https://github.com/VirusPC/edges-brain-viruspc/pull/678) 新增「Lauren Tan 近一个月 X 上的 coding 实践与研发工作流」；[#680](https://github.com/VirusPC/edges-brain-viruspc/pull/680)（12-15 23:35）新增「Lauren Tan 的审计提示词原文」，都在「AI 工作流与最佳实践」Project 下。对话依据：通用，12-15 23:22，用户：「可以直接用的审计提示词，给我记到edges公开大脑里一份。」
- [#685](https://github.com/VirusPC/edges-brain-viruspc/pull/685)（12-17 12:35）[`notes/2026-12-17--opencli-浏览器操控原理与-token-对比`](https://github.com/VirusPC/edges-brain-viruspc/tree/main/notes)。对话依据：Grok Bot，12-17 12:29，用户：「记录一篇笔记吧。」
- [#692](https://github.com/VirusPC/edges-brain-viruspc/pull/692)（12-19 19:11）「游戏策划学习文章梳理：从岗位直觉到系统、关卡与经济」。
- [#665](https://github.com/VirusPC/edges-brain-viruspc/pull/665) 在 `edges/` 新增一条判断（见上期行动第 3 条）。
- #663 带入 Manus worktree management 对照笔记（skill 下 `.edges/notes/`，Agent 产品评测 notes 加交叉引用）。
- 评测记录：[#668](https://github.com/VirusPC/edges-brain-viruspc/pull/668)、[#669](https://github.com/VirusPC/edges-brain-viruspc/pull/669)（12-14）在 `projects/2026-06-21--Agent产品评测/_eval_agent_desktop/` 新增两条 Manus 评测点。
- [#690](https://github.com/VirusPC/edges-brain-viruspc/pull/690)（12-19 19:02）同步 `projects/2026-11-10--it-资产管理/` 的三篇笔记与项目首页（设备运维记录，PR 正文写明已脱敏）。
- [#683](https://github.com/VirusPC/edges-brain-viruspc/pull/683)（12-16 12:44）新建 `retrospectives/skills-and-workflow/`，放入[常用 skill 盘点报告](https://github.com/VirusPC/edges-brain-viruspc/blob/main/retrospectives/skills-and-workflow/2026-12-16--%E5%B8%B8%E7%94%A8skill%E7%9B%98%E7%82%B9/INDEX.md)。对话依据：Grok Bot，12-16 12:21，用户要求把 skill 盘点报告放进 retrospective 下新建的 `skills-and-workflow` 目录。

只在 open PR 里：[#688](https://github.com/VirusPC/edges-brain-viruspc/pull/688)（只记编号，仍 open）。

**Project**

- [#678](https://github.com/VirusPC/edges-brain-viruspc/pull/678)（12-15 23:11）新建 [`projects/2026-12-15--ai-工作流与最佳实践`](https://github.com/VirusPC/edges-brain-viruspc/tree/main/projects/2026-12-15--ai-%E5%B7%A5%E4%BD%9C%E6%B5%81%E4%B8%8E%E6%9C%80%E4%BD%B3%E5%AE%9E%E8%B7%B5)，把 `agent-skills-landscape` 与 `2026-11-14--ai-研发流程优化` 合并为它的 sub project（`git mv`，8 个文件 100% rename）。对话依据：通用，12-15 22:43，用户：「起一个Project吧，记录AI工作流&最佳实践相关的事。」「是不是已经有差不多的Project了？」；22:45「是不是合并成一个Project就好了？」；22:46「合并到一起吧。」「当然你可以再起sub project。」
- [#692](https://github.com/VirusPC/edges-brain-viruspc/pull/692) 新建 [`projects/2026-12-19--游戏设计与开发`](https://github.com/VirusPC/edges-brain-viruspc/tree/main/projects/2026-12-19--%E6%B8%B8%E6%88%8F%E8%AE%BE%E8%AE%A1%E4%B8%8E%E5%BC%80%E5%8F%91)。对话依据：Grok Bot，12-19 19:04，用户：「梳理下，写一篇笔记。新建一个“游戏设计与开发” proejct」（原话如此）。
- 只在 open PR 里：#688 新建一个 Project（只记编号）。对话依据：Grok Bot，12-18 15:56，用户要求把若干回复原文和总结记录到一个 ai-news Project 里；开出 #688，窗内未见用户说合并。
- 框架 [#164](https://github.com/VirusPC/edges/pull/164) 在 Compose 卡里记下三种 Project（仓里普通 Project、Git modules 登记的 composed project、直接挂进来并 gitignore 的 composed project），卡面写「以上尚未写入 ADR」。

### CI

- **公开脑 Deploy（`deploy.yml`）：** 25 次，成功 21、失败 3、取消 1（[49452375459](https://github.com/VirusPC/edges-brain-viruspc/actions/runs/49452375459)）。失败见上期行动第 1 条。
- **公开脑 Pages site（`pages-site.yml`）：** 29 次，成功 27、失败 1、取消 1。失败 [49452353747](https://github.com/VirusPC/edges-brain-viruspc/actions/runs/49452353747)（12-15 11:06，#671 合入后的 push）倒在 `Install, test, and build`，日志 `not ok 49 - overview jumps land below the pinned stack at 800px in light`、`error: 'Runtime.evaluate timed out'`；同一提交的 Deploy 成功，下一次 push（12-15 22:09）Pages 成功。
- **框架 Frozen install：** 19 次，全部成功。

## 为什么

- **上期三条收口类建议继续没有动，而且中间两周的周复盘没有落仓来逐条验收。** 可能因为这些事都要用户先做取舍（Deploy 改不改、拆仓卡算不算完、`edges-create-edges` 还要不要），而本周仓库活动集中在新 skill、中央 skill 仓、Project 整理和框架任务卡上。三条涉及的文件本周都没有提交；窗内用户也没有谈到这三条。
- **日复盘的产物在仓库里积压。** 12-16 至 12-20 的 5 篇日复盘 PR 都 open，12-15 那篇连 PR 都没开（日复盘 12-15 11:07 说明开 PR 的批准卡过期）；它们带入的 4 张任务卡和 1 条 feedback 因此不在 main 上。可能因为日复盘 PR 需要人工审阅合并，而本周这些 PR 都没有人工 review 记录，窗内用户也只合了 #666，对其余没有回应。结果是看板 main 上看到的新增卡（4 张）少于实际已经起草的卡（再加 4 张）。
- **skill 的存放位置出现了两套说法。** 框架 12-13 合入的 high 卡「skills 只保留 managed 类型，去掉 referenced」仍在 `backlog`，用户 12-16 01:04 回忆的就是这张卡；本周公开脑按用户 12-19、12-20 的指定把外部 skill 放进 `skills/referenced/`，并加了手工登记小节（#691、#695）。12-17 日复盘起草的中央 skill 仓卡又写「装进 `skills/managed/`」。可能因为「referenced」在框架里指 edges 生成的索引（或一种 skill 类型），在公开脑里被用作外部 skill 的存放目录，两种用法没有写在同一处。
- **用户提出并要求写入仓库的规则，停在未合并的 PR 上。** 周检自动清理 3 个月以上未活动 worktree 的规则，用户 12-14 12:02 提出并说「edges仓库里记得改」，#667 当天下午开出，但用户之后没有说合并，main 上仍是「不要自动删」。同类的还有主助手「永远不要亲自执行任务」的 feedback 更新（只在 #697）。
- **该保持的：**
  - 公开脑 25/25 经 PR 合入、0 直推 main。
  - 外部 skill 收进仓内时逐个写了来源、commit 与许可证（#691 的 `SOURCE.md`，#695 的来源表），符合用户「标注好安装来源」的要求。
  - 框架在扩展 observe 表面时先写 ADR 0065，并补了测试与验收项（#166、#167）。
  - 溯源卡在用户确认后当天更新（#674），没有另开重复卡。

## 下次做什么

（至多 3 条；均为本期复盘建议，不是用户已批承诺。）

1. **处理积压的日复盘 PR，让已起草的卡和 feedback 进入 main 或明确不做。**
   - **来源：** 本周 #682、#684、#687、#689、#697 仍 open，12-15 日复盘只有分支；其中 4 张任务卡和 1 条 feedback 未进 main（见「Task」「Memory」）。对话里用户只在 12-15 11:06 说「合并」让 #666 合入，对其余积压没有表态。
   - **完成标准：** 这 5 个 PR 各自合入或关闭；12-15 日复盘的正文进入 main 或明确不收；随之带入的卡与 feedback 在 main 上可见，或在对应 PR 里写明不做的原因。
2. **Deploy 写成仓内结论，并二选一落地（结转）。**
   - **来源：** 上期第 1 条；本周 3 次失败仍在 `ghproxy.net` 拉取一步（502 / 500）；窗内用户没有提及。
   - **完成标准：** 有 PR 改 `.github/workflows/deploy.yml` 并有连续成功证据；或在公开脑写入短说明 / 周复盘 `COMMENTS.md`，写明保留现状的决定并列出失败 run。
3. **定下外部 skill 放 `skills/referenced/` 还是 `skills/managed/`，并同步相关卡面。**
   - **来源：** 用户 12-19 18:19「放到 referenced 吧，标注好安装来源」，12-20 02:29–02:33 要求把 managed 里混入的外部 skill 及 managed skill 依赖的外部 skill 放进 referenced（#691、#695 已照此落仓）；用户 12-16 01:04 回忆的框架卡「后面skills就不分managed和referenced的了，referenced的删掉」（#157 合入的卡，仍在 `backlog`）；中央 skill 仓卡（#684，未进 main）写「装进 `skills/managed/`」。
   - **完成标准：** 在公开脑写明外部第三方 skill 的存放位置与 `skills/referenced/` 的含义，并写清它与框架「去掉 referenced」卡的关系；中央 skill 仓卡与该框架卡按这个决定更新或注明关系。

上期第 2 条（看板卡面收口）与第 3 条（`edges-create-edges` 去留）本周仍未动，放在「建议补充内容清单」里继续待确认，不占这 3 条。

## 展望

以下是本周仓库和对话里已经冒出、但还没收成可执行路线的方向。不重复上期未完成项，也不把已开卡写成已做成。

1. **Dream 的目标与交付形态继续扩展。**
   - **依据：** #686 记下「dream 以节省人的注意力为目标，减少长任务中的打断」。Grok Bot，12-17 12:36，用户：「记录一个task，dream 可能还要子节省人的注意力为目标。例如，对于一个长任务，用户通常因为什么事情被打断，希望未来尽可能地减少这种打断。」卡面写「不在本卡 PR 里设计或修改 dream」。框架 #169（draft）让一次性复盘不必先有例程，#170（draft）记录「Dream 复盘体验与改进闭环问题」，这两个在窗内对话中未见用户提及。12-13 已有「放开 edges-dream 对 .edges 目录的限制」与「复盘产物拆成模板化数据 + HTML 展示」两张卡。
   - **与「下次做什么」的区别：** 这是 dream 能力本身的设计方向，几张卡和两个 PR 都还没有合并成一条路线；第 1 条只处理已开出的日复盘 PR 是否合入。
2. **观测数据的完整性与恢复。**
   - **依据：** Grok Bot，12-14 19:56，用户：「我需要完全查清，查不清想办法做些事情让下次出现问题时能够查清」（会话导出 Langfuse 报 409，#670 已开、仍 open）。Grok Bot，12-15 10:59，用户：「是的，task和routine都对应到日志」「同时，参考下orca」（框架 #159）。Grok Bot，12-19 19:06，用户：「我的 edges-observe 还在正常运行么」；19:17「有问题的都恢复下。然后补数据」。Grok Bot，12-19 20:02，用户：「我觉得核心可能是两点，一个是当数据漏报的时候能够监控到，第二个是监控到之后能够恢复。第三个这个属于一次性的任务吧。」随后「先记录个任务吧。」「中等优先级」（#693 开出，仍 open，窗内未见用户说合并）。#693 背景写「`codex-cloud` 被误暂停后静默断流一个多月」「各类失败均为静默，缺少发现与恢复闭环」；框架 #166 本周把 Manus Studio 接进 observe。
   - **与「下次做什么」的区别：** 这是可观测链路的产品方向，涉及漏报发现、补传和实现归属；不在本次 3 条之内。
3. **从 0 到 1 的研发流程作为统一入口（已落成 skill 草稿并合入，仍在扩展）。**
   - **依据：** Grok Bot，12-19 17:50，用户：「从0开发一个产品，有什么方法论么」。Grok Bot，12-20 01:26，用户：「就整个流程是我指挥Agent队一步步完成的，我自己会去review每一步的结果。」「我来控制Agent Teams。」；01:41「整个流程值得写一个skill。」#694 新增 `0-to-1-rd-flow` 草稿，用户 02:27 说「合并吧」后合入。之后用户继续扩展：Grok Bot，12-20 02:47，用户：「我觉得我现在的很多skill其实都可以和0-1结合一下。」；02:49「你少了非常重要的Grill plan and publish。」；02:50「这个只是软性的建议，并不是强制要求哈。」；02:58「然后edges的tasks&projects用的上么，compose啥的」「和edges整体结合下」。#696 把它接到 `grill-plan-and-publish`、html-plan 与各阶段 skill 速查表，并写明按需接入 compose、Project、记忆与 Tasks，用户 03:03 说合并后合入。01:54 用户还谈到排期节奏：「排期节奏我是想应该定好整体的时间里程碑，什么时间点该完成什么事。然后设置routine去提醒。」
   - **与「下次做什么」的区别：** 这是流程编排方向，skill 草稿已合入，但与个人大脑里其他 skill、edges 整体的结合还在扩展，不能写成路线已完成；第 3 条只处理 skill 存放位置的口径。
4. **Compose 挂上之后怎么用被组合仓的内容。**
   - **依据：** 通用，12-15 23:38，用户：「compose 进来项目后，能自然而然地用到里面的skill吗？」「我理想的路径是，Compose进来之后，项目本身的Edges skill 能够找到他」；23:41「我觉得挂上应该就能用。」「这是一个紧急的问题。」；23:43「这么说来，我觉得所有的材料都应该能够处理到compose进来的东西。」（框架 urgent 卡 #161，实测「`edges skills list` 只列出本层……`edges notes list`、`edges tasks list`、`edges projects list` 都返回空列表」）。通用，12-16 00:55，用户：「我在想，compose不就是projects么？」；01:06「所以说，compose 可以当做是特殊的project么，这个方向合理么」；01:07「到时候可能分三种project」。Grok Bot，12-16 00:42，用户：「我觉得compose可能分两种，一种是通过Git modules登记的，有版本，有登记，可回溯，适合团队大脑的场景。另外一种是直接挂进来的，Git ignore掉，适合个人大脑这种场景。」#162、#164 记下两种登记方式与三种 Project，尚未写入 ADR。
   - **与「下次做什么」的区别：** 这是框架设计方向，卡已开、设计未做；与本期 3 条无重叠。
5. **Edges 主动和自动触发时机（对话新挖）。**
   - **依据：** Grok Bot，12-15 01:03，用户：「我觉得edges没有梳理好主动和自动触发时机，没有在skilk description 和agentsmd里体现好」（原话如此）；01:09「你觉得怎么整理比较合适？」只出了方案页，页面写明推荐未定案；12-15 10:56 的选择卡里有「决定触发时机方案页上的六点」，被跳过。相关卡只在 open 的 #682 里，未进 main。
   - **与「下次做什么」的区别：** 这是触发机制的设计方向，尚未定案，不属于本期 3 条。
6. **多任务并行开发（对话新挖）。**
   - **依据：** Grok Bot，12-16 12:50，用户：「现实中经常需要多任务并行开发。需要思考一下，edges如何去承接这种场景。」「首先确认一下这个场景下的问题是什么。」；12:52「差不多，先记录一个任务吧。中等优先级」。框架 #165 合入，设计未开始。
7. **多人、多 agent 在同一工作空间长期协作不跑偏（对话新挖）。**
   - **依据：** Grok Bot，12-14 17:44，用户：「诶，挺有意思的。继续深挖，看如何让 多人、多agent在同一个工作空间下长期协作不跑偏」。通用，12-15 11:04，用户：「记录一个task，补充更多 人和agent协作的材料。目前我想到的还有，agents&users&teams」「还有plugins」。#673 合入，属于收集材料阶段。
8. **edges 提供 mv 命令（对话新挖）。**
   - **依据：** 通用，12-15 23:09，用户：「edges应该提供mv命令。」「补进bug卡里吧。」已写进框架 #160 的 bug 卡，未实现。
9. **公开大脑建 bots 文件夹（对话新挖）。**
   - **依据：** 任务记录员，12-19 19:19，用户：「/grill-plan-and-publish 我希望edges 公开大脑里创建个 bots 文件夹，用于存放各种bot的定义文件。」任务记录员发出第一轮规划页；12-20 日复盘 #697（open）带入相关卡，未进 main。

## 建议补充内容清单

以下列仓库和对话里能找到依据、且尚未写成模块正文的内容。已经开出且卡面写全的任务不重复抬；只开了卡、正文还没写的，列出缺的正文。处理结果均为待你确认。

### 1. Skill / Routine：周检自动清理 3 个月以上未活动 worktree 的规则

- **类型：** Skill / Routine
- **要沉淀的正文：** 「worktree 超过 3 个月没活动，且干净、无未推送提交的，周检时自动清理（只删工作副本，不删分支）；其余仍只报告、等用户点头」，以及活动时间的取法与安全门。
- **建议去处：** `skills/managed/agent-workspace-cleanup/SKILL.md` 第 5 节与 `.edges/routines/grokbot-box-disk-residue-check/INDEX.md`（#667 已写好）。
- **仓库依据：** #667 自 12-14 12:06 起 open，无人工 review，可干净合并；main 上 skill 第 5 节仍写「不要自动删」。Orca 清理规则卡（#676）的背景已按「自 2026-12-14 起有一条例外」描述这条规则。
- **对话依据：** 记录员，12-14 12:02，用户：「补充规则，时间阈值，worktree 超过3个月的也自动清」（此前 12:01 用户说「安全清理先」），随后「edges仓库里记得改」。记录员 12:02 回复会改进清理技能和周检例程，「开 PR 等你说合并」；之后窗内没有用户对 #667 说合并。
- **为什么值得补：** 规则由用户提出并要求写进仓库，相关卡面已经把这条规则当作现行规则引用，但 main 上的 skill 和例程还是旧说法。
- **不补的代价：** 周检按 main 执行时不会自动清理，卡面与 skill 说法不一致。
- **处理结果：** 待你确认（审阅 #667）。

### 2. Skill / Note：`skills/referenced/` 在公开脑里的含义

- **类型：** Skill / Note
- **要沉淀的正文：** 公开脑把外部第三方 skill 原样存放在 `skills/referenced/<name>/` 并手工登记来源；这与框架里「referenced 只索引 `.agents/skills/`」以及框架「skills 不分 managed 和 referenced」的说法不同；写清与框架「去掉 referenced」卡的关系。
- **建议去处：** 公开脑 `skills/referenced/README.md` 补一句含义说明，或一条项目记忆。
- **仓库依据：** #691 PR 正文：「`skills/referenced/` 是 edges 生成的索引，指向 `.agents/skills/`；外部 skill 原样拷贝的先例（`html-plan`）放在 `skills/managed/`。本次按用户明确指定放在 `skills/referenced/`。」框架卡[「skills 只保留 managed 类型，去掉 referenced」](https://github.com/VirusPC/edges/tree/main/.edges/projects/2026-09-09--edges-extensions/tasks/backlog/2026-12-13--skills-%E5%8F%AA%E4%BF%9D%E7%95%99-managed-%E7%B1%BB%E5%9E%8B%E5%8E%BB%E6%8E%89-referenced)（high，`backlog`）。
- **对话依据：** 存放位置有用户原话：Grok Bot，12-19 18:19，用户：「放到 referenced 吧，标注好安装来源」；12-20 02:33，用户：「把我managed的the skills里依赖的其他skill都安装到referenced里。」含义没有定义：Grok Bot，12-20 02:45，用户：「什么叫只当索引，不改正文？」说明含义需要解释，用户没有给出自己的定义。另一句针对框架类型：通用，12-16 01:04，用户：「而且我记得一个任务卡，后面skills就不分managed和referenced的了，referenced的删掉。」
- **为什么值得补：** 同一目录名在两个仓、两句用户原话里指不同东西。
- **不补的代价：** 后续安装外部 skill 时不知道放哪里；框架若执行「去掉 referenced」，可能连带影响公开脑这里的外部 skill。
- **处理结果：** 待你确认（已列为「下次做什么」第 3 条）。

### 3. Memory：主助手默认不亲自执行任务，当次明确授权除外

- **类型：** Memory
- **要沉淀的正文：** #697 已写好的 feedback 更新：「默认不亲自执行任务，执行类工作路由给对应的专职助手。只有用户在当次明确说由主助手自己做时，才自己动手，而且只限这一次。」
- **建议去处：** `.edges/memory/feedbacks/feedback_grok_bot_thinks_coding_agents_execute/INDEX.md`。
- **仓库依据：** #697（12-20 日复盘）仍 open；main 上仍是旧版 feedback。
- **对话依据：** 规则：Grok Bot，12-19 19:24，用户：「你永远不要亲自执行任务」。Grok Bot 19:24 回复「以后我只负责接单和路由给对应的专职助手，绝不再自己动手执行。」，19:25 回复已写进简介（转写截断）。当次授权例外：Grok Bot，12-20 01:45，用户：「你先起worktree一个草稿吧。这次你直接自己做掉就行，不用找别人。」此前 01:42 Grok Bot 曾说「仓库改动我按你之前的要求不自己动手，正文定稿后交给助手开 PR。」之后 Grok Bot 继续把任务转给专职助手（12-20 02:29 起多次）。
- **为什么值得补：** 正文已经写好，只差审阅合入；规则目前只落在主助手自己的简介里。
- **不补的代价：** main 上仍是旧版 feedback，看不到 12-19 之后的补充与例外；其他助手和流程读不到这条规则。
- **处理结果：** 待你确认（可随「下次做什么」第 1 条处理）。

### 4. Task：缺动作与完成标准的本周新卡

- **类型：** Task
- **要沉淀的正文：** 为以下卡补可检验的完成标准：公开脑 Orca 清理规则卡（#676，「没有写动作和完成标准」）、dream 节省注意力卡（#686，「动作与完成标准留待后续细化」）；框架「task 和 routine 都对应到运行日志」（#159，「以后由 grill 和 peng cheng 决定」）、Compose 登记卡（#162/#164，「完成标准待 grill-with-docs 补」）。
- **建议去处：** 各卡 `INDEX.md`。
- **仓库依据：** 上述 PR 与卡面原文。
- **对话依据：** Grok Bot，12-15 16:37，用户对 Orca 清理规则说「记录个优化方向」；Grok Bot，12-15 10:59，用户对 task 与 routine 日志卡说「后面慢慢grill」。用户没有要求补完成标准。
- **为什么值得补：** 与往期同类缺口重复，high 卡没有验收线。
- **不补的代价：** 看板继续只增不出（本周公开脑 `done` 仍为 16，框架 `done` 仍为 56）。
- **处理结果：** 待你确认。

### 5. Task：看板卡面收口（上期第 2 条）

- **类型：** Task
- **要沉淀的正文：** 拆仓卡与公开脑同名 `done` 卡的对应关系；`feedback_retro_comments_in_separate_file` 是否迁入公开脑；`11-27--…post-稿` 与 `11-24--AI-资讯内嵌阅读容器…` 两张卡是否仍有效。
- **建议去处：** 各卡 `INDEX.md`，或周复盘 `COMMENTS.md`。
- **仓库依据：** 见「上期行动逐条验收」第 2 条。
- **对话依据：** 窗内未见用户表态；只有 Grok Bot，12-20 17:10，用户问「自研 Chrome 侧边栏分屏阅读扩展任务 是啥时候创建的」，没有说是否仍有效。
- **为什么值得补：** 已连续多期结转。
- **不补的代价：** 看板上的过时卡继续误导后续开做的人。
- **处理结果：** 待你确认。

### 6. Skill：`edges-create-edges` 的去留（上期第 3 条）

- **类型：** Skill
- **要沉淀的正文：** 三选一的裁定（并入 `edges` 的 `references/`、单独成 skill、或取消）；若保留，写出「一句话 + 解释 + 参考资料」的 skill 正文并初始化 `edges/.edges`。
- **建议去处：** 卡 `tasks/backlog/2026-11-15--个人大脑根目录新建-edges存观点与判断并加-edges-create-edges-skill/INDEX.md`。
- **仓库依据：** 卡仍在 `backlog`，`edges/.edges` 不存在；本周 #665 已往 `edges/` 写入一条新判断。
- **对话依据：** 窗内用户没有提到这张卡。相关的只有记录员，12-14 00:49，用户：「这里面的观点我觉得有必要存到edges里」，随后 #665 入库；用户没有谈写入格式由哪个 skill 约束。
- **为什么值得补：** `edges/` 已开始写入新条目，但写入格式没有 skill 约束。
- **不补的代价：** 新条目格式各写各的，历史内容迁移也继续悬空。
- **处理结果：** 待你确认。

### 7. Note / COMMENTS.md：Deploy 失败的仓内结论（上期第 1 条）

- **类型：** Note / `COMMENTS.md` 或 workflow PR
- **要沉淀的正文：** 本周 3 个失败 run（`49331841042`、`49559268068`、`49563678493`）与中间两周 6 个失败 run，失败都在经 `ghproxy.net` 拉取的一步；在改 workflow 与书面保留现状之间二选一。
- **建议去处：** `.github/workflows/deploy.yml` 的 PR，或周复盘 `COMMENTS.md`。
- **仓库依据：** 见「CI」与上期行动第 1 条。
- **对话依据：** 检索 Deploy、deploy、ghproxy，窗内无命中。
- **为什么值得补：** 失败仍间歇出现，且从未有仓内结论。
- **不补的代价：** 下次变红仍要从零查日志。
- **处理结果：** 待你确认（已列为「下次做什么」第 2 条）。

### 8. Skill / Note：Edges 主动与自动触发时机（对话新挖）

- **类型：** Skill / Note
- **要沉淀的正文：** Edges 在什么情况下主动触发、什么情况下自动触发，以及这些时机怎样写进各 skill 的 description 和 AGENTS.md。方案页已有，推荐未定案。
- **建议去处：** 12-15 日复盘起草的卡「梳理 Edges 主动和自动触发时机…」（只在 open 的 #682 里）；定案后写进相关 skill 的 description 与 AGENTS.md。
- **依据：** Grok Bot，12-15 01:03，用户：「我觉得edges没有梳理好主动和自动触发时机，没有在skilk description 和agentsmd里体现好」（原话如此）；01:09「你觉得怎么整理比较合适？」；01:11「好的」。12-15 10:56 的选择卡被跳过，之后窗内未见用户定案。
- **为什么值得补：** 用户指出 skill description 和 AGENTS.md 没写清触发时机。
- **不补的代价：** 各助手触发行为继续不一致，相关卡一直停在未合入的日复盘 PR 里。
- **处理结果：** 待你确认。

### 9. Task / 设计：Agent 会话导出 Langfuse 的读写实现收进框架 edges-observe（对话新挖）

- **类型：** Task / 设计
- **要沉淀的正文：** 把 Agent 会话导出到 Langfuse 的完整实现（读和写两半）收进框架包，挂在 `edges-observe` 下面，并列出各种客户端的兼容方式。
- **建议去处：** 12-15 日复盘起草的卡「把 Agent 会话导出 Langfuse 的读写实现收进框架 edges-observe」（只在 open 的 #682 里）；框架 `edges-observe`。
- **依据：** Grok Bot，12-14 21:13，用户：「诶，export 不是在 edges skill 里么」「edges-observe」；21:14「为啥不放框架包。」「很多客户端是不是可以直接兼容掉」；21:16「读的那一部分也放进去，列出各种客户端的兼容方式不就好了🤔」；21:16「好」。Grok Bot 据此出了方案页（21:28）。12-15 10:56 的选择卡里有「决定 Langfuse 导出放进框架包的方案」，被跳过。修复 PR #670 仍 open。
- **为什么值得补：** 用户已经说出方向：放进框架包、读写都收、列客户端兼容方式。
- **不补的代价：** 导出实现继续分散在各接入方；同类 409 或静默失败再出现时仍要从各接入处查起。
- **处理结果：** 待你确认。

### 10. Routine / 规则：AI 资讯数据更新后自动合并上线（对话新挖）

- **类型：** Routine / 规则
- **要沉淀的正文：** AI 资讯数据仓更新后自动合并，并让网站随之更新的流程。
- **建议去处：** AI 资讯数据仓的流程说明；若作为 edges 通用规则，可记到对应 Project 的 note。
- **依据：** Grok Bot，12-18 15:09，用户在问本周 AI 资讯时得知数据仓合并批准卡过期未合，回复「合并」「以后自动合并」；15:13「现在data仓库更新后，网站更新的逻辑是啥」「安排吧」。助手随后在数据仓开了 PR 做跨仓触发。
- **为什么值得补：** 用户明确说了「以后自动合并」，这是一条长期规则；批准卡过期导致未合并，本周在周复盘和日复盘上也出现过。
- **不补的代价：** 以后数据仓更新仍可能卡在批准卡上，用户还要再问一次。
- **处理结果：** 待你确认（这属于数据仓流程，是否沉淀进 edges 由你定）。

### 11. Routine / 规则：日复盘不复盘闲聊类话题（对话新挖）

- **类型：** Routine / 规则
- **要沉淀的正文：** 日复盘跳过闲聊性质的讨论（用户当次点名的是 Browser use 实现方式和 P2P 加密聊天室两段）。
- **建议去处：** 日复盘例程定义，或日复盘的 memory。
- **依据：** Grok Bot，12-20 03:13，用户：「Browser use和P2P这个日复盘的时候就不要去复盘了。」Grok Bot 03:14 回复已给日复盘留言，当天日复盘跳过这两段。这是当次指令；是否上升为日复盘的通用规则，窗内没有用户说法。
- **为什么值得补：** 如果只是当次留言，下次日复盘可能又把同类闲聊收进来。
- **不补的代价：** 日复盘继续收录用户不想复盘的内容，用户需要反复纠正。
- **处理结果：** 待你确认。
