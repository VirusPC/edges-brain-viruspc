---
description: >-
  学习 AI 编码 Agent Harness 的代码架构：第一梯队 Pi / Codex / dsh，第二梯队 OpenCode / Kimi Code /
  ZCode / MiniMax Code / Step Code。
---
# Harness 架构研究

这个 Project 用来研究 AI 编码 Agent Harness 的代码架构，目的是学习，不是选型评测。2026-12-27 建立，来源是 peng cheng 当天在手机上的要求：「pi，codex，dsh 为第一梯队重点；opencode，kimi code，zcode，minimax code，step code 为第二梯队重点。研究这些 harness 吧。启动一个公开大脑 project」。

分两档：

- **第一梯队重点**：Pi、OpenAI Codex、DeepSeek Harness（dsh）。逐个深入拆源码。
- **第二梯队重点**：OpenCode、Kimi Code、ZCode、MiniMax Code、Step Code。做源码勘察，并和第一梯队对照着看。

筛选标准是代码结构清楚、各自代表一种典型架构做法、能直接读源码。OpenClaw 和 Hermes Agent 这类功能堆得过重、难以整体把握的实现，不作为架构教材。

相关的既有材料：dsh 的日常用法和插件架构学习在 [dsh Project](../2026-11-09--dsh/INDEX.md)，本 Project 只从横向对比的角度引用，不重复维护。

<!-- edges-entries-local:start -->
## 本层内容

- [notes/README.md](<notes/README.md>) — 笔记内容的组织清单。
- [tasks/README.md](<tasks/README.md>) — Task board
<!-- edges-entries-local:end -->
