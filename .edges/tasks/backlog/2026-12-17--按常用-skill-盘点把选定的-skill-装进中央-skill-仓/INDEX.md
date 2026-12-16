---
metadata:
  edges-type: task
  edges-updated-at: '2026-12-16T21:19:07.085Z'
  edges-title: 按常用 skill 盘点把选定的 skill 装进中央 skill 仓
  edges-tasks-status: backlog
  edges-task-priority: none
name: 按常用_skill_盘点把选定的_skill_装进中央_skill_仓
description: >-
  用户定下公开脑 skills/managed/ 以后作为中央 skill 仓，并要求多装常用 skill；盘点报告已由 #683
  合入，待用户选定清单后再装。
---
**背景：**
2026-12-16 11:33（Asia/Shanghai），用户在 Grok Bot 主会话里看完 `grill-plan-and-publish` 在仓库里的位置后说：「里面多安装一些skill吧，这以后就是我的中央skill仓库了。review下我还有哪些常用skill，可以 langfuse 出个报告」。

- 助手随后用 Langfuse 近 90 天的使用统计对照中央仓 `skills/managed/`，写出《常用 skill 盘点》报告，并说明「清单你看过以后我再开 PR 装」。
- 报告已由 [brain#683](https://github.com/VirusPC/edges-brain-viruspc/pull/683) 合入 main，放在 [retrospectives/skills-and-workflow/2026-12-16--常用skill盘点/](../../../../retrospectives/skills-and-workflow/2026-12-16--常用skill盘点/INDEX.md)。报告建议优先补 `grill-with-docs` 及配套的 `domain-modeling`、`research`，第二批可考虑 `teach`、`impeccable`、`using-superpowers`、`test-driven-development`、`brainstorming`、`writing-plans`、`grilling`；Edges 体系 skill 不建议复制进中央仓。
- 截至 2026-12-17 05:16 的复盘窗口，用户还没有选定要装哪些 skill，助手也还没装。

**目标：**
按用户看过的盘点清单，把选定的常用 skill 装进公开脑中央 skill 仓 `skills/managed/`，并在 `skills/managed/README.md` 登记。

**动作（待用户选定后细化）：**
- 等用户从盘点报告里选定要装的 skill。
- 按选定结果开 PR 装入 `skills/managed/`，不替用户决定清单。
