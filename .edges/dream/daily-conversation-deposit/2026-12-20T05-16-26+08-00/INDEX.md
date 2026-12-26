# 2026-12-20 日复盘

## 范围

- 时间窗：2026-12-19 05:16:07 至 2026-12-20 05:16:26（Asia/Shanghai）。from 接上一窗（2026-12-19 日复盘）的 to，to 取本次运行开始时刻。
- 入口与 Skill 来自 VirusPC/edges-brain-viruspc 默认分支 main，commit `d0a91a4782b44d32e1a903bcc1ce3ae0d01abf0a`（`.edges/routines/daily-conversation-deposit/` 的 INDEX.md + SKILL.md，同一 commit）；edges-dream、edges-observe 用已发布的 `@viruspc/edges` 0.9.0。入口是 Compose 工作区根 VirusPC/edges-workspace-viruspc，先读它的根 AGENTS.md，去向按公开脑根 AGENTS.md 判断。
- 本次运行开始时刻：2026-12-20T05:16:26+08:00（定时触发）。当日复盘写入路径：`.edges/dream/daily-conversation-deposit/2026-12-20T05-16-26+08-00/INDEX.md`。
- Langfuse：运行环境只有公私钥、没有地址变量，本次沿用上一窗的做法，在同一 shell 载入本机已有的 Langfuse 地址配置后再拉取。经 edges-observe 拉取成功，`status=ok`，共 339 条根级 observation，1 页拉完：`Grok Bot Turn` 201 条、`Codex Turn` 45 条、`Manus Turn` 17 条、`Codex Subagent Turn` 3 条、`Cursor Turn` 3 条，另有 70 条是 Langfuse 评测器运行记录（`Execute evaluator: user_disagreement_llm`），不是对话，只计入覆盖。按各 turn 名补拉没有新增。落盘 `~/.local/share/edges/observe/langfuse/2026-12-20T05-17-39+08-00/`（含 `pull.json`），往期拉取目录未改动。地址、密钥、原始 transcript 与 Langfuse 原始 payload 都不入库。
- 扫描局限：对话类 269 条，最早在 2026-12-19 05:20，最晚在 2026-12-20 03:24（Asia/Shanghai）。05:22 至 10:17、10:17 至 17:44 之间没有读到 turn；03:24 之后到窗口结束也没有 turn。这几段是否有对话无法从本次落盘判断。
- 覆盖：2 条 Cursor 云端 turn 没有任何 I/O，只计入覆盖；1 条 Cursor turn 只有助手回复。27 条没有 assistant 正文（多为用户连续追问、转交给专职助手的请求），按相邻回复理解。3 条 Codex 子任务 turn 和 6 条 Codex turn 没有用户输入，是子任务回报或会话初始化。
- 读到的助手：Grok Bot 主助手「Grok Bot」165 条；「全栈开发专家」17 条；「IT资产管理」7 条；「Impeccable 实测 · 个人博客」4 条；「通用」「通用-辅助-2」「Codex→Langfuse」各 2 条；「日复盘」「任务记录员」各 1 条。本机 Codex（codex-local）45 条加子任务 3 条；Manus Studio 17 条；Cursor 云端 3 条。
- 用户指定跳过：peng cheng 在 2026-12-20 03:13 交代，今天对话里关于「Browser use 实现方式与开源项目」以及「P2P 加密聊天室技术关键 / Cloudflare 方案」这两段不纳入复盘、不提炼候选。本次照办，这两段（含其后的 Durable Objects、Web Crypto、NAT 等追问）不做候选。
- 上篇状态：2026-12-19 日复盘在仍开放的 [brain#689](https://github.com/VirusPC/edges-brain-viruspc/pull/689)，其私密沉淀在仍开放的 [edges-brain-viruspc-private#33](https://github.com/VirusPC/edges-brain-viruspc-private/pull/33)；2026-12-18、2026-12-17、2026-12-16 日复盘分别在仍开放的 [brain#687](https://github.com/VirusPC/edges-brain-viruspc/pull/687)、[brain#684](https://github.com/VirusPC/edges-brain-viruspc/pull/684)、[brain#682](https://github.com/VirusPC/edges-brain-viruspc/pull/682)。
- 去重核对：窗口内公开脑 main 合入了 brain#690（IT 资产台账同步）、#691（skills/referenced 安装 last30days）、#692（新建「游戏设计与开发」项目与游戏策划学习笔记）、#694（新增 0-to-1-rd-flow skill）、#695（外部第三方 skill 迁入或收进 skills/referenced）、#696（0-to-1-rd-flow 纳入 grill-plan-and-publish 可选入口与阶段 skill 速查表）。框架仓合入 edges#166（edges-observe 接入 Manus Studio）、#167（manus-studio 验收清单补定时调度验收）与 #168（edges-observe 0.2.1 发版）。公开脑仍开放 brain#693（edges-observe 数据漏报监控与恢复任务卡）、#688 及上述日复盘 PR；框架仓仍开放 [edges#169](https://github.com/VirusPC/edges/pull/169)（支持无需例程的一次性 Dream 复盘）和 [edges#170](https://github.com/VirusPC/edges/pull/170)（Dream 复盘体验与改进闭环任务）。私密脑窗口内 main 没有新合并。

## 建议补充内容清单

- 任务：在公开大脑创建 `bots/` 文件夹存放各种 bot 的定义文件。来源是 2026-12-19 19:19「任务记录员」里用户用 `/grill-plan-and-publish` 提出的需求，窗口内没有看到后续访谈或 PR，公开脑 main 与远端分支上也还没有 `bots/` 目录。建议去处：公开脑根任务板 backlog，中等优先级。写入路径：`.edges/tasks/backlog/2026-12-20--在公开大脑创建-bots-文件夹存放各种-bot-的定义文件/INDEX.md`（含 sidecar 与 `.edges/tasks/README.md` 索引）。
- feedback：更新既有记忆「Grok Bot 只负责思考，执行交 coding agent 直接指挥」，补记 2026-12-19 19:24 用户对主助手说「你永远不要亲自执行任务」、主助手把它写进简介并改为路由给专职助手；同时记下 2026-12-20 01:45 用户说「这次你直接自己做掉就行」，即用户当次明确授权时可以自己做。建议去处：公开脑 feedback。写入路径：`.edges/memory/feedbacks/feedback_grok_bot_thinks_coding_agents_execute/INDEX.md`（含 `.edges/memory/feedbacks/README.md` 索引）。
- 私密脑：本次没有私人内容候选，未在 edges-brain-viruspc-private 开 PR。
- 已由对话直接落库或已有 PR，不重复：IT 资产台账同步（brain#690，已合并）；last30days 装进 skills/referenced（brain#691，已合并）；「游戏设计与开发」项目与游戏策划学习笔记（用户 2026-12-19 19:04 要求，brain#692，已合并）；edges-observe 漏报监控与恢复任务卡（用户 2026-12-19 20:02 要求先记录任务，brain#693，未合并）；Manus Studio 接入 edges-observe（edges#166）与定时调度验收行（edges#167、0.2.1 发版 edges#168），均已合并；Dream 一次性复盘与改进闭环（edges#169、edges#170，未合并）；0-to-1-rd-flow skill 及其 skill 映射（brain#694、brain#696，已合并）；外部 skill 迁入 skills/referenced（brain#695，已合并）。
- 不做：Codex Cloud → Langfuse 轮询被暂停后恢复、MacBook 本机追踪断流的修复与补数据。属于一次性运维，已当场处理并核验；长期的漏报发现与恢复已由 brain#693 承接。
- 不做：Manus Studio 接入时 launchd 在沙箱里注册失败、「下一次人介入时不要重复踩坑」。Manus 已把主机命令执行边界记进工作区记忆，定时调度验收已进 edges#167；用户提出的 Manus 自带 routine 兜底只停在可行性讨论，没有形成要做的决定。
- 不做：六种产品形态与个人需求的关联、个人研究 Agent 与 2D 双人合作游戏的需求文档。这是考题方向的探索，两个需求已在各自会话里经 grill-plan-and-publish 产出需求审阅页，用户没有要求沉淀进大脑。
- 不做：Impeccable 实测个人博客。技能实测，产物在私密仓 impeccable-blog-trial，没有形成要入库的结论。
- 不做：从 0 开发产品的方法论、deep research skill、游戏策划与联机架构、Phaser 等框架问答、汽水音乐对比、宣传视频旧流程查找。都是一次性问答或已落成笔记。
- 不做：Browser use 与 P2P 加密聊天室相关对话。用户 2026-12-20 03:13 明确要求今天不复盘这两段。
- 不做：创作者中心接口与页面的查询。这是工作项目自己的查询，不属于个人大脑沉淀。
