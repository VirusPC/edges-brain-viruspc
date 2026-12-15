# Mission: 学会用 Impeccable 生成 PRODUCT.md 和 DESIGN.md

## Why
（这是从 2026-12-15 的对话推断出来的，peng cheng 本人还没有确认。）他先问长期维护的项目怎样保持设计原则一致，接着问 DESIGN.md 是什么、有没有配套 skill、从头设计产品适合哪些 skill，然后说「我需要 Skill 来指导 Product MD 和 Design MD 的生成」，并要「最有名的」。结论是 Impeccable。推断的目的是：学会用 Impeccable 指导生成 PRODUCT.md 和 DESIGN.md，这样从头设计一个产品时，能先把产品原则和视觉原则定下来，并且以后一直按同一份文件走。

## Success looks like
- 能说清 PRODUCT.md 和 DESIGN.md 各管什么，各自不放什么。
- 能说出一个新项目从头开始时的生成顺序：先 init 写 PRODUCT.md，再和用户一起定视觉方向并做出第一版界面，最后由 document 根据做出来的样子写 DESIGN.md。
- 知道项目还没有代码时，可以用 document 的 seed 模式先写一份方向性的 DESIGN.md 草稿，有了代码以后再重跑 document 记录真实的值。
- 能在自己的新项目里实际跑一遍，看懂生成出来的两份文件。

## Constraints
- 用平常的中文、完整的句子，面向手机阅读。PRODUCT.md、DESIGN.md、init、document、new-work、seed、skill 这些名字保持原文。
- 知识以本机已安装的 Impeccable 4.3.1 为主来源，并对照上游 pbakaus/impeccable。引用时写明依据哪一份。不编造命令或流程。
- 课已放入公开大脑 teaching/impeccable/，通过 PR 入库；合并不由 AI 做。

## Out of scope
- Impeccable 的评审和打磨命令（critique、audit、polish 等），除非以后要用到。
- 项目级的架构原则、ADR 和 AGENTS.md 的写法（那是另一类设计原则）。
