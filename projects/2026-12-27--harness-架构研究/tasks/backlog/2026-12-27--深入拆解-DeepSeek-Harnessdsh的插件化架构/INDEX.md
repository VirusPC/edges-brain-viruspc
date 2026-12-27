---
metadata:
  edges-type: task
  edges-updated-at: '2026-12-26T16:30:02.839Z'
  edges-title: 深入拆解 DeepSeek Harness（dsh）的插件化架构
  edges-tasks-status: backlog
  edges-task-priority: high
name: 深入拆解_deepseek_harnessdsh的插件化架构
description: 拆解 dsh 基于 Cordis 的「一切皆插件」架构、会话日志与 profile 组合。
---

**背景：**
dsh 是第一梯队重点之一，口号是「Everything is a Plugin」，基于 Cordis，目前仍是开发者预览版，接口可能变化。已有的 dsh 用法和插件学习材料在 [dsh Project](../../../../2026-11-09--dsh/INDEX.md)，本任务从横向对比的角度补架构拆解，不重复维护那边的内容。启动时的核实结果见[总览笔记](<../../../notes/2026-12-27--harness-架构研究总览第一梯队-pi-codex-dsh-与第二梯队-opencode-kimi-code-zcode-minimax-code-step-code/INDEX.md>)。

**目标：**
写出一篇 dsh 架构拆解笔记，讲清插件如何组成整个 Harness，以及会话日志和组合方式。

**动作：**
- 克隆 [deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness)，记录所读提交和版本标签。
- 先读 `docs/architecture.zh.md` 和 Cordis 入门文档，再读 `packages/core/`：`agent-loop`、`session`、`session-store`、`scope`、`tools`、`tool-registry-native`、`tool-registry-ptc`。
- 看 `compaction`、`sandbox`、`guard`、`subagent`、`acp`、`sdk` 这些包如何作为插件接入。
- 弄清 profile、组合包和 patch 的叠加顺序。
- 按总览笔记里的统一拆解框架记录：Agent Loop、工具与扩展机制、沙箱与权限、会话与上下文压缩、协议与前后端解耦、子 Agent 与编排、代码规模与边界。
- 笔记写入本 Project 的 notes，并链接 dsh Project 里已有的相关笔记。

**完成标准：**
- [ ] 本 Project 下有一篇 dsh 架构拆解笔记，覆盖统一拆解框架的各个维度，并注明所读提交和版本。
- [ ] 笔记说明 agent loop、工具注册表、会话日志分别作为插件时如何注册、依赖和卸载。
- [ ] 笔记与 dsh Project 已有材料互相链接，没有重复维护同一份内容。
