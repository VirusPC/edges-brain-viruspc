---
metadata:
  edges-type: task
  edges-updated-at: '2026-12-21T21:21:59.300Z'
  edges-title: 在 minigtr 和 4070ts-win11 上补装 Orca
  edges-tasks-status: backlog
  edges-task-priority: medium
name: 在_minigtr_和_4070ts_win11_上补装_orca
description: 2026-12-21 要求三台机器安装 Orca，Mac mini 已装好，minigtr 与 4070ts-win11 因连接或离线未装上。
---
**背景：**
2026-12-21 20:31（北京时间），用户在「IT资产管理」助手里要求在 Mac mini、minigtr 和「win7」上安装 Orca。助手确认要装的是 Orca（stablyai/orca v1.4.316，支持 macOS、Ubuntu 和 Windows 10/11），台账里没有 Win7 主机，因此把「win7」按 4070ts-win11 处理。
- 现状：Mac mini 已通过 Homebrew（stablyai/orca/orca）装好 Orca 1.4.316，位于 /Applications/Orca.app，并通过 Apple 公证校验。
- minigtr（Ubuntu）：尚未安装。经 Tailscale SSH 连接需要用户在浏览器里完成一次授权；从 Mac mini 走局域网被拒公钥；当时本机连接也显示离线。
- 4070ts-win11：尚未安装，当时整机离线（Tailscale 显示 2 天前最后在线），局域网和 SSH 都连不通。
- 助手最后请用户批准 minigtr 的 Tailscale SSH 授权（或让它重新上线），并在 4070ts-win11 开机联网后告知，再补装这两台。窗口内没有后续进展记录。

**目标：**
minigtr 和 4070ts-win11 都装上 Orca 官方安装包，三台机器都可用 Orca。

**动作：**
- 用户完成 minigtr 的 Tailscale SSH 授权，或让 minigtr 的连接重新上线。
- 在 minigtr 上安装 Orca 的 Ubuntu 官方安装包并核对版本。
- 4070ts-win11 开机联网后，安装 Orca 的 Windows 官方安装包并核对版本。

**完成标准：**
- [ ] minigtr 上已安装 Orca，并能查到版本。
- [ ] 4070ts-win11 上已安装 Orca，并能查到版本。
