---
name: project_edges_090_bundled_skills
description: >-
  谈 2026-12-01 当天的随包技能或安装 0.9.0 时打开：公开技能是 edges 0.6.3、edges-onboarding
  0.7.6、edges-observe、edges-dream、edges-create-dream-routine；edges-langfuse-agent-tracing
  已硬切。
metadata:
  edges-title: 截至 2026-12-01，@viruspc/edges@0.9.0 的随包技能集合
  edges-type: project
  edges-origin-session-id: daily-retro-2026-12-02
  edges-agent-client: grok-bot
  edges-username: 日复盘
  edges-email: grok-bot@users.noreply.github.com
  edges-updated-at: '2026-12-02T05:31:00+08:00'
---

截至 2026-12-01，已发布的 `@viruspc/edges@0.9.0`（与同日发布的 0.8.0）随包公开技能是：`edges`（0.6.3）、`edges-onboarding`（0.7.6）、`edges-observe`、`edges-dream`、`edges-create-dream-routine`。从 0.8.0 起硬切 `edges-langfuse-agent-tracing`，没有别名。

**Why:**
2026-12-01 用户要求先升级框架仓、再发版、再更新 edges 仓库自己的依赖和 workspace。当天合入了 0.9.0 发版（VirusPC/edges#151）以及框架仓自身材料对齐（#152）。工作区随后把随包技能刷新到 0.9.0（VirusPC/edges-workspace-viruspc#34）：`edges` 0.5.0→0.6.3，`edges-onboarding` 0.7.4→0.7.6，另外三个仍是 0.1.0，并清掉锁文件里已退役的旧技能条目。这是当天已验证的版本快照，助手以后对「现在随包有哪些技能」时需要有据可查。

**How to apply:**
- 说明 2026-12-01 当时的随包集合时，用上面这份名单，不要再把 `edges-langfuse-agent-tracing` 当作可安装入口。
- 在用户机器上实际安装或重装前，仍先按「在用户机器上操作 edges 前先对齐 npm 最新版」核对该时的 npm latest；若已经发布比 0.9.0 更新的版本，以现场版本为准，并更新本条。
- 0.9.0 同时引入 `--scope @external-target` 取代 `--super`，细节见同日记忆「仓库之外的 harness 目标用 --scope @external-target」。
