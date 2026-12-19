---
metadata:
  edges-type: task
  edges-updated-at: '2026-12-19T12:05:08.871Z'
  edges-title: edges-observe 增加数据漏报监控与监控后自动/一键恢复能力
  edges-tasks-status: backlog
  edges-task-priority: medium
name: edges_observe_增加数据漏报监控与监控后自动一键恢复能力
description: 定期对比各来源实际会话与 Langfuse 入库记录的差集并检查采集 routine 状态，发现漏报后用幂等手段补传与恢复。
---
**背景：**
2026-12-19 实测各 Agent 会话写入 Langfuse 的采集链路时，发现多处数据漏报长期没有被发现，而且失败都是静默的，缺少发现与恢复的闭环。因此开这张中等优先级的卡，先记任务，暂不实现。
- `codex-cloud` 曾因一次临时 403 被暂停，之后静默断流一个多月（2026-11-14 至 2026-12-19），事后补录 39 条 turns。
- 本机 `codex-local` 使用官方 `@langfuse/codex-observability-plugin`，该插件默认 10s 超时且不开 gzip 压缩；大会话经隧道上报超时后，hook 静默失败。事后补录 14 个会话 / 22 条 trace，其中 1 个 32 轮的超大历史会话即使开启 gzip 并把超时放宽到 120s，仍有部分轮次超时。
- 各类失败都是静默的，缺少发现与恢复的闭环。
- 非目标：`cc-mirror` 等自定义配置目录的问题属于一次性排查，不放入本任务的核心范围。
- 关联：`.edges/tasks/backlog/2026-10-24--统一收集并统计所有-Agent-的-Session/`（各 Agent 会话统一收集入库）。

**目标：**
- **数据漏报能监控到：** 定期对比各来源（本机与云端，覆盖 `codex-local`、`cursor-local`、`claude-code-local`、`codex-cloud`、`cursor-cloud`、`grok-bot` 等）实际产生的会话与 Langfuse 实际入库记录的差集，同时检查各采集 routine 是否被误暂停或连续失败；正常时静默，异常时告警。
- **监控到后能恢复：** 各链路具备幂等的补传与恢复手段，支持按漏报会话重放补录；大 payload 默认开启压缩、放宽超时，或按轮次拆分补传；临时故障解除后，能恢复被暂停的 routine。
