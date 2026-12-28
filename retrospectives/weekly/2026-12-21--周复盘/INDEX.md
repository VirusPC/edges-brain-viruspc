# 2026-12-21 周复盘

## 范围

时间窗：2026-12-21 00:00:00 至 2026-12-27 23:59:59（Asia/Shanghai；UTC 对照 `2026-12-20T16:00:00Z` 至 `2026-12-27T16:00:00Z`）。文中时间均已换算为 Asia/Shanghai。

**本次未读到 trace，依据仅来自会话与仓库。** 日复盘文件只作为仓库里的旁证引用，不替代用户原话。

**对话扫描覆盖：**

- 79 个助手全部覆盖：12 个在窗内有发言，67 个为空，0 个未翻完（没有分页没读完的助手）。
- 窗内共 1080 条消息，其中 358 条用户消息；253 条消息在转写里被截断，其中用户消息 7 条。被截断的消息只保留前 301 个字符，下文标「转写截断」，不补全。
- 本周新建 1 个助手：小红书公司助手（窗内 8 条消息，其中 3 条用户消息）。
- 有窗内发言的助手中，例如主助手 Grok Bot（288 条，其中 90 条用户消息）和「IT资产管理」（287 条，其中 92 条用户消息）。「周复盘」（11 条）、「全栈开发专家」（8 条）、「记录员」（1 条）窗内没有用户发言。
- 窗内另有若干敏感对话已按规则排除，不写入公开正文。

读过的规则与入口：

