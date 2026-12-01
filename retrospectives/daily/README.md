# 日复盘

日复盘自 `@viruspc/edges@0.8.0` 起改由 dream 例程 [daily-conversation-deposit](../../.edges/routines/daily-conversation-deposit/INDEX.md) 调用 `edges-dream` 产出，不再写在本目录。

新篇与历史都写在 [`.edges/dream/daily-conversation-deposit/`](../../.edges/dream/daily-conversation-deposit/)：每次运行一个目录 `.edges/dream/daily-conversation-deposit/<YYYY-MM-DDTHH-mm-ss+HH-mm>/`，正文入口仍是 `INDEX.md`。时间戳取该次运行开始时刻（主机本地时区 Asia/Shanghai，带偏移，冒号改成连字符），例：`2026-12-02T05-00-00+08-00`。

2026-11-30 及之前的 47 篇历史日复盘已搬进该目录，只有日期的历史一律按当时日程补成 `<日期>T05-00-00+08-00`，正文未改。

日复盘的写法（必写「范围」与「建议补充内容清单」，候选经 PR 入库、不自动合并）见例程 [SKILL.md](../../.edges/routines/daily-conversation-deposit/SKILL.md)。周复盘仍在 [`retrospectives/weekly/`](../weekly/README.md)。
