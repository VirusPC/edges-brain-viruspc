---
name: daily-conversation-deposit
description: >-
  每日 05:00（Asia/Shanghai）在 Grok Bot box 跑 dream 日复盘（path = langfuse），调用
  edges-dream，候选与当日复盘经 PR 写入对应子仓。
---
# 日程

这条 Grok Bot routine 何时跑。意图在同目录 [SKILL.md](SKILL.md)，这里不抄提示词。这不是跨厂商共用格式。

- cron: `0 5 * * *`（每天 05:00）
- timezone: Asia/Shanghai
- platform: Grok Bot routine
- host: Grok Bot box（本条 dream 例程只负责这一台主机）
- path: langfuse
- owner: 日复盘
- skill: [SKILL.md](SKILL.md)（流程调用随 `@viruspc/edges` 发布的 `edges-dream`，痕迹拉取经 `edges-observe`）

这是一条 dream 例程：主机、时刻、路径如上显式选定，路径没有 both，也不在本文里再开 session。要另一条路径就另建一条 dream 例程。

## 定义来源与运行入口

仓库中的本入口是期望定义；外部平台负责实际调度与执行。

- repository: [VirusPC/edges-brain-viruspc](https://github.com/VirusPC/edges-brain-viruspc)
- entry: `.edges/routines/daily-conversation-deposit/INDEX.md`
- ref: 默认读取仓库默认分支的最新版本；接入方明确指定的 branch、tag 或 commit 优先于默认值。

平台每次运行前必须按所选 ref 重新读取本 `INDEX.md`，再读取这里引用的 Skill 以及它调用的已发布版 `edges-dream`、`edges-observe`，依据本次读到的内容执行。默认分支或显式 branch/tag 应先解析为本次 commit，入口与 Skill 使用同一版本。所选 ref 不存在或任一文件读取失败就停止本次运行并报告来源、ref、路径与失败原因，不回退到默认分支，也不沿用以前保存的提示词。

`owner` 只是原有作者标签，不表示平台账号、授权状态或运行状态。
