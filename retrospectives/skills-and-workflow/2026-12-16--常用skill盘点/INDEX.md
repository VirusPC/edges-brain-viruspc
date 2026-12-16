# 常用 skill 盘点：Langfuse 使用统计与中央 skill 仓对照

这篇报告回答一个问题：公开大脑仓的 `skills/managed/` 以后作为中央 skill 仓，应该再装进哪些常用 skill？

报告统计的是 2026-09-17 至 2026-12-16（最近 90 天）自建 Langfuse 里的使用痕迹，另列最近 30 天。编码 Agent 一侧按 trace 去重计数，Grok Bot 一侧只能按对话文字里是否出现 skill 名称来统计，所以两列含义不同，报告第四节有说明。

结论是：中央仓现在有 14 个通用 skill，最值得优先补进去的是 `grill-with-docs` 以及配套的 `domain-modeling`、`research`，它们都是已在仓里的 `grill-plan-and-publish` 的依赖，目前只在框架仓和 Grok Bot 本机技能库里有副本。第二批可以考虑 `teach`、`impeccable`，以及 obra/superpowers 里常用的 `using-superpowers`、`test-driven-development`、`brainstorming`、`writing-plans`，还有 `grilling`。使用量排在最前面的 Edges 体系 skill 不建议复制进中央仓，避免出现两份真源；团队项目和工作项目专用的 skill 也不适合放进公开仓。

完整报告：[skill-usage-report.html](skill-usage-report.html)
