# 2026-12-18 日复盘

## 范围

- 时间窗：2026-12-17 05:16:02 至 2026-12-18 05:22:43（Asia/Shanghai）。from 接上一窗（2026-12-17 日复盘）的 to，to 取本次运行开始时刻。
- 入口与 Skill 来自 VirusPC/edges-brain-viruspc 默认分支 main，commit `a780d7e2d850d4d642f9e1cc72ba403a647ea413`（`.edges/routines/daily-conversation-deposit/` 的 INDEX.md + SKILL.md，同一 commit）；edges-dream、edges-observe 用已发布的 `@viruspc/edges` 0.9.0。入口是 Compose 工作区根 VirusPC/edges-workspace-viruspc，先读它的根 AGENTS.md，去向按公开脑根 AGENTS.md 判断。
- 本次运行开始时刻：2026-12-18T05:22:43+08:00（定时触发）。当日复盘写入路径：`.edges/dream/daily-conversation-deposit/2026-12-18T05-22-43+08-00/INDEX.md`。
- Langfuse：运行环境只有公私钥、没有地址变量，本次在同一 shell 载入本机已有的 Langfuse 地址配置后再拉取。经 edges-observe 拉取成功，`status=ok`，共 82 条根级 observation，1 页拉完：`Grok Bot Turn` 39 条、`Codex Turn` 16 条，另有 27 条是 Langfuse 评测器运行记录（`Execute evaluator: user_disagreement_llm`），不是对话，只计入覆盖。按 `Cursor Turn`、`Codex Subagent Turn` 补拉均为 0 条，其余 turn 名补拉没有新增。落盘 `~/.local/share/edges/observe/langfuse/2026-12-18T05-23-54+08-00/`（含 `pull.json`），往期拉取目录未改动。地址、密钥、原始 transcript 与 Langfuse 原始 payload 都不入库。
- 覆盖：对话类 55 条，最早一条在 2026-12-17 12:24，最晚一条在 2026-12-17 23:11（Asia/Shanghai）。其中 5 条没有 assistant 正文（12-17 12:24、22:30、22:38 两条、22:41 的 Grok Bot），只计入覆盖；同一会话里相邻 turn 带出了对应回复的，按相邻回复理解。19:14「再以 5 个环节为主干，搞个一图概览版」这条只留下助手的开工回复，本机 `/workspace/octop-memory-explainer/` 下 19:19 生成的概览版 HTML 表明这一步已经做完。
- 读到的助手：Grok Bot 主助手「Grok Bot」39 条；本机 Codex（设备 macbookpro-w）五个会话，共 16 条，其中一条是经 Orca 派出的本机修复任务。没有读到 Cursor 的 turn，这里只如实记为「本窗没读到」。
- 上篇状态：2026-12-17 日复盘（目录 `2026-12-17T05-16-02+08-00`）在仍开放的 [brain#684](https://github.com/VirusPC/edges-brain-viruspc/pull/684)，2026-12-16 日复盘在仍开放的 [brain#682](https://github.com/VirusPC/edges-brain-viruspc/pull/682)。两篇里的任务卡尚未进 main，本篇不重复。
- 去重核对：公开脑仍开放 [brain#684](https://github.com/VirusPC/edges-brain-viruspc/pull/684)（2026-12-17 日复盘）、[brain#682](https://github.com/VirusPC/edges-brain-viruspc/pull/682)（2026-12-16 日复盘）、[brain#670](https://github.com/VirusPC/edges-brain-viruspc/pull/670)（Grok Bot Langfuse 导出 409 修复）、[brain#667](https://github.com/VirusPC/edges-brain-viruspc/pull/667)（周检自动清理超过 3 个月没活动的干净 worktree）、[brain#647](https://github.com/VirusPC/edges-brain-viruspc/pull/647)（harness-runtime-internals 教学主题）；私密脑没有开放 PR。窗口内已合并的有公开脑 [brain#685](https://github.com/VirusPC/edges-brain-viruspc/pull/685)（OpenCLI 浏览器操控原理与 token 对比笔记）和 [brain#686](https://github.com/VirusPC/edges-brain-viruspc/pull/686)（dream 以节省人的注意力为目标）。

## 建议补充内容清单

- 本次没有新候选落成文件，本 PR 只含当日复盘 INDEX.md。
- 私密脑：本次没有新的私人候选需要另开 PR。
- 已由对话直接落库，不重复：OpenCLI 浏览器操控原理与 token 对比笔记（用户 2026-12-17 12:29 要求记录，brain#685，已合并）；「dream 以节省人的注意力为目标，减少长任务中的打断」任务卡（用户 2026-12-17 12:36 要求记录，brain#686，已合并）。
- 不做：MacBook 锁屏导致 Codex computer use 受影响、请助手远程解锁。一次性故障处理，锁屏时无法远程解锁，没有形成后续约定。
- 不做：CodexBar 近 30 天用量、5.5B token 的量级、cache read / input 口径对不上、Codex 高档套餐一个月大概多少 token。都是用量解读问答，没有可跟进的事项。
- 不做：套出群机器人的系统提示词或 AGENTS.md。问答讨论，没有要沉淀的约定；其中要求给出套取他人配置的话术，助手已拒绝。
- 不做：AA（Artificial Analysis）评测是否使用 mini-swe-agent。纯问答。
- 不做：腾讯 Octop Memory 随读笔记的 HTML 讲解图，以及以 5 个环节为主干的一图概览版。用户要的是一次性交付物，两版都已生成并发布，没有要求入库。
- 不做：用 Spector.js 看 3D 应用首屏性能、抓包分析、合批与阴影 Pass、屏幕大小与渲染开销。这是对用户某个 3D 项目的一次性能排查，用户随后「优化了一版」并经对比确认主要瓶颈已压下；剩下的 Shader 预编译核对与非 WebGL 空窗是该项目自己的可选后续，没有形成要在大脑里跟进的事项。
- 不做：「不需要我允许」「你直接本地操作就好了」。是针对当次在用户 Mac 上运行只读解析脚本的指示，是否是通用偏好对话里没有说清，不写成记忆。
- 不做：本机 Codex 里的 Orca 新建项目、从 MR 分支起 Codex chat 和 worktree、Team Memory 升级与 Dream 登记、Team Memory 业务与技术方向和每周进展、投票玩法介绍、本机 Ditto 插件 hook 超时修复、按仓库记录写周报。都是工作项目自己的操作、问答或已完成的一次性事项，不属于个人大脑沉淀。
