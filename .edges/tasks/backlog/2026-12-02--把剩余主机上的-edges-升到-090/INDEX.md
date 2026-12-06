---
metadata:
  edges-type: task
  edges-updated-at: '2026-12-01T21:40:38.798Z'
  edges-title: 把剩余主机上的 edges 升到 0.9.0
  edges-tasks-status: backlog
  edges-task-priority: medium
name: 把剩余主机上的_edges_升到_090
description: >-
  用户要求各主机 edges 升到 0.9.0；Grok Bot box 与 H52 已完成，Mac mini、minigtr、4070ts
  在对话里没有完成回报。
---
**背景：**
2026-12-01 23:09（Asia/Shanghai）用户说「各个主机上的edges都帮我升级一下」。当时助手先合并了 VirusPC/edges-workspace-viruspc#34，并回报已完成两台：Grok Bot 电脑上的 CLI 从 0.8.0 升到 0.9.0；H52 上的 CLI 从 0.6.1 升到 0.9.0，该机 workspace 也已快进到刚合入的 #34。Mac mini、minigtr、4070ts 当时连不上。23:14 用户说可以通过 Tailscale 连上，23:19 用户说「ok了」，助手只回了「好，我现在连 minigtr 升级」，该轮对话随即结束，之后直到 2026-12-02 00:26 都没有把剩余主机升级完成的回报。本窗对话里不能把这三台当成已经升完。

**目标：**
Mac mini、minigtr、4070ts 上的 edges CLI 升到当时 npm 上的目标版本（对话当时是 `@viruspc/edges@0.9.0`；若现场已有更新的 latest，先说明再升），并回报每台用的版本。已经升完的 Grok Bot box 与 H52 不必重做，只需核对仍是 0.9.0 或更新。

**动作：**
- 先确认能连上这三台，再逐台查看 `edges --version`，落后则升级。
- 升级前按既有约定对比本机版本与 npm latest，不要凭记忆判断。
- 不要改 H52 上当时未动的私密脑子模块本地检出；那不是本任务范围。
- 升完后在本卡或对话里写明每台的版本与是否需要刷新该机 workspace / 随包技能。

**完成标准：**
- 回报中列出 Mac mini、minigtr、4070ts（以及若核过的已升主机）的 `edges --version`，未连上的主机单独标明，不把「已开始连」当成已完成。