- 定义版本：公开脑默认分支 `main` commit [`5950c1aa`](https://github.com/VirusPC/edges-brain-viruspc/commit/5950c1aa621928c36f6530d4ddd863d9a443f38a) 上的 [weekly-retrospective/INDEX.md](https://github.com/VirusPC/edges-brain-viruspc/blob/5950c1aa621928c36f6530d4ddd863d9a443f38a/.edges/routines/weekly-retrospective/INDEX.md) 与同目录 [SKILL.md](https://github.com/VirusPC/edges-brain-viruspc/blob/5950c1aa621928c36f6530d4ddd863d9a443f38a/.edges/routines/weekly-retrospective/SKILL.md)。
- 正文结构：[retrospectives/weekly/README.md](https://github.com/VirusPC/edges-brain-viruspc/blob/main/retrospectives/weekly/README.md)。
- 入口：工作区根 [AGENTS.md](https://github.com/VirusPC/edges-workspace-viruspc/blob/main/AGENTS.md)、[.edges/compose/README.md](https://github.com/VirusPC/edges-workspace-viruspc/blob/main/.edges/compose/README.md)、[.gitmodules](https://github.com/VirusPC/edges-workspace-viruspc/blob/main/.gitmodules)（挂公开脑、私密脑、框架仓），以及公开脑根 [AGENTS.md](https://github.com/VirusPC/edges-brain-viruspc/blob/main/AGENTS.md)。
- 参照写法：上一篇已落仓周复盘 [2026-11-23 周复盘 INDEX.md](https://github.com/VirusPC/edges-brain-viruspc/blob/main/retrospectives/weekly/2026-11-23--%E5%91%A8%E5%A4%8D%E7%9B%98/INDEX.md)（[#636](https://github.com/VirusPC/edges-brain-viruspc/pull/636)）。

**此前几期周复盘的落仓状态：**

- 公开脑 `main` 的 `retrospectives/weekly/` 仍只有 2026-10-05 至 2026-11-23 八篇，加 README。
- **2026-11-30 期：** 定稿已交付，但没有开 PR，未落仓。对话依据：周复盘，12-21 08:26，助手：「11-30 期定稿 12-07 08:40 已发给你，但写入公开脑的批准卡过期无人应答，所以一直没落仓；要不要补开 PR 等你定。」（转写截断）；周复盘，12-21 08:31，助手：「另外 11-30 那期定稿还没进仓库，如果需要我一起补开 PR，直接说一声就行。」
- **2026-12-07 期：** 定稿已于 12-21 发出，公开脑 [PR #699](https://github.com/VirusPC/edges-brain-viruspc/pull/699) 于 12-21 08:28 打开，至今仍 open，未合入。对话依据：周复盘，12-21 08:29，助手：「2026-12-07 周复盘的公开脑 PR 已开好：[PR #699]……未自动合并」。
- **2026-12-14 期（上期）：** 定稿已于 12-21 发出，公开脑 [PR #700](https://github.com/VirusPC/edges-brain-viruspc/pull/700) 于 12-21 08:30 打开，至今仍 open，未合入。对话依据：周复盘，12-21 08:31，助手：「2026-12-14 周复盘的公开脑 PR 也开好了：[PR #700]……CI 已通过，未自动合并」。
- 用户是否问过这几期：用户消息里「周复盘」「11-30」「12-07」「12-14」「#699」「#700」均为 0 次；周复盘自己的聊天里窗内 11 条全是助手侧消息，没有用户回复。所以 11-30 期是否补开 PR、#699 与 #700 是否合入，都还没有用户表态。

仓库覆盖：

- 公开脑 `VirusPC/edges-brain-viruspc`：默认分支时间窗内 29 个 commit。窗内合入 13 个 PR：日复盘 11 个（#682、#684、#687、#689、#697、#698、#701、#702、#703、#705、#706），以及 #710、#712。窗内打开、至今仍 open 的有 #699、#700、#704、#707、#708、#709、#711。
- 框架仓 `VirusPC/edges`：时间窗内默认分支 0 个 commit，没有更新过的 PR。
- 工作区根 `VirusPC/edges-workspace-viruspc`：时间窗内默认分支 0 个 commit，没有更新过的 PR。
- 私密脑 `VirusPC/edges-brain-viruspc-private`：已读。时间窗内默认分支 7 个 commit；窗内合入 #33、#35、#36，窗内打开且仍 open 的有 #34、#37、#38。公开正文不写私密内容。
- Issue：四个仓在时间窗内没有非 PR 的 Issue 状态变化。
- 审阅：抽查的公开脑 PR 没有人工 review；评论是 CodeRabbit 自动摘要，不算人工审阅结论。

## 本该怎样

本周仓库内没有事先写下的显式周目标，不事后画靶。

上期（2026-12-14 周复盘，[brain#700](https://github.com/VirusPC/edges-brain-viruspc/pull/700)，尚未合入）「下次做什么」三条，均为复盘建议，不是用户已批承诺：

1. **处理积压的日复盘 PR，让已起草的卡和 feedback 进入 main 或明确不做。** 完成标准：#682、#684、#687、#689、#697 各自合入或关闭；12-15 日复盘的正文进入 main 或明确不收；随之带入的卡与 feedback 在 main 上可见，或在对应 PR 里写明不做的原因。
2. **Deploy 写成仓内结论，并二选一落地（结转）。** 完成标准：有 PR 改 `.github/workflows/deploy.yml` 并有连续成功证据；或在公开脑写入短说明 / 周复盘 `COMMENTS.md`，写明保留现状的决定并列出失败 run。
3. **定下外部 skill 放 `skills/referenced/` 还是 `skills/managed/`，并同步相关卡面。** 完成标准：在公开脑写明外部第三方 skill 的存放位置与 `skills/referenced/` 的含义，并写清它与框架「去掉 referenced」卡的关系；中央 skill 仓卡与该框架卡按这个决定更新或注明关系。

## 实际怎样

### 上期行动逐条验收

1. **积压日复盘 PR：部分做成。**
   - 仓库依据：[#682](https://github.com/VirusPC/edges-brain-viruspc/pull/682)、[#684](https://github.com/VirusPC/edges-brain-viruspc/pull/684)、[#687](https://github.com/VirusPC/edges-brain-viruspc/pull/687)、[#689](https://github.com/VirusPC/edges-brain-viruspc/pull/689)、[#697](https://github.com/VirusPC/edges-brain-viruspc/pull/697) 均在 12-26 17:02 至 17:04 以 merge commit 合入。随之进入 main 的有 4 张 backlog 卡：`.edges/tasks/backlog/2026-12-15--把-Agent-会话导出-Langfuse-的读写实现收进框架-edges-observe/`、`.edges/tasks/backlog/2026-12-15--梳理-Edges-主动和自动触发时机在-skill-description-和-AGENTSmd-里写清/`、`.edges/tasks/backlog/2026-12-17--按常用-skill-盘点把选定的-skill-装进中央-skill-仓/`、`.edges/tasks/backlog/2026-12-20--在公开大脑创建-bots-文件夹存放各种-bot-的定义文件/`，以及 feedback [`.edges/memory/feedbacks/feedback_grok_bot_thinks_coding_agents_execute/INDEX.md`](https://github.com/VirusPC/edges-brain-viruspc/blob/main/.edges/memory/feedbacks/feedback_grok_bot_thinks_coding_agents_execute/INDEX.md)。
   - 未完成部分：12-15 日复盘仍只在分支 `dream/daily-2026-12-15T05-16-00`，该分支上有 `.edges/dream/daily-conversation-deposit/2026-12-15T05-16-00+08-00/INDEX.md`；main 的日复盘目录从 12-14 直接到 12-16，没有 12-15；没有对应 PR，也没有「明确不收」的书面决定。
   - 对话依据：
     - 日复盘，12-26 16:56，用户：「最近的日复盘多久没合并了」。日复盘 16:57 回复：「公开脑已经 **11 天**没合并日复盘了，上一次合入的是 12-14 的 [#666]……私密脑则是 **13 天**……」（转写截断）。
     - 日复盘，12-26 16:57，用户：「有什么值得我关注的么」。
     - 日复盘，12-26 17:00，用户：「都合并吧，不要squash」。上下文：用户看完助手列出的积压重点后，要求把积压的日复盘全部合并，并指定不用 squash。日复盘 17:00 回复按时间顺序用普通 merge commit 合并 11 个公开日复盘 PR 和 2 个私密日复盘 PR。
     - 日复盘，12-26 17:07，助手：「13 个日复盘 PR 已全部用普通 merge commit 合入，均已核验为 `MERGED`（没有 squash 或 rebase，非日复盘 PR 均未动）。」（转写截断）。
     - 日复盘，12-26 17:15，用户：「还有没合并的？」日复盘 17:15 回复：「日复盘 PR 已经全部清零了。唯一还挂着的日复盘尾巴是 12-15 当天没开成 PR 的复盘正文，还在公开脑远端分支 `dream/daily-2026-12-15T05-16-00` 上（它带的两张任务卡已经随 `#682` 合进去了）。」（转写截断）。此后窗内没有用户对 12-15 日复盘表态。

2. **Deploy 写成仓内结论：没做成。**
   - 仓库依据：[`.github/workflows/deploy.yml`](https://github.com/VirusPC/edges-brain-viruspc/blob/main/.github/workflows/deploy.yml) 最近一次改动仍是 2026-10-20 的 [`da1be56a`](https://github.com/VirusPC/edges-brain-viruspc/commit/da1be56a)（#332）。公开脑里没有找到本周新增的 Deploy 说明；上期周复盘目录不在 main 上，也没有对应 `COMMENTS.md`。
   - 本周 Deploy 共 13 次：成功 8 次，cancelled 5 次；5 次取消都发生在 12-26 17:02 至 17:06 连续合并日复盘时，随后的 Deploy 成功。没有 conclusion 为 failure 的 run。这不等于写下了保留或修改的结论。
   - 对话依据：用户消息里「Deploy」「deploy」出现 0 次；窗内「Deploy」只出现在周复盘 12-21 08:26、08:28 的两条定稿摘要里（助手侧）。窗内未见用户谈到 Deploy 结论，也未见叫停、改口或排期。

3. **外部 skill 存放位置并同步卡面：没做成。**
   - 仓库依据：main 上 [skills/referenced/README.md](https://github.com/VirusPC/edges-brain-viruspc/blob/main/skills/referenced/README.md) 已有「用户指定把外部第三方 skill 放在 `skills/referenced/<name>/`」，但这句话来自 12-19 的提交，不是本周新决定，也没有写它与框架「去掉 referenced」卡的关系。中央 skill 仓卡 [按常用 skill 盘点把选定的 skill 装进中央 skill 仓](https://github.com/VirusPC/edges-brain-viruspc/blob/main/.edges/tasks/backlog/2026-12-17--按常用-skill-盘点把选定的-skill-装进中央-skill-仓/INDEX.md) 本周随 #684 进入 main，目标仍写「装进公开脑中央 skill 仓 `skills/managed/`」，状态 backlog，`edges-updated-at` 仍是 12-16。框架卡 [skills 只保留 managed 类型，去掉 referenced](https://github.com/VirusPC/edges/tree/main/.edges/projects/2026-09-09--edges-extensions/tasks/backlog/2026-12-13--skills-%E5%8F%AA%E4%BF%9D%E7%95%99-managed-%E7%B1%BB%E5%9E%8B%E5%8E%BB%E6%8E%89-referenced) 仍在 backlog（high）。仍开放的 [#704](https://github.com/VirusPC/edges-brain-viruspc/pull/704) 把 obra/superpowers 的 skill 装进 `skills/referenced/`，与 README 那句一致，但没有更新中央仓卡。
   - 对话依据：
     - 通用，12-25 00:26，用户：「我觉得我的个人大脑里，the reference的skills里面，需要再安装上Subagent driven Development 还有using Git worktree这两个。」00:30：「装进个人大脑，它的根目录下应该就有一个skills。」通用 00:33 回复：「已经装好了，PR 已提好等你审阅：[PR #704]……改动按个人大脑现有的 `skills/referenced/` 约定对齐了 `obra/superpowers` 的 `v7.1.0`……」（转写截断）。
     - 通用，12-25 00:48，用户：「是不是还要安装，finishing an development branch」；00:49 的选择卡结果是「两个一起补进 PR #704（finishing-a-development-branch + requesting-code-review）」。
     - Grok Bot，12-21 11:01，用户：「土豆姐，最近有几个skill我拿过来用了，有哪几个来着？」助手：「最近拿过来的外部 skill 都收在个人大脑 `skills/referenced/` 里，一共 13 个。」（转写截断）。
     - 用户消息里「managed」「中央」均为 0 次。用户本周继续把外部 skill 装进 referenced，但没有就存放位置口径或中央仓卡表态，也没有对 #704 说合并。日复盘 12-26 17:15 在未合并清单里列出 #704，用户此后没有回应。

### 本周仓库活动概览

- 12-26 17:02 至 17:06，公开脑连续合入 11 个日复盘 PR（见上）。其中 #698 至 #706 覆盖 12-21 至 12-26 的日复盘。
- 12-27 日复盘 [#709](https://github.com/VirusPC/edges-brain-viruspc/pull/709) 于 12-27 05:31 打开，至今仍 open，正文不在 main。
- 12-27 15:13 合入 [#710](https://github.com/VirusPC/edges-brain-viruspc/pull/710)：个人 SOP skill 加 `viruspc-` 前缀的约定写入根 AGENTS.md，新增两个个人 SOP skill，并开了一张约束 skill 复杂度的任务卡。
- 12-27 16:43 合入 [#712](https://github.com/VirusPC/edges-brain-viruspc/pull/712)：在 `viruspc-setup-new-machine-harness` 里写明安装和使用分开，以及正常使用时 Kimi / MiniMax 订阅只给自家 harness。
- 仍 open 的公开内容 PR：[#704](https://github.com/VirusPC/edges-brain-viruspc/pull/704)（12-25 00:32 打开，superpowers referenced skills）、[#707](https://github.com/VirusPC/edges-brain-viruspc/pull/707)（12-26 21:02 打开，效果预测与排序场景笔记）、[#708](https://github.com/VirusPC/edges-brain-viruspc/pull/708)（12-27 00:30 打开，Harness 架构研究 Project）、[#711](https://github.com/VirusPC/edges-brain-viruspc/pull/711)（12-27 15:23 打开，multi-harness research 默认最高思考强度）。更早的 #647、#667、#670、#688、#693 也仍 open。
- 框架仓与工作区根本周没有提交或 PR 活动。

### 本周沉淀：Memory / Skill / Task / Routine / Note / Project

**Memory**

- 已进 main：feedback `feedback_grok_bot_thinks_coding_agents_execute` 随 [#697](https://github.com/VirusPC/edges-brain-viruspc/pull/697) 在 12-26 17:04 进入 main，路径 `.edges/memory/feedbacks/feedback_grok_bot_thinks_coding_agents_execute/INDEX.md`。内容是主助手默认只判断、执行交给 coding agent，用户当次明确授权时除外。这条 feedback 起草于上周，本周才合入。
- 本周没有新建其他 memory。`.edges/memory` 最近一次提交是 12-19 的 12-20 日复盘提交（`93ef1af6`），上述 feedback 是随该日复盘合并进入的。
- 只开了卡、尚未写成 memory 的：无。
- 对话依据：窗内没有用户要求写入 edges memory。Grok Bot 12-24 有「团队记忆里记住……」的要求，那是公司团队记忆，不是 edges memory，不作依据。

**Skill**

已进 main：

- 新增 [skills/managed/viruspc-research-multi-harness/SKILL.md](https://github.com/VirusPC/edges-brain-viruspc/blob/main/skills/managed/viruspc-research-multi-harness/SKILL.md)（#710）。正文要求用 Mac mini 上当前已登录的所有 harness 分别做 deep research，保留各原文再写汇总。对话依据：IT资产管理，12-27 14:46，用户：「再补充一个 viruspc-research-multi-harness skill。很简单，就是利用Mac mini上登录的所有harness来做deep research，保留所所有research原文的同时，再进行汇总。」
- 新增并多次补全 [skills/managed/viruspc-setup-new-machine-harness/SKILL.md](https://github.com/VirusPC/edges-brain-viruspc/blob/main/skills/managed/viruspc-setup-new-machine-harness/SKILL.md)（#710 及随后提交 `d6afa85e`、`352ebedb`、`5353b9eb`，再由 #712 补上安装与使用分开）。正文按三档写源码、CLI、客户端，并区分「正常使用的」与「先不用、只保留安装的」。对话依据：
  - IT资产管理，12-27 14:32，用户：「我觉得对于新机安装哪些Harness，并且登录配置环境啥的，整个过程总结一个个人Skill吧。」14:33：「停」。14:50，用户：「诶，是不是少了一个skill？」助手指出少的是 14:32 提过、14:33 叫停的那个；用户：「是」。
  - 12-27 14:52，用户：「Harness列表也没有给出呀。」「以及模型选择。」「你漏了很多」。14:54：「不用具体的模型，就说是最新就行。」14:55：「模型厂商还是要写，我是说不用写详细版本号。」
  - 12-27 15:03，用户：「Skill完善下吧。应该包括源码、 CLI和客户端。以及，我记得还区分过优先级。好像一共有三档，For学习目的就分了两档，最后一档是其他安装」。
  - 12-27 15:12，用户：「没问题，合并吧。」助手 15:13 回报 #710 已合并。
- 根 [AGENTS.md](https://github.com/VirusPC/edges-brain-viruspc/blob/main/AGENTS.md) 新增：「偏个人 SOP、别人用着没啥意义的 skill，名字加 `viruspc-` 前缀；这类 skill 尽量简单，重点写目标而不是过程，不要过度约束。」对话依据：IT资产管理，12-27 14:37，用户：「这种偏个人sop的别人用着没啥意义的skill，都加上viruspc前缀。然后这种尽量简单，重点是目标而非过程，不要过度约束。个人大脑agents.md也写一下。」
- #712 写入的规则：安装和使用分开；正常使用时 Kimi 订阅只给 Kimi Code，MiniMax 订阅只给 MiniMax Code；已登录的不用特意退出。对话依据：
  - IT资产管理，12-27 16:19，用户：「正常使用的话，Kimi还有Minimax的订阅还是只自己用吧，其他没订阅的先不用了」「Skills里面也写清楚」「安装也不一定用是吧？」「安装和使用是区分开的。」「安装只是说明我后面如果想用的话可以用到。」这取代了当天较早的安排：13:59 用户曾说「我想Open Code还有pi也都用Kimi的Key吧。」
  - 12-27 16:39，用户：「使用时标注好使用哪一些，我没看到你标注。」「登录就登录了，无所谓，不用就行」。16:41：「Orca好像不用。它本身就是个纯调度的东西。」助手随后把 Orca 从「正常使用的」清单移除，只留在第三档安装清单。
  - 12-27 16:43，用户：「合并吧」。助手 16:44 回报 #712 已合并。

只开了 PR、尚未进 main：

- [#704](https://github.com/VirusPC/edges-brain-viruspc/pull/704) 向 `skills/referenced/` 增加 obra/superpowers 的 `subagent-driven-development`、`using-git-worktrees`、`finishing-a-development-branch`、`requesting-code-review`。对话依据见上期行动第 3 条。
- [#711](https://github.com/VirusPC/edges-brain-viruspc/pull/711) 给 `viruspc-research-multi-harness` 加一句「参与研究的每个 harness 都用它自己支持的最高思考强度来跑」。对话依据：IT资产管理，12-27 15:21，用户：「Research的时候是不是最好开启最大的思考强度？」15:22：「Skill里面写清楚，都改成最高档重跑。」助手 15:23 回报已提 #711、还没合并；窗内未见用户对 #711 说合并。

**Task**

已进 main 的 backlog 卡：

- 上周起草、本周随积压日复盘合入：Langfuse 读写收进 edges-observe（#682）、梳理主动和自动触发时机（#682）、中央 skill 仓（#684）、公开大脑 bots 文件夹（#697）。
- 本周新开并已合入：[在 minigtr 和 4070ts-win11 上补装 Orca](https://github.com/VirusPC/edges-brain-viruspc/blob/main/.edges/tasks/backlog/2026-12-22--在-minigtr-和-4070ts-win11-上补装-Orca/INDEX.md)（[#701](https://github.com/VirusPC/edges-brain-viruspc/pull/701)），状态 backlog。卡面仍写两台因连接或离线未装。对话依据：IT资产管理，12-21 20:31，用户：「mac mini 和 minigtr 和 win7 上都安装 orca」；12-25 08:04：「minigtr和win我都希望同样配一下」。之后的进展见「建议补充内容清单」第 5 条。
- 本周新开并已合入：[配置 ai-news-data 的 PAGES_DISPATCH_TOKEN 并合并 ai-news-data#37](https://github.com/VirusPC/edges-brain-viruspc/blob/main/.edges/tasks/backlog/2026-12-22--配置-ai-news-data-的-PAGESDISPATCHTOKEN-并合并-ai-news-data37让数据仓合并后自动重建站点/INDEX.md)（[#702](https://github.com/VirusPC/edges-brain-viruspc/pull/702)），状态 backlog。[ai-news-data#37](https://github.com/VirusPC/ai-news-data/pull/37) 至今仍 open。对话依据：Grok Bot，12-22 16:55，助手主动提醒该 PR 还开着；用户 19:23 只问「背景是啥」，没有决定。
- 本周新开并已合入：[参考个人 SOP skill 约定，整体约束受控 skill 的复杂度](https://github.com/VirusPC/edges-brain-viruspc/blob/main/.edges/tasks/backlog/2026-12-27--参考个人-SOP-skill-约定整体约束受控-skill-的复杂度/INDEX.md)（#710），状态 backlog。卡面写「具体怎么约束、约束到什么程度，对话里没有展开，留给之后再定」。对话依据：IT资产管理，12-27 14:37，用户：「btw，记录task，参考以上，整体约束受控skill的复杂度。」

只开了卡、尚未进 main：

- [#709](https://github.com/VirusPC/edges-brain-viruspc/pull/709) 的 `tasks/backlog/2026-12-26--在-Mac-mini-上建立-Harness-架构研究工作区并安装八个-Harness/`，状态 backlog，卡面写「窗口内没有完成回报」。对话依据：IT资产管理，12-27 00:25，用户：「同时，mac mini里起一个工作区文件夹，里面安装好刚刚说的这些Harness。」
- [#708](https://github.com/VirusPC/edges-brain-viruspc/pull/708) 在新 Project 下开了 5 张 backlog：深入拆解 Pi、深入拆解 Codex、深入拆解 dsh、勘察第二梯队、汇总八个 Harness 的架构横向对比。
- 窗后打开的 [#713](https://github.com/VirusPC/edges-brain-viruspc/pull/713)（12-28 05:27）带入 `tasks/backlog/2026-12-27--补详细八个-Harness-上下文构成与提示词缓存的可视化/`，只作旁证。

看板状态：main 上 `.edges/tasks` 的 backlog 39 张，in_progress 仍只有 `2026-10-31--AI资讯工作流改为-RSS-并优化数据格式与-token-对比`，done 仍只有 `2026-10-25--收口周复盘-PR-370统一-READMEskill-文案后合入`。本周看到的是新增 backlog，没有卡从 backlog 移到 in_progress 或 done。

**Routine**

- 无。`.edges/routines` 最近一次提交是 2026-12-13。
- 对话依据：窗内没有用户要求新建或修改例程。记录员 12-21 09:39 的工作盘残留检查是例程自动提醒，无用户发言。

**Note**

- 已进 main：[projects/2026-12-15--ai-工作流与最佳实践/notes/2026-12-21--玉伯记录启师傅-ai-客厅两周年活动/INDEX.md](https://github.com/VirusPC/edges-brain-viruspc/blob/main/projects/2026-12-15--ai-工作流与最佳实践/notes/2026-12-21--玉伯记录启师傅-ai-客厅两周年活动/INDEX.md)，提交 [`40387095`](https://github.com/VirusPC/edges-brain-viruspc/commit/40387095)（12-22 05:21），随 #701 在 12-26 合入。对话依据：Grok Bot，12-21 12:32，用户经 X 提及发起请求（转写截断）；Grok Bot 12:33 转述来由是要求「与我个人大脑中的事情们关联下，给出建议，沉淀笔记」（转写截断）。全栈开发专家 12-21 12:36 记录推送笔记分支的批准卡「expired without an answer」。Grok Bot，12-22 08:12，助手：「昨天答应给你的玉伯「启师傅 AI 客厅两周年」笔记，已经放进公开脑的 [PR #701]……昨天只在本机提交了，没有开 PR，今天早上的日复盘顺手把它提了上去。」
- 只开了 PR、尚未进 main：
  - [#707](https://github.com/VirusPC/edges-brain-viruspc/pull/707) 新增 `notes/2026-12-26--效果预测与排序场景小模型后训练-vs-通用大模型-rag/INDEX.md`。
  - [#708](https://github.com/VirusPC/edges-brain-viruspc/pull/708) 在 Harness 架构研究 Project 下新增多篇笔记，包括总览、八个学习目标的上下文构成与提示词缓存汇总，以及 Codex、Antigravity CLI、Droid 三份调研原文。

**Project**

- main 上本周没有新建 Project。`projects/` 时间窗内只有上述玉伯笔记的提交。
- 只开了 PR、尚未进 main：[#708](https://github.com/VirusPC/edges-brain-viruspc/pull/708) 新建 `projects/2026-12-27--harness-架构研究/`。对话依据：IT资产管理，12-27 00:25，用户：「pi，codex，dsh 为第一梯队重点 opencode，kimi code，zcode，minimax code，step code 为第二梯队终点 研究这些harness 吧。 启动一个公开大脑 project」。助手 00:30 回报 #708 已开、未合并。窗内用户没有对 #708 说合并。
- 私密脑本周另有 Project 活动，已读，只记私密脑 #36（12-26 17:17 合入）。

### CI

- 公开脑时间窗内 20 次 workflow run。Deploy 13 次：成功 8，cancelled 5（见上期行动第 2 条）。Pages site 7 次：成功 6，cancelled 1（#707 的 pull_request 检查）。没有 conclusion 为 failure 的 run。
- 框架仓、工作区根、私密脑时间窗内没有 workflow run。

## 为什么

- **积压日复盘是用户主动问起后一次清掉的，12-15 那篇没有 PR 可合。** 日复盘，12-26 16:56，用户先问「最近的日复盘多久没合并了」，17:00 说「都合并吧，不要squash」。12-15 日复盘只在分支上，没有 PR，所以不在这批合并里；助手 17:15 告知后，用户没有回应收还是不收。
- **Deploy 结论和外部 skill 存放口径本周没有被接着做。** 可能因为本周对话和仓库的主线在 Harness 安装与架构研究、个人 SOP skill 和日复盘入库上；两条涉及的文件本周都没有提交，窗内用户也没有谈到它们。找不到更直接的原因。
- **用户要求写进仓库的规则，大多当天就落了仓。** 个人 SOP 前缀约定、两个 `viruspc-` skill、安装与使用分开、订阅只给自家 harness，都在 12-27 当天按用户「合并吧」合入（#710、#712）。同一天提出的最高思考强度（#711）和 Harness 架构研究 Project（#708）仍 open，窗内没有用户对这两个 PR 说合并。
- **该保持的：**
  - 用户对 skill 写法的纠正被逐条落实：12-27 14:52「你漏了很多」之后补了 harness 列表和模型厂商；15:00「因为其实还是不同的东西」之后，skill 写明「源码、CLI 和客户端是三样不同的东西，要分开准备、分开核对」；16:39「使用时标注好使用哪一些」之后补了两份使用清单。
  - 日复盘按用户指定用普通 merge commit 合并，没有 squash。

## 下次做什么

（至多 3 条；均为本期复盘建议，不是用户已批承诺。）

1. **给 12-15 日复盘一个收口：进入 main，或书面写明不收。**
   - **来源：** 上期第 1 条未完成部分。分支 `dream/daily-2026-12-15T05-16-00` 仍有该日复盘正文，main 没有，也没有对应 PR；日复盘 12-26 17:15 已告知用户，用户没有表态。
   - **完成标准：** 该正文出现在 main 的 `.edges/dream/daily-conversation-deposit/`，或在对应说明里写明不收的原因。
2. **把外部 skill 的存放决定同步到中央 skill 仓卡，并写清与框架「去掉 referenced」卡的关系（结转）。**
   - **来源：** 上期第 3 条。referenced README 已有存放位置那句；中央仓卡已进 main，仍写装进 `skills/managed/`；#704 仍 open 且继续往 referenced 装。
   - **完成标准：** 中央 skill 仓卡按已写下的存放位置更新或注明关系，并写清它与框架「去掉 referenced」卡的关系；#704 合入或关闭。
3. **Deploy 写成仓内结论，并二选一落地（结转）。**
   - **来源：** 上期第 2 条。本周 `deploy.yml` 未改，也没有找到保留现状的书面结论。本周 Deploy 没有 failure，不能据此写成已经决定保留。
   - **完成标准：** 有 PR 改 `.github/workflows/deploy.yml` 并有连续成功证据；或在公开脑写入短说明 / 周复盘 `COMMENTS.md`，写明保留现状的决定。

## 展望

以下是本周会话和仓库里已经冒出、但还没收成可执行路线的方向。不重复「下次做什么」里的结转项，也不把已开卡或开放 PR 写成已做成。

1. **Harness 架构研究：项目还在开放 PR 里，研究还要更详细、更多可视化。**
   - **依据：** IT资产管理，12-27 00:13，用户：「如果是出于学习架构的目的，选哪10个比较好？OpenClaw的话，我理解它的架构有点臃肿膨胀，无法管控啊。很多人都已经是处于批判态度了，不太适合直接学习代码架构。」00:25 用户定下两个梯队并要求「启动一个公开大脑 project」。#708 建了 Project、笔记和 5 张拆解卡，至今仍 open。12-27 15:13 用户要求用 multi harness skill 做上下文构成与提示词缓存的 deep research，15:15「结果放到708里就行。」助手 16:09 回报：「里面有三份完整原文，分别来自 Codex、Antigravity CLI 和 Droid，另外有一份汇总。」（转写截断）；此前 15:36 至 16:07 助手多次报告部分 harness 因订阅额度或账户额度不足没有跑完。之后用户继续要求：16:44「Deep Research的结论可以给我讲一下或者可视化一下吗？」；16:49「看起来好像不够详细呢。」；18:19「感觉很多元素没详细指出。例如：Memory、时间戳、AGENTS.md、skills 等，我想再详细些。」「另外，多可视化」；18:20「还有图片&音频&视频&pdf 引用啥的上下文元素」。助手 18:51 回报扩充版已发布，把上下文拆成 18 类元素（转写截断）。窗后的 #713 记了一张「补详细八个 Harness 上下文构成与提示词缓存的可视化」卡，仍在 open PR 里。
   - **与「下次做什么」的区别：** 这是已经开工、但项目和研究正文还没进 main 的学习方向；「下次做什么」处理的是旧账收口。
2. **受控 skill 的复杂度怎么约束，还没有写成规则。**
   - **依据：** IT资产管理，12-27 14:37，用户：「btw，记录task，参考以上，整体约束受控skill的复杂度。」#710 合入的任务卡写明「具体怎么约束、约束到什么程度，对话里没有展开，留给之后再定」。AGENTS.md 只约束了个人 SOP skill 的前缀和写法。相关背景：Grok Bot，12-21 11:19，用户：「记得前段时间，土豆姐说，不应该添加对模型行为的约束，甚至说agent md应该删掉。」助手核对后说对方没有说要把 AGENTS.md 整个删掉（转写截断）。用户只是回忆，没有据此提出要改规则。
   - **与「下次做什么」的区别：** 这是本周新冒出、尚未收成可执行规则的方向，不是结转项。
3. **多 harness 调研的默认思考强度还没进 main。**
   - **依据：** IT资产管理，12-27 15:22，用户：「Skill里面写清楚，都改成最高档重跑。」#711 已写好这句，至今仍 open。
   - **与「下次做什么」的区别：** 这是研究方法上的新约定，只差合入；与三条收口项不是同一件事。

## 建议补充内容清单

以下列仓库和对话里能找到依据、且尚未写成模块正文或卡面状态与事实不一致的内容。已经开出且卡面写全的任务不重复抬。处理结果均为待你确认。

### 1. Task 状态：Mac mini Harness 研究工作区安装卡仍在开放 PR 的 backlog

- **类型：** Task
- **要沉淀的正文：** 若确认安装已完成，把该卡状态改为 done，或在卡内写明完成证据（工作区、8 个的源码与 CLI）；若认为还要补桌面客户端，在卡内写明。
- **建议去处：** `tasks/backlog/2026-12-26--在-Mac-mini-上建立-Harness-架构研究工作区并安装八个-Harness/INDEX.md`，目前只在 [#709](https://github.com/VirusPC/edges-brain-viruspc/pull/709)。
- **仓库依据：** 卡面写「窗口内没有完成回报」；完成标准是工作区存在、八个 Harness 都已安装或写明未装原因、开源项目浅克隆源码可对照，没有写桌面客户端。[viruspc-setup-new-machine-harness](https://github.com/VirusPC/edges-brain-viruspc/blob/main/skills/managed/viruspc-setup-new-machine-harness/SKILL.md) 写「下面以 Mac mini 上 2026-12-27 已经装好的这一套为准」，学习工作区是 `~/harness-study`。
- **对话依据：** IT资产管理，12-27 00:46，助手：「Mac mini 上的 8 个 Harness 已经全部装好并验证通过，工作区在 `~/harness-study`……」（转写截断）。12-27 14:59，用户：「之前说的学习用的都安装上了吗？」助手：「学习用的 8 个都装上了，skill 里也都写了。」（转写截断）。15:00，用户：「我是说源码和应用都装了吗？」「因为其实还是不同的东西。」助手 15:01：「没有都齐。8 个的源码和命令行程序都在 Mac mini 上，但桌面应用只装了其中 4 个。」（转写截断）。用户没有说这张卡完成。
- **为什么值得补：** 卡面和已合入 skill、对话回报对同一件事的完成状态不一致。
- **不补的代价：** 安装事项会继续以 backlog 出现在后续复盘里，或者被误当成还没开始。
- **处理结果：** 待你确认。本次没有核对机器本身。

### 2. Task / 规则：中央 skill 仓卡仍指向 `skills/managed/`

- **类型：** Task / 规则
- **要沉淀的正文：** 外部第三方 skill 放在 `skills/referenced/` 的约定，与中央 skill 仓卡「装进 `skills/managed/`」之间的关系。
- **建议去处：** 更新 `.edges/tasks/backlog/2026-12-17--按常用-skill-盘点把选定的-skill-装进中央-skill-仓/INDEX.md`，或在卡内注明与 referenced 约定的关系。
- **仓库依据：** 上期第 3 条；中央仓卡目标原文；[skills/referenced/README.md](https://github.com/VirusPC/edges-brain-viruspc/blob/main/skills/referenced/README.md) 的存放位置句；开放的 #704。
- **对话依据：** 用户消息里「managed」「中央」均为 0 次；相关的只有 12-25 用户要求装进 reference skills。窗内没有用户要求改中央仓卡。
- **为什么值得补：** 两处文字会让后续安装走不同目录。
- **不补的代价：** 下次按中央仓卡安装时，可能再次装进 managed，和 referenced 约定冲突。
- **处理结果：** 待你确认。这是上期已提出、本周仍未改的缺口，不是新模块（已列为「下次做什么」第 2 条）。

### 3. 日复盘正文：2026-12-15 日复盘仍未进 main

- **类型：** 日复盘正文
- **要沉淀的正文：** 12-15 日复盘正文，目前只在分支上。
- **建议去处：** `.edges/dream/daily-conversation-deposit/2026-12-15T05-16-00+08-00/INDEX.md`，或书面记录不收。
- **仓库依据：** 上期第 1 条；分支 `dream/daily-2026-12-15T05-16-00`；main 目录缺 12-15；没有对应 PR。
- **对话依据：** 日复盘，12-26 17:15，助手告知用户 12-15 正文仍在分支上（转写截断），用户之后没有表态。
- **为什么值得补：** 日复盘序列缺一天，后续按目录核对会以为那天没有复盘。
- **不补的代价：** 这一天的沉淀记录继续只存在于未合并分支。
- **处理结果：** 待你确认（已列为「下次做什么」第 1 条）。

### 4. Skill：第三档安装清单是否补 Grok Bot（对话新挖）

- **类型：** Skill
- **要沉淀的正文：** 如果用户当时的意思包含 Grok Bot，在 `viruspc-setup-new-machine-harness` 第三档补上 Grok Bot，并写明它要装的形态。
- **建议去处：** `skills/managed/viruspc-setup-new-machine-harness/SKILL.md` 第三档。
- **对话依据：** IT资产管理，12-27 15:19，用户：「哦，突然想到还少了一个cursor」；15:20：「参与写研究」「cursor和grok bot」「就是把它放到第三档，写进skill里。」助手 15:21：「skill 的第三档里其实已经有 Cursor 了……Grok Bot 不在这份 skill 里。你说的「放到第三档」，是要把 Grok Bot 补进去吗？」此后窗内没有用户回答。main 上第三档现有 Amp、Droid、Antigravity CLI、Cursor、Orca、Claude、Gemini CLI，没有 Grok Bot。
- **为什么值得补：** 「它」指 Cursor 还是也指 Grok Bot 没有定，追问悬着。
- **不补的代价：** 第三档清单可能和用户当时的意思不一致，下次按 skill 装新机时会漏掉。
- **处理结果：** 待你确认。

### 5. Task 状态：Orca 补装卡仍写两台都未装（对话新挖）

- **类型：** Task
- **要沉淀的正文：** 按实际进展更新卡面：其中一台 Linux 机器已装好；另一台 Windows 机器上 Orca 已在运行，但后续配对没有在窗内完成。是否算完成，按卡面完成标准「已安装，并能查到版本」判断。
- **建议去处：** `.edges/tasks/backlog/2026-12-22--在-minigtr-和-4070ts-win11-上补装-Orca/INDEX.md`。
- **仓库依据：** 卡面 description 仍写「minigtr 与 4070ts-win11 因连接或离线未装上」，状态 backlog，`edges-updated-at` 为 12-21。
- **对话依据：** IT资产管理，12-26 20:28，助手：「**minigtr 已经全部配好了**……（Orca 1.4.323，无界面后台运行……）」（转写截断）。12-26 21:18，助手报告另一台 Windows 机器上「已经跑起来的 Orca」没有受影响，但配对还需要用户在那台机器本机操作。窗内没有看到这台 Windows 机器配对完成的回报，用户也没有说这张卡完成。
- **为什么值得补：** 卡面停在 12-21 的状态，和 12-26 的进展不一致。
- **不补的代价：** 后续会把已经装好的那台再当成待装，剩下的那一步也不清楚卡在哪里。
- **处理结果：** 待你确认。

### 6. Skill：多 harness 研究前先确认各 harness 能否跑完（对话新挖）

- **类型：** Skill
- **要沉淀的正文：** 用 `viruspc-research-multi-harness` 做研究前，先确认参与的 harness 已登录、有可用额度、有可非交互运行的入口；跑不完的在汇总里写明原因。
- **建议去处：** `skills/managed/viruspc-research-multi-harness/SKILL.md`。
- **对话依据：** IT资产管理，12-27 15:36 至 16:07，助手多次报告 Pi、MiniMax Code、dsh、OpenCode、Kimi Code、Amp 因额度不足没有跑完；16:09 报告「Cursor 和 Grok Bot 没有写出原文」，原因分别是当时 `cursor-agent` 未登录、Grok Bot 没有可非交互跑研究的命令行入口（转写截断）。最终只有三份完整原文进 #708。用户 16:19 随后定了订阅只给自家 harness 的规则，已写进 setup skill；用户没有提出要把研究前检查写进 research skill。
- **为什么值得补：** skill 要求「当前已登录的所有 harness」分别研究并保留原文，但这次多数参与者没有产出完整原文，汇总只能基于三份。
- **不补的代价：** 下次研究可能再次因额度或登录问题只拿到部分原文，用户要事后再追问哪些没跑完。
- **处理结果：** 待你确认（这是从执行结果里挖出的候选，不是用户要求）。

### 7. 上期建议补充里仍未处理的旧项

- **类型：** Skill / Task
- **要沉淀的正文：** 周检自动清理 3 个月以上未活动 worktree 的规则（[#667](https://github.com/VirusPC/edges-brain-viruspc/pull/667)）；看板卡面收口；`edges-create-edges` 的去留。
- **建议去处：** 见上期（12-14 周复盘）「建议补充内容清单」第 1、5、6 条。
- **仓库依据：** #667 至今仍 open，main 上 `skills/managed/agent-workspace-cleanup/SKILL.md` 仍写「不要自动删」；`edges-create-edges` 卡仍在 `tasks/backlog/`，`edges-updated-at` 仍是 11-15。
- **对话依据：** 窗内用户没有提到这三项。
- **为什么值得补：** 这三项已连续多期没有结论。
- **不补的代价：** 规则和卡面继续停在旧状态，后续复盘还会重复列出。
- **处理结果：** 待你确认。
