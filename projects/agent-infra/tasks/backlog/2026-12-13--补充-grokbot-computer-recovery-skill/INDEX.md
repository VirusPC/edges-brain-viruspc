---
metadata:
  edges-type: task
  edges-updated-at: '2026-12-13T11:20:30.439Z'
  edges-title: 补充 grokbot-computer-recovery skill
  edges-tasks-status: backlog
  edges-task-priority: high
name: 补充_grokbot_computer_recovery_skill
description: >-
  将 Grok Bot 共享电脑重启或重置后的基础环境恢复流程（如 Tailscale 重装与持久化状态接入）沉淀为可复用
  skill，避免每次重置后重复排查。
---
**背景：**
在排查各台主机内存时，发现 Grok Bot 共享电脑上原有的 Tailscale 程序和 `/var/lib/tailscale` 状态在之前某次电脑更新重置后被清掉了，导致 `grok-bot` 节点离线 46 天、无法从共享电脑直接连家里和云端主机。本次虽已手动重装 Tailscale 并将状态目录改存到持久化主目录重新接入，但因为共享电脑内没有 systemd，后续一旦重启或再次重置仍需手动拉起或重装。因此决定开卡，后续补一份专门的 `grokbot-computer-recovery` skill。
- 现状与约束：共享电脑无 systemd（容器环境），系统更新或修复可能重置非持久化目录；skill 为全局共享模板，不能硬编码密钥、个人私网地址或特定助手细节。
- 预期收益：下次电脑重启或重置后，任意助手都能按统一流程快速恢复基础连通与运维环境，减少重复摸索。
- 关联：2026-12-13 IT资产管理对话（共享电脑重装接入 Tailscale）。

**目标：**
补充一份可复用的 `grokbot-computer-recovery` skill，使 Grok Bot 共享电脑在重启或重置后能够按明确、可复现的流程恢复基础运行与网络连通环境。
