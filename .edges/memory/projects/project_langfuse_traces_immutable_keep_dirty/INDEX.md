---
name: project_langfuse_traces_immutable_keep_dirty
description: >-
  自建 Langfuse 上已写入的 environment 与 model 不可事后 PATCH；命名规范落地前的脏数据保留，不按同 id 重灌；同 id
  重复写入不要按 id 删（会两份一起删），后台合并后再核对。
metadata:
  edges-title: Langfuse 历史 trace 不可改 environment/model，脏数据保留
  edges-type: project
  edges-origin-session-id: daily-retro-2026-12-09
  edges-agent-client: grok-bot
  edges-updated-at: '2026-12-09T05:20:54+08:00'
  edges-username: Grok Bot
  edges-email: grok-bot@users.noreply.github.com
---

## What
自建 Langfuse（v4）上，已落盘 trace 的 `environment`、`model` 等核心字段不可通过 API 事后改正。`PATCH` 仅支持 bookmarked / public / tags 一类元数据。命名规范（`*-local` / `*-cloud` / `grok-bot`；model 缺省写 `default`）落地之前产生的脏数据应保留，不要指望清洗，也不要按同一 id 重灌覆盖。

## Why
2026-10-25 对话核对过：用户问「已有的 langfuse 数据还能清洗下吗」。查证后结论是 traces 基本 immutable；强行重灌同 id 会冲突或制造重复。保留脏数据便于对照「规范前后」差异，也避免误删观测。

## How to apply
- 新写入严格按已合入的 environment / model 命名约定。
- 发现历史脏数据：不清洗、不删、不重灌同 id；需要对照时用时间窗或 tags 过滤。
- 若上游日后提供可改字段的 API，再另开卡评估迁移，不在本条约默认假设可改。

## 2026-12-08 补充：同 id 重复写入
- 现象：2026-12-08 补齐 Grok Bot 历史导出时，补跑与每小时例程同时写了停机那段，产生 44 轮同 id 的重复记录。Langfuse v4 写入时不按 id 去重，统计会先算两次。
- 按 id 删除会把两份一起删掉，不能用来「只删多余那份」；当时只能删掉再重写一轮。
- 其余 43 轮的多余那份在约半小时后自己消失，很可能是底层存储后台合并同 id 行的结果（助手推断，未查源码确认）。
- 做法：发现同 id 重复先不要按 id 删，等后台合并后再核对条数；要避免重复，靠导出侧的并发控制和写前判重，不靠事后清理。
