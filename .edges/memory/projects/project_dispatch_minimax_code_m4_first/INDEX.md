---
name: project_dispatch_minimax_code_m4_first
description: >-
  给编码任务选执行方，或要核对 MiniMax Code 默认模型和优先级时打开：用户要求用 M4，并且优先级高于 Kimi Code 和
  Codex；2026-12-04 已在用户 Mac 和 Grok Bot 电脑上切过。
metadata:
  edges-title: 派编码任务优先用 MiniMax Code（M4），其次 Kimi Code，然后 Codex
  edges-type: project
---

截至 2026-12-04，派编码任务时的优先级是：先 MiniMax Code（模型 M4），再 Kimi Code，然后才是 Codex。当天用户要求把 MiniMax Code 切到 M4，并把使用优先级排到 Kimi Code 前面；助手在用户的 MacBook Pro 和 Grok Bot 自己的电脑上都改了。用户 Mac 上 MiniMax Code 默认模型本来就是 M4，助手把它排到模型列表第一位并加进白名单（当时应用没在运行，下次打开按此顺序）。Grok Bot 这台电脑之前默认是 M3.1-Flash，已改成 M4，并实测能正常回复。同一天还核对到：用户 Mac 终端里的 `mcode` 仍是 8 月安装的 0.2.7，桌面版是 3.1.21；当时助手提议升级命令行工具，用户没有表态。

**Why:**
这是用户明确下达的分派顺序。以后再派编码任务如果仍按旧习惯先用 Kimi Code 或 Codex，就会违反当天的决定。模型和两台机器上的切换结果也需要留存，避免下次又去猜默认模型是什么。

**How to apply:**
- 派编码任务时，优先用 MiniMax Code（M4），其次 Kimi Code，然后是 Codex。
- 不要把本条理解成「必须先经过 coding agent 团队管理」；已有 feedback 仍允许直接指挥这些已安装的 coding agent。本条只改优先级。
- 本条记录的是 2026-12-04 的切换结果和版本。之后如果默认模型、白名单或 CLI 版本有变，以现场为准并更新本条。
- 不要把本机私有路径或账号写进公开仓其它文件。
