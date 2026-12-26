---
metadata:
  edges-type: task
  edges-updated-at: '2026-12-26T16:29:53.714Z'
  edges-title: 深入拆解 OpenAI Codex 的代码架构
  edges-tasks-status: backlog
  edges-task-priority: high
name: 深入拆解_openai_codex_的代码架构
description: 拆解 Codex 的操作系统级沙箱、执行策略与审批，以及 app-server 协议解耦。
---

**背景：**
Codex 是第一梯队重点之一。它用 Rust 实现，仓库按 crate 拆得很细，最值得学的是操作系统级沙箱和把核心通过协议暴露给外部客户端的做法。启动时的核实结果见[总览笔记](<../../../notes/2026-12-27--harness-架构研究总览第一梯队-pi-codex-dsh-与第二梯队-opencode-kimi-code-zcode-minimax-code-step-code/INDEX.md>)。

**目标：**
写出一篇 Codex 架构拆解笔记，重点讲清沙箱与权限、协议解耦这两块。

**动作：**
- 克隆 [openai/codex](https://github.com/openai/codex)，记录所读提交。
- 读 `codex-rs/core/src/`：会话与 turn 的主流程、`exec.rs`、`exec_policy`、`compact*.rs`、hooks。
- 读 `codex-rs/sandboxing/src/`：Linux（bwrap、Landlock 相关）、macOS Seatbelt、Windows 的实现，以及 `manager.rs`、`policy_transforms.rs`。
- 读 `codex-rs/app-server/` 与 `app-server-protocol/`，弄清外部客户端怎么驱动核心；顺带看 `execpolicy/` 和 `rollout/`。
- 按总览笔记里的统一拆解框架记录：Agent Loop、工具与扩展机制、沙箱与权限、会话与上下文压缩、协议与前后端解耦、子 Agent 与编排、代码规模与边界。
- 笔记写入本 Project 的 notes。

**完成标准：**
- [ ] 本 Project 下有一篇 Codex 架构拆解笔记，覆盖统一拆解框架的各个维度，并注明所读提交。
- [ ] 笔记说明一条命令从权限判断、审批到进入各平台沙箱执行的路径。
- [ ] 笔记说明 app-server 协议的角色，以及哪些客户端通过它接入。
