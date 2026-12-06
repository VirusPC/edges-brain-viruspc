---
name: project_scope_external_target_replaces_super
description: >-
  调用 edges CLI 时打开：harness 目标在仓库之外，用保留值 --scope @external-target；不要再把 --super
  当主写法，它只是已废弃别名。
metadata:
  edges-title: 仓库之外的 harness 目标用 --scope @external-target
  edges-type: project
  edges-origin-session-id: daily-retro-2026-12-02
  edges-agent-client: grok-bot
  edges-username: 日复盘
  edges-email: grok-bot@users.noreply.github.com
  edges-updated-at: '2026-12-02T05:31:00+08:00'
---

从 2026-12-01 起，Edges CLI 用 `--scope @external-target` 作为保留值，表示 harness 的目标在仓库之外（例如人的大脑，或由 README 说明的仓外对象）。`--super` 只是已废弃别名，用户面向的 skill 和说明里不要再把它当主写法。

**Why:**
2026-12-01 用户在主会话里先要求 skill 突出通用参数，尤其是当时的 super；随后认为「额外再挂一个 super 标志」不好懂，要求从「没有 CLI 时正常人会怎么理解」出发，把含义说成 harness 目标，核心是「仓库之外的某个目标」。当晚 grill 把保留值定为 `@external-target`，并确认：已经在这个仓里时，每次仍必须显式写 `--scope @external-target`；从别的仓库操作时，要写成 `--scope <路径>/@external-target` 或等价的两段组合。该约定随 `@viruspc/edges@0.9.0` 发布（框架仓 ADR 0064，发版 PR #151），随后框架仓自身材料也按此改写（#152）。

**How to apply:**
- 先确定 harness 目标，再对对应材料根做操作。目标在仓库内就用普通 `--scope <目录>`；目标在仓库之外必须显式写 `--scope @external-target`（或带路径的等价写法），不要假设「仓里有标记就可以省略」。
- 写 skill、硬约束或对用户说明时，用 `--scope @external-target`。不要在新的用户面向正文里把 `--super` 当作推荐用法；历史文档或实现类名里出现 Super 时，标明它是废弃别名或内部名。
- 个别仓的 AGENTS.md 若仍写着「优先加 --super」，以本条约定和 0.9.0 以后的 skill 为准，不要顺着旧句子继续用 `--super` 当主接口。
