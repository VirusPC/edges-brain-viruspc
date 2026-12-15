---
name: unstructured-text-audit
description: 当用户要审计、精简或瘦身仓库里面向 agent 的非结构化文字时使用，例如 AGENTS.md、skills、cursor rules、架构或规格类 markdown 文档。目标是把能机械执行的文字换成代码、类型、lint 和测试，再用盲测消融 eval 证明剩下的文字确实值得占用上下文窗口。
---

# 非结构化文字审计

面向 agent 的文字（AGENTS.md、skills、rules、架构与规格文档）会常驻上下文窗口。审计要做的事：把其中能机械执行的部分变成可执行约束，然后用实验证明剩下的文字真的有用。

## 何时使用

- 仓库的 agent 指令、skills 或规则文档膨胀，想知道哪些内容可以删。
- 想把「写给人看的规则」换成 linter、类型或测试能检查的东西。
- 准备新增一批指令或 skill，想先证明它们确实有收益。

不要用于：纯内容型文档（博客、笔记、教学材料）的文字精简，那类不面向 agent，不适用消融 eval。

## 步骤

1. **盘点并分类**：列出每个 doc、rule、skill 文件及其字节大小，把每条主张归入三类：
   - 复述代码或类型（删）。
   - 可以机械执行（转成 linter、编译器检查、类型化 API 或测试，然后删掉这段文字）。
   - 不可约的判断（保留候选，但必须够短）。

2. **删减并强制执行**：先把可执行的规则落到 CI / lint / 测试里，再删掉死掉的文字，把根指令收缩到只剩自动检查抓不到的部分。

3. **保留前跑盲测消融 eval**：
   - 从本仓挑 1 到 2 个有代表性的真实任务，配客观评分标准和压力测试。
   - 跑之前先预登记删减规则（例如：除非大文本集的中位数比小文本集高出至少 2 分，否则删掉大文本集）。
   - 每个条件在只差被测文字的干净提交上，跑 3 次全新隔离重复：
     - A：当前完整指令 / skills。
     - B：只有领域指令。
     - C：只有最小根指令（0 个 skill / 额外文档）。
   - 审计 transcript 有没有泄漏（核实哪些文件是真被打开过，哪些只是躺在 system prompt 里）。
   - 只对去标识后的 diff 和构建产物打分（去掉分支名、SHA、备注），用独立的评审模型加自动化探针测试。

4. **汇报并删除**：给出记分卡、哪些 doc / skill 从没被打开过、哪些多余文字帮了忙或拖了后腿，并删掉所有没过预登记删减规则的内容。反复出现的失败模式要转成测试或 lint，不要写成新的文字。

## 交付物

- 一份盘点表：文件、字节大小、每条主张的分类。
- 落到仓库里的可执行检查（linter / 类型 / 测试），以及随之删除的正文。
- 消融 eval 的记分卡：预登记的删减规则、三个条件各 3 次重复的评分、transcript 泄漏审计结论。
- 一份删除清单：没过删减规则而被删掉的 doc / skill。

## 提示词原文

以下英文原文逐字来自作者帖子，可直接复制使用：

```text
here's a prompt you can try

Audit all unstructured agent-facing text in this repo (AGENTS.md, skills, cursor rules, architecture/spec markdown docs) and replace as much of it as possible with executable code, types, lints, and tests. Then prove empirically what text actually earns its context window.

1. Inventory: list every doc, rule, and skill file, its byte size, and classify each claim into:
   - Restates code or types (delete)
   - Mechanically enforceable (convert into a linter, compiler check, typed API, or test, then delete the prose)
   - Irreducible judgment call (candidate to keep, only if concise)

2. Prune and enforce: move enforceable rules into CI/lints/tests first, delete the dead prose, and shrink root instructions to only what automated checks cannot catch.

3. Run a blinded ablation eval before keeping any remaining instructions/skills:
   - Pick 1 to 2 representative real tasks from this repo with an objective rubric and stress tests.
   - Pre-register a prune rule before running (for example: drop the larger text set unless its median beats the smaller set by at least 2 points).
   - Run 3 fresh isolated replicates per condition on clean commits that differ ONLY in the text under test:
     - A: full current instructions/skills
     - B: domain-only instructions
     - C: minimal root instructions only (0 skills/extra docs)
   - Audit transcripts for leaks (verify which files were actually opened vs just sitting in the system prompt).
   - Grade blinded diffs + built artifacts only (strip branch names, SHAs, and notes) using a separate judge model + automated probe tests.

4. Report the scorecard, which docs/skills were never opened, where extra text hurt or helped, and delete everything that fails the pre-registered prune rule. Turn any recurring failure modes into tests or lints, not new prose.
```

## 来源

- 作者：Lauren Tan（[@poteto](https://x.com/poteto)）。
- 原帖：<https://x.com/poteto/status/2128595523787431957>（2026-12-04 05:01 北京时间）。
