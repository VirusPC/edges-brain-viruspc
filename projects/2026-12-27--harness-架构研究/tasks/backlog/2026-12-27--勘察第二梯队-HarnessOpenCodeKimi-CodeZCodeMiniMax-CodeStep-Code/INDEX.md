---
metadata:
  edges-type: task
  edges-updated-at: '2026-12-26T16:29:52.498Z'
  edges-title: 勘察第二梯队 Harness：OpenCode、Kimi Code、ZCode、MiniMax Code、Step Code
  edges-tasks-status: backlog
  edges-task-priority: medium
name: 勘察第二梯队_harnessopencodekimi_codezcodeminimax_codestep_code
description: 对第二梯队五个 Harness 做源码勘察，并和第一梯队对照。
---

**背景：**
第二梯队重点是 OpenCode、Kimi Code、ZCode、MiniMax Code、Step Code。2026-12-27 已核实五个都有官方开源仓库：OpenCode（anomalyco/opencode，MIT）、Kimi Code（MoonshotAI/kimi-code，MIT）、ZCode（zai-org/ZCode，Apache-2.0）、MiniMax Code（MiniMax-AI/minimax-code，MIT，公开的是部分源码视图）、Step Code（stepfun-ai/Step-Code，MIT，公开源码视图）。其中 Step Code 和 MiniMax Code 基于 Pi，Kimi Code 内置了 Pi 的 TUI 库。详见[总览笔记](<../../../notes/2026-12-27--harness-架构研究总览第一梯队-pi-codex-dsh-与第二梯队-opencode-kimi-code-zcode-minimax-code-step-code/INDEX.md>)。

**目标：**
每个第二梯队 Harness 都有一份源码勘察记录，说清它的架构特点和与第一梯队（尤其是 Pi）的异同。

**动作：**
- 按和 Pi 的关系排序勘察：Step Code → MiniMax Code → Kimi Code → OpenCode → ZCode，每个都记录所读提交。
- Step Code：对照 Pi 的目录，看 `packages/coding-agent/src/features/`、`contracts`、`lark-adapter`、`plugins/` 新增了什么；参考其 `AGENTS.md` 的分层表。
- MiniMax Code：读 `docs/architecture.md`，看 `third_party/pi-mono` 的本地改动记录，以及 `run_code` 程序化工具调用和压缩的实现位置；注明哪些部分没有公开。
- Kimi Code：读 `packages/core` 和 `packages/agent-core-v2`，弄清依赖注入与作用域、XState 状态机在 loop 里的角色。
- OpenCode：读 `packages/core/src/` 的 `session`、`permission.ts`、`agent.ts`、`plugin.ts`，以及 `packages/server`，弄清客户端与服务端的分工。
- ZCode：先读 `docs/architecture/zcode-code-architecture-overview.md`，再看 `apps/zcode-cli/packages/core/src/`；仓库很大，只圈定 Agent 运行时相关范围。
- 按总览笔记里的统一拆解框架记录：Agent Loop、工具与扩展机制、沙箱与权限、会话与上下文压缩、协议与前后端解耦、子 Agent 与编排、代码规模与边界。

**完成标准：**
- [ ] 五个 Harness 各有一份勘察记录（可以合成一篇笔记分节写），都注明所读提交。
- [ ] 每份记录都写明与 Pi 或其他第一梯队项目的对照结论。
- [ ] MiniMax Code 和 Step Code 的记录写明公开源码的边界。
