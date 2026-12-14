# 2026-12-15 日复盘

## 范围

- 时间窗：2026-12-14 05:19:00 至 2026-12-15 05:16:00（Asia/Shanghai）。上篇是仍开放的 [brain#666](https://github.com/VirusPC/edges-brain-viruspc/pull/666)（2026-12-14 日复盘，目录 `2026-12-14T05-19-00+08-00`）；本篇 from 接上一窗的 to，to 取本次运行开始时刻。
- 入口与 Skill 来自 VirusPC/edges-brain-viruspc 默认分支 main，commit `ca022368bb9b364feae425af0d71a6d4912bb3a7`（`.edges/routines/daily-conversation-deposit/` 的 INDEX.md + SKILL.md，同一 commit）；edges-dream、edges-observe 用已发布的 `@viruspc/edges` 0.9.0。入口是 Compose 工作区根 VirusPC/edges-workspace-viruspc，先读它的根 AGENTS.md，去向按公开脑根 AGENTS.md 判断。
- 本次运行开始时刻：2026-12-15T05:16:00+08:00（定时触发）。当日复盘写入路径：`.edges/dream/daily-conversation-deposit/2026-12-15T05-16-00+08-00/INDEX.md`。
- Langfuse：经 edges-observe 拉取成功，`status=ok`，共 171 条根级 observation，1 页拉完：`Grok Bot Turn` 109 条、`Codex Turn` 29 条、`Codex Subagent Turn` 2 条，另有 31 条是 Langfuse 评测器运行记录（`Execute evaluator: user_disagreement_llm`），不是对话，只计入覆盖。按 `Cursor Turn` 补拉为 0 条，其余 turn 名补拉没有新增。落盘 `~/.local/share/edges/observe/langfuse/2026-12-15T05-18-30+08-00/`（含 `pull.json`），往期拉取目录未改动。运行环境本身只有 Langfuse 公私钥、没有地址变量，本次拉取前载入了本机 Langfuse 配置以取得地址；地址、密钥、原始 transcript 与 Langfuse 原始 payload 都不入库。
- 覆盖：对话类 140 条中，最早一条在 2026-12-14 12:01，最晚一条在 2026-12-15 01:23（Asia/Shanghai）；126 条有 assistant 正文。没有正文的行只计入覆盖，不作候选依据。
- 读到的助手：Grok Bot 各助手——Grok Bot 50 条、通用-辅助 15 条、全栈开发专家 14 条、通用 10 条、manus studio 专家 8 条、Agent Memory 专家 5 条、记录员 3 条、英语老师 1 条、Coding Agent 专家 1 条、IT资产管理 1 条、任务记录员 1 条；以及本机 Codex 的两个会话（31 条）。没有读到 Cursor 的 turn，这里只如实记为「本窗没读到」。
- 去重核对：公开脑仍开放 [brain#666](https://github.com/VirusPC/edges-brain-viruspc/pull/666)（上篇日复盘）、[brain#667](https://github.com/VirusPC/edges-brain-viruspc/pull/667)（周检自动清理超过 3 个月没活动的干净 worktree）、[brain#670](https://github.com/VirusPC/edges-brain-viruspc/pull/670)（Grok Bot Langfuse 导出 409 修复）、[brain#671](https://github.com/VirusPC/edges-brain-viruspc/pull/671)（检索质量指标笔记）；私密脑没有开放 PR。窗口内对话中新建并已合并的有 [brain#672](https://github.com/VirusPC/edges-brain-viruspc/pull/672)（grill-plan-and-publish skill）和框架仓 [VirusPC/edges#158](https://github.com/VirusPC/edges/pull/158)（onboarding 同时考虑客户端以及服务端，高优）；[brain#668](https://github.com/VirusPC/edges-brain-viruspc/pull/668)、[brain#669](https://github.com/VirusPC/edges-brain-viruspc/pull/669)（Manus 评测记录）也已合并。

## 建议补充内容清单

- 公开脑（任务，新建）：梳理 Edges 主动和自动触发时机，在 skill description 和 AGENTS.md 里写清。2026-12-15 01:03 用户说「我觉得edges没有梳理好主动和自动触发时机，没有在skilk description 和agentsmd里体现好」，随后同意出一轮方案页；方案页已发布、六个决定待用户回复，窗口内没有落卡（助手当时说「任务卡这次先不记」，但这件事重要、后续要接着定稿）。关联框架仓 2026-11-23 的 backlog 卡「让助手在做事前稳定读到大脑入口并先查记忆」，意图更宽，不合并。写入路径：`.edges/tasks/backlog/2026-12-15--梳理-Edges-主动和自动触发时机在-skill-description-和-AGENTSmd-里写清/INDEX.md`。
- 公开脑（任务，新建）：把 Agent 会话导出 Langfuse 的读写实现收进框架 edges-observe。2026-12-14 21:14–21:16 用户问「很多客户端是不是可以直接兼容掉」「为啥不放框架包。」，并提出「读的那一部分也放进去，列出各种客户端的兼容方式不就好了」，随后同意先出方案；方案页列了六个待拍板决定，窗口内没有落卡。写入路径：`.edges/tasks/backlog/2026-12-15--把-Agent-会话导出-Langfuse-的读写实现收进框架-edges-observe/INDEX.md`。
- 索引登记：`.edges/tasks/README.md` 由 CLI 补了上面两张卡的两行。
- 私密脑：本次没有新的私人候选需要另开 PR。
- 已有，不重复：周检自动清理超过 3 个月没活动的干净 worktree（#667，开放）；Grok Bot Langfuse 导出 409 的修复与失败诊断（#670，开放）；检索质量各指标含义的笔记（用户要求「记个note」，#671，开放）。
- 已由对话直接落库，不重复：编排 skill grill-plan-and-publish（#672，已合并）；「onboarding 需要同时考虑客户端以及服务端」高优待办（框架仓 #158，已合并）；Manus Flex 不支持国内模型等评测记录（#668、#669，已合并）。
- 不做：多人、多 agent 在同一工作空间长期协作不跑偏（Orca 调研）。用户要求深挖并收到了报告，但报告全文没有留在对话正文里，只剩结论摘要；对话里也没有后续决定，写成笔记会缺依据，留给用户决定是否整理。
- 不做：Orca 与 Multica 的对比和使用感受。助手提议「记成一条对比笔记」，用户没有回应，属于助手提议但未采纳；其余是产品问答。
- 不做：Codex 中团队记忆 skill 的设计（Remember 写项目还是提交团队的分界、Ask/Remember 的触发时机、环境地址选择、多范围并行检索）。这些是该项目仓库自己的设计与实现，决定已写进该仓库；其中触发时机的问题已由用户带到 Edges 层面，并入上面第一张卡。
- 不做：Codex 查询分支与工作区状态。一次性查询，后续用不到。
- 不做：个人层次与成长的自评请求（经 X 转发）。窗口内只有助手的进度回复，没有可核对的结论；且属于个人反思，不写公开仓。
- 不做：Manus Studio 自带 API key 与 edit 模式、GitLab issue/MR、Jira/Linear/Slack 对比、JEPA、nDCG/MAP 指标含义的讲解、英语词义、Apple Gift Card 缺货。纯问答或检索，没有可跟进的事项；指标含义已在 #671 笔记里。
- 不做：从 Grok Bot box 经 Tailscale 登录服务器排查日志。一次性排查步骤已完成，后续用不到。
