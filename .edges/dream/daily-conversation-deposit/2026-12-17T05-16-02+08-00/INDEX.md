# 2026-12-17 日复盘

## 范围

- 时间窗：2026-12-16 05:18:12 至 2026-12-17 05:16:02（Asia/Shanghai）。from 接上一窗（2026-12-16 日复盘）的 to，to 取本次运行开始时刻。
- 入口与 Skill 来自 VirusPC/edges-brain-viruspc 默认分支 main，commit `40b74947fd974128d492a9de730ead0515b3f151`（`.edges/routines/daily-conversation-deposit/` 的 INDEX.md + SKILL.md，同一 commit）；edges-dream、edges-observe 用已发布的 `@viruspc/edges` 0.9.0。入口是 Compose 工作区根 VirusPC/edges-workspace-viruspc，先读它的根 AGENTS.md，去向按公开脑根 AGENTS.md 判断。
- 本次运行开始时刻：2026-12-17T05:16:02+08:00（定时触发）。当日复盘写入路径：`.edges/dream/daily-conversation-deposit/2026-12-17T05-16-02+08-00/INDEX.md`。
- Langfuse：经 edges-observe 拉取成功，`status=ok`，共 47 条根级 observation，1 页拉完：`Grok Bot Turn` 13 条、`Codex Turn` 15 条、`Codex Subagent Turn` 2 条，另有 17 条是 Langfuse 评测器运行记录（`Execute evaluator: user_disagreement_llm`），不是对话，只计入覆盖。按 `Cursor Turn` 补拉为 0 条，其余 turn 名补拉没有新增。落盘 `~/.local/share/edges/observe/langfuse/2026-12-17T05-17-02+08-00/`（含 `pull.json`），往期拉取目录未改动。本次第一次拉取时本机 Langfuse 地址配置没有载入成功，`~/.local/share/edges/observe/langfuse/2026-12-17T05-16-56+08-00/` 记为 `status=gap`（缺地址配置）、0 条；随后在同一 shell 载入配置重新拉取，得到上面这份成功结果。运行环境本身只有 Langfuse 公私钥、没有地址变量；地址、密钥、原始 transcript 与 Langfuse 原始 payload 都不入库。
- 覆盖：对话类 30 条，最早一条在 2026-12-16 11:20，最晚一条在 2026-12-16 18:06（Asia/Shanghai）。其中 5 条没有 assistant 正文（12-16 12:50 的 Grok Bot 一条，12-16 14:19–14:20 的 Codex 四条），只计入覆盖；同一会话里相邻 turn 带出了对应回复的，按相邻回复理解。
- 读到的助手：Grok Bot 主助手「Grok Bot」13 条；本机 Codex（设备 macbookpro-w）三个会话，共 17 条，其中两个是经聊天入口接入的 Codex 会话。没有读到 Cursor 的 turn，这里只如实记为「本窗没读到」。
- 上篇状态：2026-12-16 日复盘（目录 `2026-12-16T05-18-12+08-00`）在仍开放的 [brain#682](https://github.com/VirusPC/edges-brain-viruspc/pull/682)，它带入的 2026-12-15 两张任务卡也在该 PR 里，尚未进 main。本篇不重复这两张卡。
- 去重核对：公开脑仍开放 [brain#682](https://github.com/VirusPC/edges-brain-viruspc/pull/682)（2026-12-16 日复盘）、[brain#670](https://github.com/VirusPC/edges-brain-viruspc/pull/670)（Grok Bot Langfuse 导出 409 修复）、[brain#667](https://github.com/VirusPC/edges-brain-viruspc/pull/667)（周检自动清理超过 3 个月没活动的干净 worktree）、[brain#647](https://github.com/VirusPC/edges-brain-viruspc/pull/647)（harness-runtime-internals 教学主题）；私密脑没有开放 PR。窗口内已合并的有公开脑 [brain#683](https://github.com/VirusPC/edges-brain-viruspc/pull/683)（新增 retrospectives/skills-and-workflow 并放入常用 skill 盘点报告）和框架仓 [edges#165](https://github.com/VirusPC/edges/pull/165)（记录 Edges 承接多任务并行开发）。

## 建议补充内容清单

- 公开脑（任务，新建）：按常用 skill 盘点把选定的 skill 装进中央 skill 仓。来自 2026-12-16 11:33 Grok Bot 对话，用户说「里面多安装一些skill吧，这以后就是我的中央skill仓库了」，并要求用 Langfuse 盘点常用 skill。盘点报告已由 #683 合入，但装哪些 skill 用户还没定，助手也还没装，这件事后续还要回来做。用户没有指定优先级，卡上记为 none。写入路径：`.edges/tasks/backlog/2026-12-17--按常用-skill-盘点把选定的-skill-装进中央-skill-仓/INDEX.md`，索引登记在 `.edges/tasks/README.md`。
- 私密脑：本次没有新的私人候选需要另开 PR。
- 已由对话直接落库，不重复：「Edges 承接多任务并行开发」（中等优先级，用户 2026-12-16 12:52 要求记录，框架仓 edges#165，已合并）；常用 skill 盘点报告与 `retrospectives/skills-and-workflow/` 目录（brain#683，已合并），公开脑 `skills/managed/` 作为中央 skill 仓这一点已写在该目录 README 和报告里。
- 不做：新建目录名「全小写，不要有空格，空格改成短划线」。用户随后改口把目录定为「Skills and Workflow」，落地目录 `skills-and-workflow` 已按小写短划线合入；这句话是针对这一次目录的要求还是通用约定，对话里没有说清，不写成记忆。
- 不做：Orca 能否通过 CLI 或 API 调度各种 agent、Orca 里的 relay 与 Tailscale 的关系。前者是调研问答，后续方向已落在 edges#165「Edges 承接多任务并行开发」；后者是名词解释。
- 不做：Codex 中 Team Memory 的上报采集范围、Ditto 插件安装位置、上报组件的安装来源与缓存复用、`team-memory-v0.0.3` 发布。这是该工作项目仓库自己的设计、实现与发布，沿用上一篇的处理；其中删除本机 `.git/info/exclude` 忽略规则是一次性操作。发布后服务尚未部署、待选发布环境，属于该项目自己的后续，不在大脑里另开卡。
- 不做：经聊天入口接入的 Codex 会话里的改名、工作目录、能否访问其它目录、能否调用本机 Orca、思考强度。都是一次性问答或设置，没有可跟进的事项。
- 不做：`grill-plan-and-publish` 在仓库哪里。纯检索问答。
