---
name: grokbot-box-disk-residue-check
description: >-
  每周一约 09:00（Asia/Shanghai，±30 分钟）按 agent-workspace-cleanup 扫描 grok-bot
  工作盘残留。worktree 超过 3 个月没活动，且干净、无未推送提交的，周检时自动清理（只删工作副本，不删分支）；其余只扫描不自动删除。仅当用量不低于 80%、可清理残留大约超过 5G、或主仓被工作副本撑得异常大时，在该对话提醒并等用户点头再删；健康则保持安静。
---
# 日程

这条 Grok Bot routine 何时跑。做法看 [agent-workspace-cleanup](../../../skills/managed/agent-workspace-cleanup/SKILL.md)，这里不抄清理步骤。这不是跨厂商共用格式。

Grok Bot 的 `/workspace` 路径与保留清单参数见该 Skill 的 [references/tool-and-host-conventions.md](../../../skills/managed/agent-workspace-cleanup/references/tool-and-host-conventions.md)；例程调用只读扫描脚本时传 `--root /workspace`，主仓与缓存目录用 `--main-repo`、`--keep` 传。

- cron: `0 9 * * 1`
- timezone: Asia/Shanghai
- timing: flexible ±30 分钟（early/late 各 30）
- platform: Grok Bot routine
- id: automation-1795778103641
- owner: 记录员
- skill: [agent-workspace-cleanup](../../../skills/managed/agent-workspace-cleanup/SKILL.md)

每周一跑。

## 定义来源与运行入口

仓库中的本入口是期望定义；外部平台负责实际调度与执行。维护这条记录不配置平台。

- repository: [VirusPC/edges-brain-viruspc](https://github.com/VirusPC/edges-brain-viruspc)
- entry: `.edges/routines/grokbot-box-disk-residue-check/INDEX.md`
- ref: 默认读取仓库默认分支 `main` 的最新版本；接入方明确指定的 branch、tag 或 commit 优先于默认值。

平台每次运行前必须把所选 ref 解析成一次 commit，用这一版重新读取本 `INDEX.md`，再读取这里引用的 Skill，依据本次读到的内容执行。所选 ref 不存在或任一文件读取失败就停止本次运行并报告来源、ref、路径与失败原因，不回退到默认分支，也不沿用以前保存的提示词。

`owner` 只是原有作者标签，不表示平台账号、授权状态或运行状态。

## 平台接入

平台侧已在 Grok Bot「记录员」对话挂了同名例程「工作盘残留检查」，id 为 `automation-1795778103641`。本仓库记录是期望定义与读取约定的真源。不要在平台再创建一个同名例程，也不要改已有触发器，除非仓库记录的日程变更后需要同步平台。

每次触发后，从本仓库默认分支最新内容（或接入方指定的 ref）读取本入口及其引用的 Skill，再按 Skill 执行。读不到任一必需文件时，停止本次并报告读取失败原因。

## 自动清理

worktree 超过 3 个月没活动，且干净、无未推送提交，周检时自动清理（只删工作副本，不删分支）；其余仍只报告、等用户点头。

- 最后活动时间取工作副本内文件最新修改时间（排除 `.git`）与 HEAD 提交时间中较晚者，早于本次运行时间往前推 3 个月才算。
- 还要满足 Skill 第 3 节的其余安全条件：没有进程占用、没有被锁定；只处理登记在主仓里的 worktree，不含子模块检出目录。
- 用所属主仓的 `git worktree remove <路径>`（不加 `--force`），失败就留下，再 `git worktree prune`。不删分支。
- 有未提交改动、未跟踪文件或未推送提交的跳过，并在汇报里列出原因。
- 独立克隆、一次性目录和其他 worktree 一律不自动删。

## 何时汇报

按 Skill 扫描、分类。除上一节的长期未活动 worktree 外，不要自动删。

本次自动清理过 worktree 时，在汇报里单列删了哪些（路径、分支、大小）和跳过了哪些及原因。

仅在以下任一情况成立时，向该对话的用户汇报，等点头后再按 Skill 的安全条件删除：

- grok-bot 工作盘 `/workspace` 用量不低于 80%
- 可清理的残留大约超过 5G
- 主仓被忽略的 `.worktrees/` 一类工作副本撑得异常大

健康且本次没有自动清理任何 worktree 时，保持安静，不发消息。

本例程与每天检查剩余空间是否低于 30% 的 [grokbot-box-disk-check](../grokbot-box-disk-check/INDEX.md) 互补，不替代那条。
