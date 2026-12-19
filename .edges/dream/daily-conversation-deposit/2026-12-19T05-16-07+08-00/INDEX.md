# 2026-12-19 日复盘

## 范围

- 时间窗：2026-12-18 05:22:43 至 2026-12-19 05:16:07（Asia/Shanghai）。from 接上一窗（2026-12-18 日复盘）的 to，to 取本次运行开始时刻。
- 入口与 Skill 来自 VirusPC/edges-brain-viruspc 默认分支 main，commit `a780d7e2d850d4d642f9e1cc72ba403a647ea413`（`.edges/routines/daily-conversation-deposit/` 的 INDEX.md + SKILL.md，同一 commit）；edges-dream、edges-observe 用已发布的 `@viruspc/edges` 0.9.0。入口是 Compose 工作区根 VirusPC/edges-workspace-viruspc，先读它的根 AGENTS.md，去向按公开脑根 AGENTS.md 判断。
- 本次运行开始时刻：2026-12-19T05:16:07+08:00（定时触发）。当日复盘写入路径：`.edges/dream/daily-conversation-deposit/2026-12-19T05-16-07+08-00/INDEX.md`。
- Langfuse：运行环境只有公私钥、没有地址变量，本次在同一 shell 载入本机已有的 Langfuse 地址配置后再拉取。经 edges-observe 拉取成功，`status=ok`，共 89 条根级 observation，1 页拉完：`Grok Bot Turn` 86 条、`Cursor Turn` 1 条、`Codex Turn` 1 条，另有 1 条是 Langfuse 评测器运行记录（`Execute evaluator: user_disagreement_llm`），不是对话，只计入覆盖。按 `Codex Subagent Turn` 补拉为 0 条，按 `Grok Bot Turn`、`Cursor Turn`、`Codex Turn` 补拉没有新增。落盘 `~/.local/share/edges/observe/langfuse/2026-12-19T05-17-22+08-00/`（含 `pull.json`），往期拉取目录未改动。地址、密钥、原始 transcript 与 Langfuse 原始 payload 都不入库。
- 扫描局限：对话中助手提到 2026-12-18 21:12 前后有一次每小时 Langfuse 会话导出失败，部分 turn 当时没写进去。本次拉取到的对话最早在 2026-12-18 05:25，最晚在 2026-12-18 22:00（Asia/Shanghai）；22:00 之后到窗口结束没有读到任何 turn，这段是否有对话无法从本次落盘判断。
- 覆盖：对话类 88 条。其中 18 条没有 assistant 正文：2 条是 05:27、05:28 的日复盘回报；15:51 的 3 条是其它助手交回的评审原文，正文在输入里；其余是用户连续追问、同一轮回复落在相邻 turn 的情况，按相邻回复理解。1 条 Cursor turn 没有用户输入，只有助手回复。
- 读到的助手：Grok Bot 主助手「Grok Bot」77 条；日复盘 4 条；「AI最佳实践」「全栈开发专家」「Agent开发面试官」「诤友」「IT资产管理」各 1 条；Cursor 云端 Agent 1 条（#687 检查结果回报）；本机 Codex（设备 macbookpro-w）1 条，是经聊天入口接入的工作项目只读查询。
- 上篇状态：2026-12-18 日复盘（目录 `2026-12-18T05-22-43+08-00`）在仍开放的 [brain#687](https://github.com/VirusPC/edges-brain-viruspc/pull/687)，2026-12-17 日复盘在仍开放的 [brain#684](https://github.com/VirusPC/edges-brain-viruspc/pull/684)，2026-12-16 日复盘在仍开放的 [brain#682](https://github.com/VirusPC/edges-brain-viruspc/pull/682)。这几篇里的任务卡尚未进 main，本篇不重复。
- 去重核对：公开脑仍开放 [brain#688](https://github.com/VirusPC/edges-brain-viruspc/pull/688)（新建 ai-news Project，记录 7 个 Agent 对 AI 资讯站的评审原文与综合总结）、[brain#687](https://github.com/VirusPC/edges-brain-viruspc/pull/687)、[brain#684](https://github.com/VirusPC/edges-brain-viruspc/pull/684)、[brain#682](https://github.com/VirusPC/edges-brain-viruspc/pull/682)、[brain#670](https://github.com/VirusPC/edges-brain-viruspc/pull/670)（Grok Bot Langfuse 导出 409 修复）、[brain#667](https://github.com/VirusPC/edges-brain-viruspc/pull/667)（周检自动清理超过 3 个月没活动的干净 worktree）、[brain#647](https://github.com/VirusPC/edges-brain-viruspc/pull/647)（harness-runtime-internals 教学主题）；另有数据仓仍开放的 [ai-news-data#37](https://github.com/VirusPC/ai-news-data/pull/37)（main 校验通过后自动触发站点仓重建）。私密脑没有开放 PR。窗口内公开脑和私密脑的 main 都没有新的合并；数据仓 ai-news-data#36（2026-12-18 期）在窗口内合并。

## 建议补充内容清单

- 公开脑：本次没有新的公开候选落成文件，本 PR 只含当日复盘 INDEX.md。
- 私密脑：有 1 条私人内容已在 edges-brain-viruspc-private 开 PR：[edges-brain-viruspc-private#33](https://github.com/VirusPC/edges-brain-viruspc-private/pull/33)。
- 已由对话直接落库或已有 PR，不重复：7 个 Agent 对 AI 资讯站用户需求与宣传切入点的评审原文和综合总结（用户 2026-12-18 15:56 要求记录到 ai-news Project，已开 [brain#688](https://github.com/VirusPC/edges-brain-viruspc/pull/688)，尚未合并）；ai-news-data 更新后自动触发站点重建（用户 2026-12-18 15:13 说「安排吧」，已开 [ai-news-data#37](https://github.com/VirusPC/ai-news-data/pull/37)，尚未合并，合并前需配置跨仓触发用的 secret）。
- 不做：「以后自动合并」（2026-12-18 15:09）。这句话是在 2026-12-18 期周报数据 PR 卡在批准环节、没能自动合的背景下说的，助手回复说会把以后自动合并的放行规则提给用户确认，之后没有看到确认结果；它指的是这一类周报 PR 还是所有 PR，对话里没有说清，也不宜直接改动已有记忆「合 PR 须经用户审」。
- 不做：JSAUX FlipGo 扩展屏接了电源仍电压不稳、自动断开，MacBook 也有独立充电器。助手给了排查方向，原因在对话里没有定下来，用户之后没有继续，背景只够记现象、不够写成结论。
- 不做：AI 资讯站的宣传语、「分优势点」、本周 AI 资讯为什么没上线、数据仓更新后网站怎么更新。宣传语是一次性交付；评审结论已进 brain#688；站点更新逻辑的后续已由 ai-news-data#37 承接。
- 不做：APC UPS 红绿灯交替、长鸣的排查。用户说明把另一台 UPS 挂到了这台上，重启两台主机后不再响；这是一次家庭设备故障处理，涉及家庭设备细节，没有形成要入库的后续约定。
- 不做：Windows 台式机离线、远程连接、配置免密 SSH 与局域网 SSH 放行。一次性运维操作，助手最后已报告打通；剩下在 Windows 上重新登录 Grok Bot 需要用户本人上机或远程桌面处理，没有形成大脑里的待办。
- 不做：在电脑上保存新的 PAT、把 Windows 登录密码存进密码库。涉及凭据，不入库。
- 不做：IP 纯净度测试及结果解读、「opt 是什么」、One Person Team、蓝鲸与蓝洞、哪几天日复盘沉淀过 skill / routine / memory。都是一次性测试或问答，没有可跟进的事项。
- 不做：本机 Codex 里经聊天入口接入的创作者中心埋点只读查询。这是工作项目自己的查询，不属于个人大脑沉淀。
