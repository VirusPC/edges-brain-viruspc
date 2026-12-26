---
metadata:
  edges-type: task
  edges-updated-at: '2026-12-26T16:29:54.113Z'
  edges-title: 深入拆解 Pi 的代码架构
  edges-tasks-status: backlog
  edges-task-priority: high
name: 深入拆解_pi_的代码架构
description: 读懂 Pi 的小内核与扩展机制，作为其他 Harness 对照的基准。
---

**背景：**
2026-12-27 启动了「Harness 架构研究」Project，第一梯队重点是 Pi、Codex、dsh。Pi 是其中最小、最适合先读的一个，而且 MiniMax Code、Step Code 基于 Pi，Kimi Code 复用了 Pi 的 TUI，读懂 Pi 之后看第二梯队会省力。启动时的核实结果见[总览笔记](<../../../notes/2026-12-27--harness-架构研究总览第一梯队-pi-codex-dsh-与第二梯队-opencode-kimi-code-zcode-minimax-code-step-code/INDEX.md>)。

**目标：**
写出一篇 Pi 架构拆解笔记，说清楚它的最小闭环怎么运转，以及扩展机制能改哪些行为。

**动作：**
- 克隆 [earendil-works/pi](https://github.com/earendil-works/pi)，记录所读提交。
- 从 `packages/agent/src/agent-loop.ts` 读起，理清一轮循环里模型流、工具调用和事件的顺序。
- 读 `packages/coding-agent/src/core/`：`agent-session.ts`、`extensions/`、`compaction/`、`session-manager.ts`、`tools/`、`skills.ts`。
- 按总览笔记里的统一拆解框架记录：Agent Loop、工具与扩展机制、沙箱与权限、会话与上下文压缩、协议与前后端解耦、子 Agent 与编排、代码规模与边界。
- 笔记写入本 Project 的 notes。

**完成标准：**
- [ ] 本 Project 下有一篇 Pi 架构拆解笔记，覆盖统一拆解框架的各个维度，并注明所读提交。
- [ ] 笔记画出从用户输入到工具结果回到上下文的主流程，并标出扩展能介入的位置。
- [ ] 笔记说明 Pi 刻意不内置哪些能力，以及这些能力如何由扩展补上。
