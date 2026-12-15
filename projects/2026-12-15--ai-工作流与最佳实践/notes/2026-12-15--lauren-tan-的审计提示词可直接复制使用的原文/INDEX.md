# Lauren Tan 的审计提示词（可直接复制使用的原文）

这是 Lauren Tan（@poteto）在 X 上发布的、可以直接复制使用的审计提示词原文。

- 来源：<https://x.com/poteto/status/2128595523787431957>
- 发布时间：2026-12-04 05:01（北京时间）
- 语境：她上一条帖子「仓库里的非结构化文字大多是负担」（<https://x.com/poteto/status/2128593148456898836>）的自回复。
- 与整理笔记的关系：[Lauren Tan（@poteto）近一个月 X 上的 coding 最佳实践与研发工作流](<../2026-12-15--lauren-tan-近一个月-x-coding-实践/INDEX.md>) 里只有这份提示词的中文大意，这里单独存一份可直接复制的原文。

下面代码块里是原文，逐字未改，可以直接复制：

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