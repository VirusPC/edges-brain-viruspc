# Harness 运行时内核 Resources

源码锁定（2026-12-03，Asia/Shanghai 读取）：

| 实现 | 仓库 | 提交 | 版本 |
|---|---|---|---|
| pi | [earendil-works/pi](https://github.com/earendil-works/pi)（旧址 badlogic/pi-mono 会跳转） | `4fcd17e92adaf1595e206768dbbd2904b1147595` | `@earendil-works/pi-coding-agent` 1.7.0 |
| dsh | [deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) | `841f76d3c51966375ebed9b25512ebce4ac02079` | 标签 `dsh-v0.2.3-alpha.3` |
| Codex | [openai/codex](https://github.com/openai/codex) 的 `codex-rs/` | `081295be9d4f8733980d003ed84ec17b47834d8b` | main（Cargo 版本为占位 0.0.0） |

## Knowledge

### pi
- [packages/agent/src/agent-loop.ts](https://github.com/earendil-works/pi/blob/4fcd17e92adaf1595e206768dbbd2904b1147595/packages/agent/src/agent-loop.ts)
  通用 loop，约 950 行，三家里最好读。用于：loop 骨架、钩子、截断处理、并行和顺序执行。
- [packages/coding-agent/docs/compaction.md](https://github.com/earendil-works/pi/blob/4fcd17e92adaf1595e206768dbbd2904b1147595/packages/coding-agent/docs/compaction.md)
  官方压缩参考，带切点示意图。用于：触发阈值、切点规则、CompactionEntry、溢出恢复顺序。
- [packages/coding-agent/docs/security.md](https://github.com/earendil-works/pi/blob/4fcd17e92adaf1595e206768dbbd2904b1147595/packages/coding-agent/docs/security.md) 与 [containerization.md](https://github.com/earendil-works/pi/blob/4fcd17e92adaf1595e206768dbbd2904b1147595/packages/coding-agent/docs/containerization.md)
  pi 的安全立场：没有内置审批和沙箱，边界交给 OS 和容器。用于：权限与沙箱对照。
- [packages/coding-agent/docs/session-format.md](https://github.com/earendil-works/pi/blob/4fcd17e92adaf1595e206768dbbd2904b1147595/packages/coding-agent/docs/session-format.md)、[json.md](https://github.com/earendil-works/pi/blob/4fcd17e92adaf1595e206768dbbd2904b1147595/packages/coding-agent/docs/json.md)
  JSONL 会话树和 JSON 事件流。用于：轨迹记录。
- [examples/extensions/subagent](https://github.com/earendil-works/pi/tree/4fcd17e92adaf1595e206768dbbd2904b1147595/packages/coding-agent/examples/extensions/subagent)
  官方子代理示例扩展（核心不内置）。用于：子代理对照。
- 本仓笔记 [Pi 工具包与 Pi Coding Agent](../../.edges/projects/2026-10-28--learning/notes/2026-11-04--pi-工具包与-pi-coding-agent/INDEX.md)：分清 pi-ai / pi-agent-core / pi-coding-agent 三层。

### dsh（DeepSeek Harness）
- [docs/architecture.md](https://github.com/deepseek-ai/deepseek-harness/blob/841f76d3c51966375ebed9b25512ebce4ac02079/docs/architecture.md)
  官方架构总览：核心包、turn flow、session log、seam。用于：所有五块的入口。
- [packages/core/agent-loop/src/agent.ts](https://github.com/deepseek-ai/deepseek-harness/blob/841f76d3c51966375ebed9b25512ebce4ac02079/packages/core/agent-loop/src/agent.ts)
  默认驱动 `ReactLoopAgent`。用于：turn / step、重试分发、max-tokens、工具执行。
- [docs/tool-execution-pipeline.md](https://github.com/deepseek-ai/deepseek-harness/blob/841f76d3c51966375ebed9b25512ebce4ac02079/docs/tool-execution-pipeline.md)、[docs/subsystems/](https://github.com/deepseek-ai/deepseek-harness/tree/841f76d3c51966375ebed9b25512ebce4ac02079/docs/subsystems)（compaction、subagent、sandbox、approval、persistence、session-telemetry、feedback）
  各子系统一手说明。用于：第 2–5 块。
- [packages/compaction/compaction-basic](https://github.com/deepseek-ai/deepseek-harness/tree/841f76d3c51966375ebed9b25512ebce4ac02079/packages/compaction/compaction-basic)
  默认压缩后端，README 记了阈值公式和「默认比例没有语料支撑」。用于：压缩、可深改点。
- 本仓已有 dsh 课程：[teaching/dsh](../dsh/)（日常用法与 profile，锚点 0.2.2-rc.1）、[teaching/dsh-coding-agent-course](../dsh-coding-agent-course/)（控制接口与执行驱动，锚点 39163dd）。本课程只讲内核对照，不重复它们。

### Codex
- [codex-rs/core/src/session/turn.rs](https://github.com/openai/codex/blob/081295be9d4f8733980d003ed84ec17b47834d8b/codex-rs/core/src/session/turn.rs)
  `run_turn` 与 `run_sampling_request`，文件很长，按行号跳读。用于：loop、流式派发、重试、轮中压缩。
- [codex-rs/core/src/compact.rs](https://github.com/openai/codex/blob/081295be9d4f8733980d003ed84ec17b47834d8b/codex-rs/core/src/compact.rs) 与 [prompts/templates/compact](https://github.com/openai/codex/tree/081295be9d4f8733980d003ed84ec17b47834d8b/codex-rs/prompts/templates/compact)
  本地压缩与提示。用于：压缩丢什么、留什么。
- [codex-rs/core/src/agents_md.rs](https://github.com/openai/codex/blob/081295be9d4f8733980d003ed84ec17b47834d8b/codex-rs/core/src/agents_md.rs)、[docs/agents_md.md](https://github.com/openai/codex/blob/081295be9d4f8733980d003ed84ec17b47834d8b/docs/agents_md.md)
  AGENTS.md 发现和预算。用于：上下文组装。
- [codex-rs/core/src/tools/orchestrator.rs](https://github.com/openai/codex/blob/081295be9d4f8733980d003ed84ec17b47834d8b/codex-rs/core/src/tools/orchestrator.rs)、[OpenAI Codex security 文档](https://developers.openai.com/codex/security)
  审批、沙箱选择、拒绝后提权。用于：权限与沙箱。
- [codex-rs/history/src/lib.rs](https://github.com/openai/codex/blob/081295be9d4f8733980d003ed84ec17b47834d8b/codex-rs/history/src/lib.rs)（`RolloutItem`）、[codex-rs/rollout](https://github.com/openai/codex/tree/081295be9d4f8733980d003ed84ec17b47834d8b/codex-rs/rollout)
  rollout 记录。用于：轨迹记录。

## Wisdom (Communities)

- [pi Discord](https://discord.com/invite/3cU7Bz4UPx)（pi README 官方入口）
  用于：问 pi 维护者扩展和 loop 钩子的设计意图。
- [DeepSeek Harness GitHub Discussions](https://github.com/deepseek-ai/deepseek-harness/discussions) 与 [Discord](https://discord.gg/4MrtZUhpxg)（dsh README 官方入口）
  用于：核实 seam 设计、压缩默认值等「作者自述未定」的问题。
- [openai/codex Issues](https://github.com/openai/codex/issues)
  用于：查子代理共享工作树、压缩策略的已知问题和讨论。
- 学习者尚未表态是否参与社区；默认只作资料来源，不代为发帖。

## Gaps

- 三家都只做了静态源码阅读，没有运行验证；性能、成功率、子代理并发冲突的实际表现都还待测。
- Codex 远端压缩（`compact_remote_v2*`）和 guardian 自动审查没有展开读。
- 没有找到三家官方的「轨迹导出给训练」文档；第 5 块的缺口分析是基于数据结构推断的。
- 课程里涉及的公开岗位要求，只来自学习者转述，没有一手 JD。
- 深度讲解 `deep-dives/pi-run-loop.html`：空回复、`pending`/`deferred` 停止原因、pi-ai 的 provider 层重试、abort 后的真实 provider 行为都没有展开或实测；详见该页末尾「未确认清单」。
