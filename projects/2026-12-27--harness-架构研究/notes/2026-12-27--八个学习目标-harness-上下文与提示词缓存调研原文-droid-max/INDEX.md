# 八个学习目标-Harness-上下文与提示词缓存调研原文-Droid-max

> 执行者：Factory Droid (droid exec，模型 claude-opus-5-5，-r max)
> 执行日期：2026-12-27（北京时间）
> 说明：本篇保留执行者完整研究原文，仅对本机绝对路径做了脱敏（替换为 ~/）。

以下报告基于 `~/harness-study/repos` 下 8 个本地完整克隆仓库的源码核查结果撰写，仅覆盖指定的 8 个研究对象，所有结论均落地到具体文件路径、符号名与 commit。

---

# pi 上下文与提示词缓存

## 依据
- 仓库路径：`~/harness-study/repos/pi`
- Git commit：`8af3093bee633776a233e26de5fb3bfd3311e3e6`
- 核心源码文件：
  - `packages/coding-agent/src/core/system-prompt.ts`（`buildSystemPromptSections`, `buildSystemPromptState`, `buildSystemPrompt`, `diffSystemPromptSections`）
  - `packages/coding-agent/src/core/resource-loader.ts`（`loadProjectContextFiles`, `loadContextFileFromDir`, `discoverSystemPromptFile`, `discoverAppendSystemPromptFile`）
  - `packages/coding-agent/src/core/messages.ts`（`convertToLlm`, `COMPACTION_SUMMARY_PREFIX`, `BRANCH_SUMMARY_PREFIX`）
  - `packages/coding-agent/src/core/agent-session.ts`（`_rebuildSystemPrompt`, `_preparePromptAndToolLoadout`, `_installHiddenDeclarationsProjection`, `_installAgentForcedPromptProjection`, `_restoreToolsFromTranscript`, `compact`）
  - `packages/coding-agent/src/core/session-manager.ts`（`buildSessionContext`, `buildSessionProjection`, `buildContextEntries`, `projectContextEntry`, `sessionEntryToContextMessages`）
  - `packages/agent/src/agent-loop.ts`（`streamAssistantResponse`, `withToolChanges`）
  - `packages/ai/src/utils/transcript.ts`（`normalizeContext`, `resolveTranscript`, `collapseSystemMessages`, `resolveTranscriptTools`, `getToolStateChanges`, `declarationsEqual`, `toToolDeclaration`）
  - `packages/coding-agent/src/core/cache-warmer.ts` 与 `packages/ai/src/cache-warming.ts`（`CacheWarmer`, `evaluateCacheWarming`, `getCacheWarmingDelayMs`, `getPromptCacheTtlMs`, `isCacheWarmingReplayable`, `getCacheWarmingRequestOptions`）
  - Provider 序列化：`packages/ai/src/api/anthropic-messages.ts`、`packages/ai/src/api/openai-responses.ts`、`packages/ai/src/api/openai-completions.ts`、`packages/ai/src/api/openai-prompt-cache.ts`、`packages/ai/src/api/bedrock-converse-stream.ts`

## 上下文构成与顺序
1. **Transcript 模型（`TranscriptContext`）**：
   - pi 在内部把上下文统一建模为有序的 transcript 消息流：以首条 `SystemMessage`（包含初始结构化分段 `sections` 与初始工具声明 `toolsAdded`）起头，后续依次是 `user`、`assistant`、`toolResult` 以及对话中段的 `SystemMessage` 增量。
   - 经 `streamAssistantResponse` 执行 `transformContext` -> `convertToLlm` -> `normalizeContext` 后交给各 Provider API 序列化。
2. **System Prompt 分段顺序（`buildSystemPromptSections`）**：
   - `preamble`（无标签开场角色说明）
   - `<tools>`（可用工具摘要）
   - `<rules>`（基于当前工具集拼出的行为规则）
   - `<docs>`（文档路径指引）
   - `<addendum>`（来自 `APPEND_SYSTEM.md` 或配置追加）
   - `<project_context>`（内嵌多条 `<project_instructions path="...">`）
   - `<skills>`（可用技能清单与加载说明）
   - `<model>`（当前模型元信息）
   - `<cwd>`（当前工作目录）
   - 自定义 XML sections
   - **重要特征**：默认系统提示词中**不包含当前时间戳或日期**，避免时间变动破坏前缀。
3. **非 LLM 原生角色映射（`convertToLlm`）**：
   - `bashExecution`、`custom`、`branchSummary`（带 `BRANCH_SUMMARY_PREFIX/SUFFIX`）、`compactionSummary`（带 `COMPACTION_SUMMARY_PREFIX/SUFFIX`）均在送模型前转换为 `user` 消息。

## 初始化写入
- 由 `resource-loader.ts` 在会话启动时从磁盘加载：
  - 系统提示词覆写：`discoverSystemPromptFile`（`SYSTEM.md`）与 `discoverAppendSystemPromptFile`（`APPEND_SYSTEM.md`）。
  - 项目指令文件：`loadProjectContextFiles` / `loadContextFileFromDir` 沿目录层级发现 `AGENTS.override.md`、`AGENTS.md`、`AGENTS.MD`、`CLAUDE.md`、`CLAUDE.MD`。
  - 技能列表、自定义工具与扩展贡献。
- 会话初始化时通过 `buildSystemPromptState` 生成初始 `SystemPromptSections` 并结合初始活跃工具构造首条 `SystemMessage`。

## 后续操作如何改上下文
- **用户消息与工具调用/结果**：按时间顺序追加 `user` -> `assistant` -> `toolResult` 到 JSONL 会话树。
- **中途 System Prompt / 工具集合变化**：
  - `_preparePromptAndToolLoadout` 通过 `diffSystemPromptSections` 将当前 `buildSystemPromptSections` 与 `getCurrentSystemMessage(messages)?.sections` 对比；**不改写头部 `SystemMessage`**，而是向尾部追加一条中段 `SystemMessage`，仅包含变化后的 `sections`（删除的段标记为 `null`）。
  - 工具增删同理，通过 `SystemMessage` 上的 `toolsAdded` / `toolsRemoved` 记录在对话位置中（`withToolChanges`、`getToolStateChanges`）。
- **压缩（Compaction）**：
  - `CompactionEntry` 持久化 `summary`、`firstKeptEntryId` 以及该时间点的快照 `systemMessage`。
  - 重建上下文时 `buildContextEntries` 输出：`[latestCompaction, ...从 firstKeptEntryId 起的保留条目（剔除旧 system 消息）, ...压缩后的新增条目]`，由新的快照 `systemMessage` 重开一个干净的前缀 epoch。
- **恢复与分支（Resume / Branch）**：
  - 基于 JSONL 树节点回放（`buildSessionContext` -> `buildSessionProjection` -> `projectContextEntry`），并调用 `_restoreToolsFromTranscript` 从 transcript 历史恢复当时的工具声明集。

## 提示词缓存相关处理
1. **前缀不可变 + 中段增量协议**：
   - 借助 `resolveTranscript` 与 `resolveTranscriptTools`，在不支持中段变更的路由上才做折叠（`collapseSystemMessages`）；在支持的路由上保持头部 `system` 与初始 `tools` 字节不动。
2. **Provider 级缓存标记**：
   - **Anthropic（`anthropic-messages.ts`）**：为 `params.system` 块、最后一个初始工具（当 `supportsCacheControlOnTools` 为真）以及最后一条 `user`/`system` 消息块挂 `cache_control: { type: "ephemeral", ttl? }`。
   - **Anthropic 中段工具与 Effort 保缓存**：当 `supportsMidConvoSystemMessages && supportsMidConvoToolChanges` 时，顶层 `params.tools` 固定为 `[...initialTools, DEFERRED_TOOL_PLACEHOLDER]`，后续工具变动改为消息流内联的 `tool_addition`（`tool_definition`）与 `tool_removal` 块。当 `supportsMidConvoEffort` 时，顶层 `output_config.effort` 固定在 `"low"`，每轮实际 effort 通过中段 `system` 消息与 `block_binding: { prefix_mismatch_behavior: "drop_block" }` 下发，避免改顶层参数击穿缓存。
   - **OpenAI Responses / Completions（`openai-responses.ts`、`openai-completions.ts`、`openai-prompt-cache.ts`）**：发送 `prompt_cache_key`（经 `clampOpenAIPromptCacheKey(sessionId)` 截断至 64 字符）、`long` 模式下传 `prompt_cache_retention: "24h"` 及 `prompt_cache_options`，并根据路由决定 `resolveTranscriptTools` 策略（`"additions"` 或 `"none"`）。
   - **Bedrock（`bedrock-converse-stream.ts`）**：在 `system` 与最后一条 `user` 消息放置 `cachePoint`（可选 `CacheTTL.ONE_HOUR`）。
3. **主动缓存保活器（`CacheWarmer`）**：
   - `cache-warmer.ts` 与 `cache-warming.ts` 在 TTL 的 90% 处（至少提前 10 秒，见 `getCacheWarmingDelayMs` / `getPromptCacheTtlMs`）评估 `evaluateCacheWarming`，当预期节省费用 `expectedSavings >= $0.05` 且满足空闲 30 分钟 / 流式 60 分钟上限时，以 `maxTokens: 1, disableContinuation: true, maxRetries: 0` 原样重放上一次请求以续期缓存（会跳过 Anthropic 非自适应 budget thinking 等不可重放场景）。

## 没查清的点
- 未完整核对 Google / Vertex 协议在 `packages/ai/src/api/` 下是否也存在显式 cachedContent 资源创建逻辑（本次重点核查了 Anthropic、OpenAI Responses/Completions 与 Bedrock）。

---

# codex 上下文与提示词缓存

## 依据
- 仓库路径：`~/harness-study/repos/codex`
- Git commit：`2c3aa99b28a441c46d5ccff3deb0e794d7cef93b`
- 核心源码文件：
  - `codex-rs/core/src/context/world_state/mod.rs`（`WorldState`, `WorldStateSnapshot`, `WorldStateUpdate`, `Placement`, `render_full`, `render_history_diff`, `render_input`）
  - `codex-rs/core/src/context/world_state/top_level_tools.rs`（`TopLevelToolsState`, `TopLevelToolsSnapshot`, `ToolDeclarations`）
  - `codex-rs/core/src/session/world_state.rs`（`build_world_state_for_step`, `record_input_world_state`, `current_window_uses_incremental_tools`）
  - `codex-rs/core/src/session/mod.rs`（`prepare_initial_context`, `build_initial_context_with_world_state`, `top_level_instructions`）
  - `codex-rs/core/src/session/turn.rs`（`build_prompt`, `run_sampling_request`）
  - `codex-rs/core/src/client.rs` 与 `codex-rs/core/src/client_common.rs`（`Prompt`, `prompt_cache_key`, `ModelClientSession`, `x-codex-turn-state`）
  - `codex-rs/core/src/session/startup_prewarm.rs`（`SessionStartupPrewarmHandle`, `PrewarmInput`）
  - `codex-rs/core/src/session/time_reminder.rs`（`CurrentTimeReminderState`）
  - `codex-rs/core/src/compact.rs`、`codex-rs/core/src/compact_remote_v2.rs`、`codex-rs/core/src/session/rollout_reconstruction.rs`
  - `codex-rs/core/src/context_manager/history.rs`（`ContextManager`, `for_prompt`, `record_items`）
  - `codex-rs/core/tests/suite/prompt_caching.rs`（专用的 prompt caching 回归测试套件）

## 上下文构成与顺序
Codex 支持两种顶层请求布局，由 `current_window_uses_incremental_tools` 切换：
1. **标准 Responses API 布局**：
   - 顶层 `instructions`（`BaseInstructions`）
   - 顶层 `tools`（全量工具 schema）
   - `input: Vec<ResponseItem>`：以 `WorldState::render_full` 生成的初始 `developer` / 上下文 `user` 消息束起头，后接对话与工具调用记录。
2. **Incremental Tools / Responses Lite 布局（`Feature::IncrementalTools`）**：
   - `top_level_instructions` 为 `None`，顶层 `tools` 仅保留托管工具（如 `WebSearch`）。
   - 模型基础指令与工具声明（`ResponseItem::AdditionalTools`）全部迁入 `input` 历史中，交由 `WorldState` 统一管理与追加。
3. **`WorldState` 内部分段顺序（`IndexMap` 插入序）**：
   - `CommandSessionsState` -> `TopLevelToolsState`（仅 incremental 模式）-> `ModelInstructionsState` -> `TokenBudgetContext` -> `ContextWindowGuidanceState` -> `RealtimeState` -> `AgentsMdState` -> `PermissionsState` / `CompactPermissionsState` -> `CollaborationModeState` -> `PersistentModeState` -> `EnvironmentsState`（`cwd`、`shell`、仅日期 `current_date` `YYYY-MM-DD`、`timezone`）-> `EnvironmentsInstructionsState` -> `AppsInstructionsState` -> `PluginsInstructionsState` -> `ToolsState`（延迟命名空间）-> 扩展贡献项 -> `MultiAgentUsageHintState` -> `MultiAgentModeState` -> `ModelCatalogChange`。
   - 各段通过 `Placement`（`Prefix` / `Standalone` / `Mergeable`）决定渲染为独立 item 还是合并进初始前缀束。

## 初始化写入
- 新会话启动时由 `prepare_initial_context` 与 `build_initial_context_with_world_state` 构建初始 `WorldState`，一次性扫描加载：
  - `BaseInstructions` / `ModelInstructionsState`
  - `AGENTS.md` 层次文件（`AgentsMdState`）
  - 权限与沙箱策略、协作/持久模式、运行环境（`cwd`、`shell`、`YYYY-MM-DD` 日期、时区）、App/Plugin 指令、延迟工具命名空间等。
- 通过 `WorldState::render_full` 写入 `ContextManager` 历史头部，并记录基线 `WorldStateSnapshot`（每段保存 SHA-1 `WorldStateHash`）。

## 后续操作如何改上下文
- **每步状态变化（Append-only Diff）**：
  - `build_world_state_for_step` 重新计算当前 `WorldState`，经 `render_history_diff` 逐段比对 `WorldStateSnapshot` 中的 SHA-1 哈希；未变化段不输出，仅将变化的段以新 `ResponseItem` 追加到历史尾部，并通过 `record_input_world_state` 更新快照，绝不回改历史头部。
- **时间提醒**：
  - `EnvironmentsState` 只放日期（`%Y-%m-%d`）；更细粒度时间由 `CurrentTimeReminderState`（`time_reminder.rs`）按间隔门控，在尾部追加提醒。
- **压缩（Compaction）**：
  - 本地与远端压缩（`compact.rs`、`compact_remote_v2.rs`）通过 `build_compaction_replacement_history` 与 `insert_initial_context_before_last_real_user_or_summary` 重建替换历史，在摘要与最新真实用户消息之前重新建立干净的初始上下文。
- **恢复（Resume）**：
  - `rollout_reconstruction.rs` 从 rollout 日志重建 `ContextManager` 历史与对应的 `WorldStateSnapshot`，恢复后继续走增量 diff 而不重写已落盘前缀。

## 提示词缓存相关处理
1. **严格的 Append-only 前缀保护与回归测试**：
   - `WorldState::render_history_diff` 的核心约束就是不修改历史前缀；`codex-rs/core/tests/suite/prompt_caching.rs` 专门断言跨 turn、环境/配置变更、工具增量场景下前缀字节稳定。
2. **缓存键与路由粘性**：
   - `client.rs` / `client_common.rs` 为请求附带会话级稳定的 `prompt_cache_key`（不随单轮覆写波动）、`prompt_cache_ttl` / `prompt_cache_options`，并在单 turn 内透传服务端返回的 `x-codex-turn-state` 头实现路由粘性。
3. **WebSocket v2 增量续传与启动预热（Prewarm）**：
   - `ModelClientSession` 在 WebSocket v2 连接上复用 `previous_response_id`，仅发送自上次响应后的增量 `input`。
   - `startup_prewarm.rs`（`SessionStartupPrewarmHandle`、`PrewarmInput::{Base, History, Restoring}`）在会话新建或恢复阶段就通过 WebSocket v2 发送 `response.create` 且 `generate: false`，提前将基础前缀或恢复历史灌入服务端缓存。

## 没查清的点
- `codex-rs/core/src/compact_remote_v2.rs` 中远端压缩服务端的内部缓存复用细节属于服务端黑盒，本地源码仅可见客户端请求构造（`select_input_compaction` 等）。

---

# deepseek-harness (dsh) 上下文与提示词缓存

## 依据
- 仓库路径：`~/harness-study/repos/deepseek-harness`
- Git commit：`a27af8b2726eccfcbdbffc1c79b5100248bb81bc`（tag：`dsh-v0.4.0-rc.1`）
- 核心源码文件：
  - `packages/core/system-prompt/src/index.ts` 与 `packages/core/system-prompt/src/admission.ts`（`SystemPrompt`, `SECTION_ORDERS`, `CONTEXT_ORDERS`, `orderTools`, `compareNames`, `assembleSystemAdmission`, `replaceSystemPrompt`, `rebuildSystemPrompt`）
  - `packages/core/agent-loop/src/agent.ts` 与 `packages/core/agent-loop/src/runtime-context.ts`（`ReactLoopAgent`, `RuntimeContextProjection`）
  - `packages/core/agent-loop/tests/request-cache.e2e.ts`（真机 API 缓存命中 e2e 测试）
  - `packages/core/session/src/surface.ts`（`SURFACE_EVENT_TYPES`, `isAppendSurfaceEvent`, `isReplacementSurfaceEvent`, `deriveEventMessage`）
  - `packages/context/agent-instructions/src/index.ts`、`packages/context/working-directory-context/src/index.ts`、`packages/context/latest-reminder/src/index.ts`、`packages/context/time-context/src/index.ts`
  - `packages/skill/tool-skill/src/index.ts`
  - `packages/compaction/compaction-basic/src/index.ts`、`packages/compaction/compaction-tool-result-pruner/src/index.ts`、`packages/compaction/compaction-image-offload/src/index.ts`
  - `packages/llm/llm-deepseek/src/adapter.ts` 与 `packages/llm/llm-deepseek/src/serialize.ts`
  - `packages/llm/llm-pi-ai/src/adapter.ts`、`packages/llm/llm-pi-ai/src/context.ts`、`packages/llm/llm-pi-ai/src/prefix-binding.ts`（`bindThinkingToPrefix`）

## 上下文构成与顺序
dsh 采用事件溯源的只追加会话日志（append-only session log），通过 `surface.ts` 将日志投影为模型消息流（`deriveMessages()`）：
1. **System Prompt（严格确定性排序）**：
   - 各 section 按 `SECTION_ORDERS` 数值升序、同阶按 UTF-16 code-unit `compareNames` 排序：`HARNESS_IDENTITY (-1000)` -> `DEPLOYMENT_PERSONA_PREFIX (0)` -> 工具说明段（`1000..3000`）-> `MCP_SERVERS (3100)` -> ... -> `HARNESS_SOURCE (10000)` -> `DEPLOYMENT_PERSONA_SUFFIX (10200)`。
   - **动态运行态刻意移出 System Prompt**：源码中有明确注释 `Process-specific paths and endpoints stay out of the cached system prompt.`，将 `CONTEXT_ORDERS`（`WORKING_DIRECTORY`、`SANDBOX_POLICY`、`APPROVAL_POLICY`、`HARNESS_SOURCE` 等）剥离到对话消息中。
2. **Tool Schemas（严格确定性排序）**：
   - 由 `orderTools` 按预设 `toolOrder` 排列，未列出的 `<unlisted-tools>` 按 code-unit 字典序稳定排序。
3. **对话消息流（Surface 投影）**：
   - 初始 system admission 消息 -> 由各上下文插件持久化的 `user` 消息（`RuntimeContextProjection` 产出的 `<system-reminder>`、`agent-instructions` 的 AGENTS.md/CLAUDE.md、`skill-catalog`、`time-context`）-> 正常 `user` / `assistant` / `tool` 往返 -> 中段 system 增量或最新提醒（`latest-reminder`）。

## 初始化写入
- 新会话启动时：
  - `SystemPrompt` 收集所有静态段并按 `SECTION_ORDERS` 冻结为初始 `system/message` 写入事件流。
  - `RuntimeContextProjection` 首次采样工作目录、沙箱与审批策略等动态上下文，作为持久化 `<system-reminder>` `user` 消息写入。
  - `agent-instructions` 加载项目指令文件（AGENTS.md / CLAUDE.md）、`tool-skill` 写入持久化 `skill-catalog` `user` 消息、`time-context` 写入初始时间上下文。

## 后续操作如何改上下文
- **运行时环境变更**：`RuntimeContextProjection` 使用 `deepEqualJson` 与上次已落盘快照比对，仅在发生实质变化时向日志尾部追加一条新的 `<system-reminder>` `user` 消息。
- **时间刷新**：`time-context` 默认以 10 分钟为刷新周期，未到期不注入，到期只在尾部追加。
- **System Prompt 段变动**：通过 `assembleSystemAdmission` 在尾部追加带替换/退役声明（replacement / retirement notices）的新 `system/message` 增量，**不修改头部**，同时标记 `needsRebuild`，待下次压缩时统一重建干净头部（`rebuildSystemPrompt` / `replaceSystemPrompt`）。
- **压缩与裁剪**：
  - `compaction-basic` 产出替换型 surface 事件（`isReplacementSurfaceEvent`），重置投影起点并触发 `rebuildSystemPrompt`。
  - `compaction-tool-result-pruner` 与 `compaction-image-offload` 负责清理大工具输出与图片卸载。
- **恢复**：直接重放事件日志上的 append / replacement surface 事件即可 100% 还原与上次完全一致的前缀字节。

## 提示词缓存相关处理
1. **前缀不可变为第一公民**：
   - 所有动态信息（cwd、策略、时间、AGENTS.md、skill catalog）外置为持久化 `user` 消息；system prompt 与 tool schema 强制确定性排序；中途 system 变更只追加不覆写。
   - `packages/core/agent-loop/tests/request-cache.e2e.ts` 在真实 API 上断言连续请求 `cacheReadTokens > 0`（对应 `prompt_cache_hit_tokens`）。
2. **`llm-deepseek` 序列化器（`packages/llm/llm-deepseek/src/serialize.ts`）**：
   - 支持 `systemPromptUpdate: 'in-history'`，将中段 `role: 'system'` 消息放置在紧邻的 `user`/工具结果轮次之后。
   - 支持延迟工具加载（`defer_loading: true`）与中段工具变更块 `tool_addition` / `tool_removal`（附带 `anthropic-beta` 的 `MESSAGES_TOOL_CHANGES_BETA`）。
   - DeepSeek 自身 API 为服务端自动前缀缓存，因此 `llm-deepseek/src/serialize.ts` **不发射显式 `cache_control` 字段**。
3. **`llm-pi-ai` 适配层（`packages/llm/llm-pi-ai/`）**：
   - 将显式 `cacheRetention` / `cache_control` 委托给底层 `@earendil-works/pi-ai`。
   - 额外实现 `bindThinkingToPrefix`（`prefix-binding.ts`），对历史前缀做 SHA-256 链式绑定；一旦某条 Anthropic assistant 思考块之前的历史前缀发生变动，自动剥离失效的 thinking signature，防止 API 400 报错。

## 没查清的点
- 未完整核查 `compaction-tool-result-pruner` 与 `compaction-image-offload` 在单轮内触发时是否会因改写历史中的旧工具结果而主动导致当次缓存失效（还是仅在达到阈值/压缩边界才写入 replacement 事件）。

---

# opencode 上下文与提示词缓存

## 依据
- 仓库路径：`~/harness-study/repos/opencode`
- Git commit：`af5bda3928d4ed0e56f322a17b69e6ec3ca4de53`（Effect-based 新架构）
- 核心源码文件：
  - `packages/core/src/session/system-prompt.ts`（`SessionSystemPrompt.make/render`）
  - `packages/core/src/session/context.ts`（`SessionContext.select`, `load`, `replay`, `attachmentPaths`）
  - `packages/core/src/session/model-request.ts`（`baseTranscript`, `replay`, `outputLimit`, `replaceMedia`）
  - `packages/core/src/session/instruction-state.ts`（`observe`, `commit`, `prepare`, `apply`, `initialize`, `advanceEpoch`, `rewind`）
  - `packages/core/src/instructions/builtins.ts`（`core/date`, `core/environment`, `core/temp-dir`）
  - `packages/core/src/instruction-discovery.ts` 与 `packages/core/src/session/cwd-instructions.ts`
  - `packages/core/src/session/affinity.ts`（`SessionAffinity.get`）
  - `packages/core/src/session/compaction.ts`（`SessionCompaction`, `RESERVE_SHARE = 0.15`, `RESERVE_MIN = 16_000`, `precompute`）
  - `packages/core/src/session/runner/llm.ts` 与 `packages/core/src/session/runner/to-llm-message.ts`
  - `packages/ai/src/cache-policy.ts`（`AUTO`, `gatewayCache`）、`packages/ai/src/protocols/utils/cache.ts`（`MAX_BREAKPOINTS = 4`, `cacheControl`, `openAIRequestTTL`）
  - `packages/ai/src/tool-updates.ts`（`planToolUpdates`, `foldToolUpdates`）与 `packages/ai/src/effort-updates.ts`（`applyEffortUpdates`, `resolveEffortUpdates`）
  - `packages/core/src/plugin/provider/prompt-cache-key.ts`

## 上下文构成与顺序
1. **System 段（`baseTranscript` in `model-request.ts`）**：
   - 拆成两个独立的 `SystemPart`（供缓存断点精细切分）：
     1. **Part 1（Agent 基础提示词）**：若 agent 自定义了 `agent.system` 则用之，否则为 `SessionSystemPrompt.make(toolNames)`（`system.txt` + `${OPENCODE_TOOL_GUIDANCE}`）。
     2. **Part 2（有序拼装的初始 Instructions 基线）**：在 `SessionContext.select`（`context.ts:266-282`）中明确注释「按跨会话共享程度从高到低排序以最大化可复用前缀」，顺序严格为：
        - `CodeModeInstructions`（code-mode 工具目录）
        - `CodeModeAgents.instructions`
        - `mcp` 指令摘要
        - `references` 指令摘要
        - `skills` 摘要（受权限策略过滤）
        - `machines` 配对机器信息
        - `discovery`（全局及项目 `AGENTS.md` / 回退 `CLAUDE.md`）
        - `builtins`（`core/date` 仅精确到天 `toDateString()`、`core/environment` `<env>`、`core/temp-dir`）
        - `cwd`（非默认工作目录对应的指令文件）
        - `entries`（会话级动态注入条目）
        - `AgentInstructions`（放最后：切换 Agent 时前面全部共享指令仍保持缓存命中）
2. **Tools 与 Messages**：
   - 顶层 `tools` 列表 + 由 SQLite `SessionMessageTable` 经 `SessionHistory.entriesForRunner` 与 `toLLMMessages` 投影出的 `user` / `assistant` / `tool` / 中段 `system` 标记（工具/effort/指令变更）。

## 初始化写入
- 新会话首次调用 `InstructionState.observe` 与 `commit` 时，并行读取上述所有 `Instructions` 源，将内容哈希落盘到 SQLite `InstructionBlobTable` 与 `InstructionStateTable`（`initial_values` 与 `current_values`，同时发布带 `metadata.instructions.initial = true` 的 `SessionEvent.InstructionsUpdated` 基线事件）。
- 该基线在整个 epoch 内固定作为 `SystemPart[1]` 渲染，不再变动。

## 后续操作如何改上下文
- **指令/环境/日期/AGENTS.md 变更**：
  - `InstructionState.observe` 将实时读取结果与 `InstructionStateTable.current_values` 比对；有差异时冻结渲染后的差异文本（`renderUpdateText`）并发布持久化事件 `SessionEvent.InstructionsUpdated` 作为按时间序排布的历史消息，绝不回头修改 `initial_values`。
- **中途工具变更与 Effort 变更**：
  - 通过消息流中的 `SystemMessage` 携带 `tools`（`Message.tools`）或 `EffortPart`（`Message.effort`）标记。
  - `planToolUpdates` 检查协议是否支持原位下发（`add`/`replace`/`remove`）：支持则保持顶层 `tools` 不动、保留中段标记；不支持才将标记折入顶层 `tools`。
  - `resolveEffortUpdates` / `applyEffortUpdates` 同理：支持原位 effort 更新的协议冻结顶层 effort，降低缓存失效。
- **压缩与后台预计算（Compaction）**：
  - 压缩时预留 `RESERVE_SHARE = 0.15`（最少 `16_000` tokens），注释明确指出留足余量是为了让压缩前的完整对话可以原样发给压缩请求以复用缓存；同时支持后台 `precompute`。
  - 压缩完成后调用 `InstructionState.advanceEpoch`，把 `current_values` 提升为新 epoch 的 `initial_values`，并由 `to-llm-message.ts` 将检查点包装为 `<conversation-checkpoint>`（含 `<summary>`、`<recent-context>`、`<subagents>`、`<background-work>`）。
- **回退（Revert）与恢复（Resume）**：
  - `InstructionState.rewind` 在回退后仅重算存活的更新，尽可能保留原 `initial_values` 基线以保住 prompt cache；只有 epoch 起点也被删时才清空重建。
  - `SessionContext.attachmentPaths` 对同一批附件生成确定性文件名，确保 runner、compaction 和 generate 三条路径复用相同前缀。

## 提示词缓存相关处理
1. **自动 4 断点策略（`packages/ai/src/cache-policy.ts` & `protocols/utils/cache.ts`）**：
   - 默认策略 `AUTO = { tools: true, system: true, messages: { tail: 1 } }`，上限 `MAX_BREAKPOINTS = 4`，分别落在：
     1. 最后一个 tool 定义；
     2. 第一个 `system` part（跨会话共享的 base prompt）；
     3. 最后一个 `system` part（项目/会话指令基线，若与第一个不同）；
     4. 对话尾部消息（每步工具结果后向后推进）。
   - `gatewayCache` 针对不同模型家族做差异适配（如 Anthropic 与 Qwen 开启，避开 Gemini 在尾部打断点的限制）。
2. **缓存路由亲和性与 Key（`session/affinity.ts`、`prompt-cache-key.ts`）**：
   - `SessionAffinity.get` 让子会话复用父会话 ID、fork 会话复用源会话 ID 作为 provider 缓存路由亲和键。
   - `openAIRequestTTL` 映射 `prompt_cache_retention: "24h"` 或 `prompt_cache_options: { ttl }`。
3. **跨路径前缀对齐**：
   - Runner 主循环、Compaction 请求、Generate 请求共享相同的 `system` 与确定性 `attachmentPaths`，以及原位工具/effort 增量机制（`tool-updates.ts`、`effort-updates.ts`）。

## 没查清的点
- 未逐一核对 `packages/ai/src/protocols/` 中所有第三方协议适配器（除 OpenAI / Anthropic / Gateway 通用逻辑外）对 `CacheHint` 与 `Message.tools` 原位下发的各自能力声明表。

---

# kimi-code 上下文与提示词缓存

## 依据
- 仓库路径：`~/harness-study/repos/kimi-code`
- Git commit：`2cbcdfaebed7f4e3c0bf5197b43aa2b31f3abab9`
- 核心源码文件：
  - `packages/agent-core-v2/src/app/agentProfileCatalog/profile-shared.ts` 与 `system.md`（`renderSystemPromptResult`, `renderAgentProfilePrompt`）
  - `packages/agent-core-v2/src/session/agentLifecycle/profile/profiles.ts`（`agent`, `coder`, `explore` profile）
  - `packages/agent-core-v2/src/agent/profile/context.ts` 与 `profileOps.ts`（`prepareSystemPromptContext`, `loadAgentsMdDetailed`, `ProfileBind`, `ConfigUpdate`）
  - `packages/agent-core-v2/src/agent/changeNotifier/changeNotifierService.ts`（`AgentChangeNotifierService`, `seedBeliefs`, `syncAgentsMdSnapshot`）
  - `packages/agent-core-v2/src/features/reminder/reminderService.ts`、`systemReminder.ts` 与 `features/dateChange/dateChangeService.ts`（`AgentDateChangeService`）
  - `packages/agent-core-v2/src/features/toolSelect/toolSelectService.ts`、`dynamicTools.ts`、`toolSelectOps.ts`（延迟工具加载 `SelectTools`）
  - `packages/agent-core-v2/src/agent/loop/requestObservation.ts` 与 `llmRequestOps.ts`（`AgentLoopRequestObserver`, `trackCacheBreak`, `CACHE_BREAK_MIN_DROP_TOKENS = 2000`, `CACHE_BREAK_DROP_RATIO = 0.95`）
  - `packages/agent-core-v2/src/features/usage/agent/cacheProbe.ts` 与 `cacheProbeService.ts`（`AgentCacheProbeService`, `prompt_cache_probe`）
  - `packages/agent-core-v2/src/features/compaction/fullCompactionService.ts` 与 `agent/contextMemory/compactionHandoff.ts`（`buildContextCompactionShape`）
  - `packages/core/src/llm/protocol/pipeline.ts` 与各协议下沉：`packages/core/src/llm/builtin/protocol/anthropic/lower.ts`（`annotateCache`, `CACHE_CONTROL`, `anthropicPipeline`）、`openai/lower.ts`、`openai-responses/lower.ts`

## 上下文构成与顺序
1. **System Prompt（事件化绑定在 `ProfileBind` / `ConfigUpdate` 中）**：
   - `renderSystemPromptResult` 基于 `system.md` 模板渲染：产品名与角色声明 -> `role_additional`（子代理交接说明等）-> 沟通规范 -> 工具使用规范（声明 `<system-reminder>` 为权威指令）-> `coding_section` -> 风险操作规则 -> `delivering_work_section` -> 上下文管理说明 -> 末尾拼接组织级策略（`renderOrganizationInstructions`）。
   - 环境快照（目录列表 `cwdListing`、额外工作目录）与 `AGENTS.md`（优先 `.kimi-code/AGENTS.md` 及 `AGENTS.md` / `agents.md`）由 `prepareSystemPromptContext` 准备，并在首次 `ProfileBind` 时写入事件流，后续通过 reminder 机制做增量同步而非直接改写 system prompt。
2. **Tools（含动态 `ToolSelect`）**：
   - 按 Agent Profile 定义基础工具白名单（`AGENT_TOOLS` / `CODER_TOOLS` / `EXPLORE_TOOLS`）。
   - `AgentToolSelectService` 支持将可加载工具（如 MCP 工具）做成延迟加载模式：通过 `LOADABLE_TOOLS_VARIANT` 提醒通告可用名称，模型调用 `SelectTools` 后才把对应 schema 动态展开进上下文，减少初始工具 schema 体积并保持初始工具集稳定。
3. **对话消息与 State Reminders**：
   - `user` / `assistant` / `tool` 历史消息流；动态运行态信息（日期变更、工作目录迁移、`AGENTS.md` 变更、todo、环境快照等）均包装为 `<system-reminder>` 的 `user` 消息（带 `origin: { kind: 'injection', variant, disclosure }`）追加进对话。

## 初始化写入
- 会话建立或首次恢复 Agent 时，执行 `prepareSystemPromptContext` 并行扫描工作目录结构（折叠 `.git`、`node_modules` 等）、递归发现全局及项目 `AGENTS.md`（单文件推荐上限 32 KiB）与附加目录。
- 生成 `ProfileBind` 持久化事件，固化 `systemPrompt`、`agentsMdPaths`、`activeToolNames`、`disallowedTools` 等，同时由 `AgentChangeNotifierService.seedBeliefs` 记录初始 `AGENTS.md` 文件内容 SHA-256 哈希快照。

## 后续操作如何改上下文
- **动态状态提醒（`AgentReminderService`）**：
  - 在 `step.starting` 时执行已注册的 `StateReminderEntry`（含优先级排序，如 `date_change: -2`、`workdir_moved: -1`）与普通 `ContextInjectionProvider`。
  - 每个状态提醒通过 `ReminderFold` 从当前历史折叠出「模型已知的最后状态」（例如 `AgentDateChangeService` 折叠上次 `localDate` + `timeZone`），仅当实时状态偏离基线时，在尾部追加一条 `<system-reminder>` `user` 消息，不触碰历史前缀。
- **用户消息 / 工具结果 / 投影修复**：
  - 正常追加；发给底层 LLM 前经协议层 legality pipeline 检查并做线格式合法化（异常结构修复通过 `reportProjectionRepairs` 记日志与遥测，媒体超限可触发 `media-degraded` / `media-stripped` 重试投影）。
- **压缩（Compaction）**：
  - `FullCompactionService` 调用 `buildContextCompactionShape` 结合 `CompactionRetentionStrategy`（如 `HEAD_TAIL_RETENTION_STRATEGY_ID`），生成 `<summary>...</summary>` 摘要消息并按预算保留受保护的尾部及部分真实用户输入，写入 `ContextApplyCompaction` 事件；压缩请求本身带 `promptCacheProbe: 'compaction'` 以便观测压缩调用的缓存命中率。
- **恢复与分叉（Resume / Fork）**：
  - 通过事件日志重放还原 `ProfileBind`、历史消息、`ChangeNotifierSnapshotEvent` 与 `ToolSelect` 状态；`AgentCacheProbeService` 在恢复或 fork 后的首条 turn 自动上报 `prompt_cache_probe`（含 `source: 'resume' | 'fork'` 与 `gap_ms`）。

## 提示词缓存相关处理
1. **协议层缓存控制（`packages/core/src/llm/builtin/protocol/`）**：
   - **Anthropic（`anthropic/lower.ts`）**：
     - `flatten` 为 `system` 文本块自动挂 `cache_control: { type: 'ephemeral' }`；
     - `annotateCache` 为最后一个 tool 定义和最后一条消息的最后一个可缓存内容块（`text`/`image`/`document`/`tool_use`/`tool_result` 等）挂 `cache_control: { type: 'ephemeral' }`；
     - `anthropicPipeline.cacheKey` 将 `cacheKey` 映射为 `{ metadata: { user_id: key } }`；
     - 同时支持 `CONTEXT_MANAGEMENT_BETA` 的 `clear_thinking_20251015` 编辑策略。
   - **OpenAI Chat / OpenAI Responses（`openai/lower.ts`, `openai-responses/lower.ts`）**：
     - `cacheKey` 统一映射为请求体字段 `{ prompt_cache_key: key }`（如 `autoReview` 使用 `${sessionId}:kc_auto_review`）。
2. **线上缓存断裂自动检测（`requestObservation.ts:trackCacheBreak`）**：
   - 每次请求记录 `toolsHash`（SHA-256）、`systemPromptHash`、`historyHash` 与 `inputCacheRead`。
   - 同一 `contextRevision` 下，若 `currRead` 相对上次 `prevRead` 或 `prevTotal` 跌破 `0.95`（`CACHE_BREAK_DROP_RATIO`）且绝对跌幅超 `2000` tokens（`CACHE_BREAK_MIN_DROP_TOKENS`），自动上报 `cache_break_detected` 遥测事件，并携带 `tools_match`、`system_prompt_match`、`history_prefix_match`、`gap_ms` 精确定位是工具变了、系统提示变了、历史前缀变了还是缓存自然过期。
3. **Resume / Fork / Compaction 专项探针**：
   - `AgentCacheProbeService` 与 `FullCompactionService` 专门埋点 `prompt_cache_probe`，持续量化恢复、分叉与压缩场景的实际缓存命中率。

## 没查清的点
- 主对话循环（非 `autoReview`）在 `agent-core-v2` 中具体把什么值赋给 `LlmRequest.model.cacheKey` 未完全追到底层调用点（已确认协议管线 `pipeline.ts` 支持消费 `model.cacheKey` 且 `sessionReviewService.ts` 显式传入了 `${sessionId}:kc_auto_review`）。

---

# ZCode 上下文与提示词缓存

## 依据
- 仓库路径：`~/harness-study/repos/ZCode`（实际 coding harness 代码位于 `apps/zcode-cli/`）
- Git commit：`82a618d43999f50b22115cfba5d602ec2c6b9e8b`（v4.2.0）
- 核心源码文件：
  - `apps/zcode-cli/packages/core/src/context/builder.ts`（`ContextBuilder`, `assembleSystemMessages`, `buildMetaUserAttachments`, `orderSectionsForInjection`, `RUNTIME_ANNOUNCED_SOURCES`）
  - `apps/zcode-cli/packages/core/src/context/sections/current-date.ts`（`buildCurrentDateSection`）
  - `apps/zcode-cli/packages/core/src/runtime/helpers/provider-request-messages.ts`（`buildProviderRequestMessages`, `finalizeLatestNonSystemMessageCacheControl`, `separateUserTextBeforeUserInput`, `foldRemindersIntoToolResults`）
  - `apps/zcode-cli/packages/core/src/runtime/helpers/provider-mid-conversation-system.ts`（`projectMidConversationSystemEntries`）
  - `apps/zcode-cli/packages/core/src/compact/microcompact.ts`（`maybeLocalMicrocompactMessages`, `MICROCOMPACT_CLEARED_TOOL_RESULT_MESSAGE`）
  - `apps/zcode-cli/packages/core/src/agent/compact-session.ts`（`compactActiveSessionMessages`, `compactPreservedSegmentMessages`）
  - `apps/zcode-cli/packages/adapters/src/model/transform.ts`（`toAiSdkMessages`, `providerOptionsForCacheControl`）
  - `apps/zcode-cli/packages/adapters/src/model/system-message-compat.ts`（`normalizeOpenAiCompatibleSystemMessages`）
  - `apps/zcode-cli/packages/adapters/src/model/tool-search.ts`（`resolveToolSearchCapability`, `toolSearchHeaders`, `resolveModelRequestCapabilities`, `TOOL_SEARCH_BETA`）
  - `apps/zcode-cli/packages/adapters/src/model/anthropic-request-metadata.ts`（`createAnthropicRequestMetadataUserId`）
  - `packages/shared/src/zcode-protocol-v4/context-composition/contract.ts`（11 类细粒度上下文构成统计 schema）

## 上下文构成与顺序
ZCode 通过 `ContextBuilder` 将所有上下文段按 `(injectionTarget, cacheHint)` 四象限排序（`orderSectionsForInjection`）：
1. **`system` + `stable`**（稳定系统段）：
   - `cli_prefix`（产品前缀，独立成第一条 `system` 消息，不加断点）
   - 稳定身份与行为主体（`IdentitySection` 或 `Custom System Prompt` 或 `WorkflowActorIdentitySection`，合并为第二条 `system` 消息并带 `cacheControl: { type: "ephemeral" }`）
2. **`system` + `dynamic`**（动态系统段）：
   - Desktop 上下文、`DynamicBehaviorSection`、`SessionGuidanceSection`、项目 Memory 引导段、`ContextManagementSection`、`FinishingWorkSection`、`MemoryNotesSection`、`TotalTokensSection`、Git 系统上下文；合并为第三条 `system` 消息（带显式 `\n\n` 左边界与 `cacheControl: { type: "ephemeral" }`）。
   - 工具说明由 model request 的 `tools` 字段承载，不再镜像进 system prompt。
3. **`meta_user` + `stable` / `dynamic`**（移出 system 的运行态公告）：
   - `request_user_context`（工作区指令文件如 `AGENTS.md`/`CLAUDE.md` 与项目记忆索引 `memoryIndexContent`）作为 `context_prefix` 附件。
   - `env_info`、`desktop_context`、`model`、`current_date`（`Today's date is YYYY-MM-DD.`）由运行时按事实宣告（`RUNTIME_ANNOUNCED_SOURCES`），不进 system prompt。
   - Skills 目录同样不在 `ContextBuilder` 中静态渲染，而是由 runtime 的 `skills_listing` 收集器按实时目录以增量方式追加。
4. **对话历史与投影消息**：
   - 经过 `buildProviderRequestMessages` 投影为标准消息序列，支持细粒度 11 类上下文构成观测（`system_prompt`、`meta_user_context`、`skills`、`tool_prompt`、`system_tool_schemas`、`mcp_tool_schemas`、`app_tool_schemas`、`deferred_tool_schemas`、`reminders`、`compact_summary`、`messages`）。

## 初始化写入
- 新会话启动时由 `ContextBuilder.build()` 生成分段的 `systemMessages` 与 `metaUserAttachments`（包含 `context_prefix` 与 `session_context`），并在首轮运行时追加 `RUNTIME_ANNOUNCED_SOURCES`（环境、模型、当前日期）与 `skills_listing` 初始目录；随后持久化到 SQLite session store（`packages/adapters/src/storage/session-store`）。

## 后续操作如何改上下文
- **协议感知的消息投影（`buildProviderRequestMessages`）**：
  - 第一步按能力裁掉无可见内容的纯思考/空白 assistant 消息（`dropReasoningOnlyOrBlankAssistants`，仅 Anthropic Messages 开启），避免中段 system 锚点错位导致 400。
  - **Mid-Conversation System（MCS）投影**：`projectMidConversationSystemEntries` 将属于 MCS 来源的系统提醒汇总到合法锚点（assistant 或 system 边界），避免插断一组连续 tool results；无合法锚点时降级为一条 `user` reminder。
  - **按协议区分提醒折叠与补换行**：Anthropic Messages 开启 `foldRemindersIntoToolResults`，将紧随工具结果的提醒并入 tool result 并在后续 user 输入前补换行；OpenAI 兼容协议刻意关闭此合并，源码明确注释：「OpenAI 兼容协议不合并 user，补了只会改写上一次请求的最后一块，读不到前缀缓存」。
- **两级压缩（Microcompact + Full Compact）**：
  - **Microcompact（`compact/microcompact.ts`）**：当上下文达到自动压缩阈值的 90%（或距阈值 2000 tokens，或空闲超 60 分钟）时，保留最近 5 条工具结果，将更早的可压缩工具（`Read`/`Bash`/`Grep`/`Glob`/`WebFetch`/`WebSearch`/`Edit`/`Write`/`ApplyPatch`）结果替换为 `[Old tool result content cleared]`。
  - **Full Compact（`agent/compact-session.ts`）**：写入带 `compactBoundary` 的 compaction part，重建活动消息为 `[compactLeadingMessageIds 声明的请求前公告, summary 消息, 可选 preservedSegment 保留段, 新消息]`；压缩摘要请求支持 `skipCacheWrite: true`。
- **恢复（Resume）**：
  - 从 SQLite session store 经 `session-history-hydrator.ts`、`read-file-state-hydrator.ts`、`tool-search-hydration.ts` 冷恢复活动消息段（基于 `compactActiveSessionMessages` 跳过已压缩区并还原保留段）。

## 提示词缓存相关处理
1. **三段式 System 缓存边界 + 尾部非 System 断点**：
   - `ContextBuilder.assembleSystemMessages` 对 `stableBodyContent` 与 `dynamicSystemContent` 分别标注 `cacheControl: { type: "ephemeral" }`。
   - `finalizeLatestNonSystemMessageCacheControl` 先清除旧的非 system 消息缓存标记，再将断点放在最后一条非 system 消息上；当 `skipCacheWrite: true`（如发起 compact 摘要请求时），故意将断点**前移一条**到 compact prompt 之前的真实历史末尾，避免为一次性的压缩提示词白交 cache write 费用。
2. **Vercel AI SDK 适配器下沉（`adapters/src/model/transform.ts` & `system-message-compat.ts`）**：
   - `providerOptionsForCacheControl` 将 `message.cacheControl` 转为 `{ providerOptions: { anthropic: { cacheControl } } }`。
   - `normalizeOpenAiCompatibleSystemMessages` 仅在 `openai-compatible` 序列化边界将开头多段 `system` 合并为一条，从而保留 Core 层为 Anthropic 缓存边界设计的多段切分。
   - `anthropic-request-metadata.ts` 通过 `metadata.user_id`（JSON 含 `device_id`、`session_id`）做会话归因。
3. **延迟工具搜索（`tool-search.ts`）**：
   - 对 Anthropic Messages 协议 + Zhipu Coding Plan 默认启用 `TOOL_SEARCH_BETA`，减少初始工具 schema 的前缀体积与变动频率，并在工具加载成功后于消息投影阶段注入 `Tool loaded.`。

## 没查清的点
- 未发现 ZCode 对 OpenAI Responses / Completions 显式透传 `prompt_cache_key` 或 `prompt_cache_retention` 字段（`transform.ts` 中 `providerOptionsForCacheControl` 仅输出了 `anthropic.cacheControl`）；对非 Anthropic 端点是否依赖服务端自动前缀缓存需结合具体网关确认。
- Microcompact 触发后直接将旧工具结果替换为占位字符串，会改动历史前缀；未核查其与「空闲超 60 分钟（缓存大概率已过期）」触发条件之外的阈值触发是否会主动权衡缓存损失。

---

# minimax-code 上下文与提示词缓存

## 依据
- 仓库路径：`~/harness-study/repos/minimax-code`
- Git commit：`83d6ef829e74471eef2ab0adfac9fad361c71967`
- 核心源码文件：
  - `packages/harness/src/agent-host/preparation/system-prompt/compose-system-prompt.ts`、`prompt-blocks.ts`、`memory-blocks.ts`（`composeSystemPrompt`, `composeSystemPromptSections`）
  - `packages/harness/src/agent-host/execution/turn-state-layer/prefix-freeze.ts`（`FrozenTurnPrefixes`, `resolvePromptCacheTtlMs`, `MESSAGES_PROTOCOL_PROMPT_CACHE_TTL_MS`, `PrefixRefreshReason`）
  - `packages/harness/src/agent-host/execution/turn-state-layer/turn-state.ts`（`resolveTurnPrefix`, `prepareTurnStateLayer`）
  - `packages/harness/src/agent-host/execution/turn-state-layer/state-delta-message.ts`（`createStateDeltaMessage`, `createRecallPointersMessage`, `STATE_DELTA_MESSAGE_ID_PREFIX`）
  - `packages/harness/src/compaction/execution/checkpoint-shared-prefix.ts`（`resolveCheckpointSharedPrefix`, `buildSharedPrefixCheckpointContext`, `sharedPrefixToolCallFallback`）
  - `packages/harness/src/engine/kernel/compaction.ts`（`createCompactionDependencies`, `createRunMainRequestProjection`）
  - `packages/local-runtime-v2/src/service/working-state/render.ts`（`renderWorkingStateHeader`, `truncateByTiers`）
  - `packages/local-runtime-v2/src/service/llm-context-inspector/prefix-comparator.ts`（`compareContextPrefix`, `PrefixRelation`, `EpochReason`）
  - `packages/agent-core/src/pi-turn-runner/llm.ts`（`composeStreamFn`, `withCacheRetention`, `setLLMHook`）与 `thinking-prefix-binding.ts`（`hasThinkingPrefixBinding`）

## 上下文构成与顺序
1. **System Prompt 分层顺序（`composeSystemPromptSections`）**：
   - 若交互式主 Agent 配置了 `rawSystemPrompt` 则整体替换；否则按固定层序拼接（各层可经 `SystemPromptLayerSwitches` 开关）：
     1. Identity 层（`corePrompt` + runtime rules + `appendSystemPrompt` + `globalInstructions` + `projectInstructions`）
     2. `environment` 层（`environmentContextBlock`）
     3. 非交互表面专属 `# Session Context`（`surfacePrompt` + `sessionPrompt`）
     4. `memory` 层（`<user_profile>`、`<daily_digest>`、`<available_memory_topics>`、`<agent_memory_note>` 等）
     5. `skills` 层（`skillsCatalog`）
     6. `subagents` 层（`subagentCatalog`）
     7. `coordinatorMemory` 层
   - 同时产出 `ContextUsagePromptRange[]` 供上下文用量分项统计。
2. **Tools 与运行底座**：
   - 底层基于 `@earendil-works/pi-agent-core` 与 `@earendil-works/pi-ai` 运行。
3. **对话历史与隐藏增量消息**：
   - 常规 `user` / `assistant` / `toolResult` 消息流。
   - 在每轮用户输入或事件消息前，可插入宿主私有的隐藏 `StateDeltaMessage`（`role: 'custom'`, `display: false`, ID 前缀 `msg-delta-`），包括 `<wake reasons="...">` 唤醒状态变化与 `<bunny-recall>...</bunny-recall>` 早前对话召回指针；发往模型时转为 `user` 角色文本，不污染用户消息本身。

## 初始化写入
- 会话首个 Turn 执行 `composeSystemPromptSections` 组装系统提示词，解析活跃工具列表，并由 `FrozenTurnPrefixes`（进程内按 `sessionId` 维护）记录该会话的**冻结基线**（`FrozenPrompt` + `FrozenTools` + `modelKey` + `memoryEpoch` + `toolSettingsEpoch`），触发原因为 `'first-turn'`。

## 后续操作如何改上下文
- **段内前缀冻结（`FrozenTurnPrefixes`）**：
  - 在同一段（segment）内，即使记忆被 Agent 自身 `remember` 改写、或者时间流逝，系统提示词与工具定义依然保持与首轮**逐字节一致**（`freezeTool` 直接复用冻结时的 `frozenTool.def`）。
  - 实时变化的工作状态（Working State 账本增删改、唤醒原因、召回指针）改由 `StateDeltaMessage` 作为尾部增量消息写入规范历史，不回改头部。
  - 仅在以下明确刷新点才重渲染前缀（`PrefixRefreshReason`）：`'first-turn'`、`'segment-rebuild'`、`'cache-expired'`（按 TTL 判断缓存已过期）、`'model-changed'`、`'memory-edited'`（用户在设置中手动编辑/删除记忆）、`'memory-readable'`（此前不可读的记忆恢复可读）、`'tool-settings-changed'`（用户在设置中改了插件或 MCP）。
- **压缩（Compaction / Checkpoint）**：
  - 支持两种 checkpoint 形状：
    1. **共享前缀模式（`checkpointRequestShape === 'shared_prefix'`）**：`buildSharedPrefixCheckpointContext` 原样复用主请求的 `sessionId`、`systemPrompt`、`tools` 与 `projectRequestMessages` 投影结果，仅在末尾追加一条 checkpoint 控制消息以直接命中主循环已写入的提示词缓存；若模型误触发了 tool call（`sharedPrefixToolCallFallback`），再自动回退到隔离模式重试。
    2. **隔离模式**：使用独立摘要系统提示词且不带工具；若模型具有 `hasThinkingPrefixBinding`（如 Claude 家族），则主动剥离因前缀变化而失效的已签名 thinking 块。
  - 压缩后开启新 segment，写入包含分层截断工作状态账本（`renderWorkingStateHeader`）的 handoff header，并触发前缀重新冻结（`'segment-rebuild'`）。
- **恢复（Resume）**：
  - `FrozenTurnPrefixes` 是进程内状态，进程重启后会重新渲染前缀（源码注释指出重启时 provider 缓存大概率已冷）。

## 提示词缓存相关处理
1. **TTL 感知的前缀冻结策略（`prefix-freeze.ts`）**：
   - `resolvePromptCacheTtlMs` 区分路由缓存寿命：Messages 协议默认 5 分钟（`short`），请求显式指定 `cacheRetention: 'long'` 时为 60 分钟；托管路由与 Responses 协议在无实测值时不按时间触发刷新。
   - 只要在缓存有效期内，坚决不因非紧急变化重渲染 system prompt 与 tools，最大化缓存命中。
2. **共享前缀压缩请求（`checkpoint-shared-prefix.ts`）**：
   - 通过让压缩摘要请求与主请求共用完全一致的 `sessionId` + `systemPrompt` + `tools` + 投影后历史前缀，消除压缩瞬间的巨额重新 prefill 成本。
3. **底层 `cacheRetention` 透传与前缀绑定保护**：
   - `composeStreamFn` 通过 `withCacheRetention` 将 `cacheRetention`（`'none' | 'short' | 'long'`）透传给 `@earendil-works/pi-ai` 执行各 provider 的 `cache_control` / `prompt_cache_key` 序列化。
   - `hasThinkingPrefixBinding` 保护签名思考模型不被请求级临时改写（如临时图片占位替换）破坏前缀。
4. **内置前缀一致性诊断器（`prefix-comparator.ts`）**：
   - `compareContextPrefix` 在抓取到的原始请求体 JSON 上按 `tools` -> `system` -> `messages` 顺序对比相邻两次调用（剔除 `cache_control` 标记以免误报），自动归类为 `EPOCH_START` / `IDENTICAL` / `APPEND_ONLY` / `DIVERGED` / `NOT_COMPARABLE`，并在分叉时给出精确到 RFC 6901 JSON Pointer 的 `firstDifferencePointer`。

## 没查清的点
- `packages/harness/src/agent-host/execution/turn-state-layer/prefix-freeze.ts` 注释指出该冻结机制主要面向主会话（"Bunny's main conversation"），对普通非主会话/子任务 Turn 是否默认启用冻结未逐一核对全部调用方。
- 底层 provider 协议的精确 `cache_control` 落点由外部依赖 `@earendil-works/pi-ai` 实现，不在本仓库源码内直接展开。

---

# Step-Code 上下文与提示词缓存

## 依据
- 仓库路径：`~/harness-study/repos/Step-Code`
- Git commit：`ed1d6c0a8b6323ec6b0053acafe8b02e1b7e7239`
- 核心源码文件：
  - `packages/coding-agent/src/core/system-prompt.ts`（`buildSystemPrompt`, `localCalendarDate`, `promptDate`, `runtimeDateContext`）
  - `packages/coding-agent/src/core/agent-session.ts`（`AgentSession`, `_warmSummaryRequest`, `_cachedClmContext`, `promptCacheTtlMs`）
  - `packages/coding-agent/src/core/compaction/compaction.ts`（`WarmSummaryRequest`, `compact`, `prepareCompaction`）
  - `packages/coding-agent/src/core/compaction/live-context/auto-compaction.ts`（`AutoClmController`, `cachedContext`）、`stable-notices.ts`（`StableContextNotices`）、`manager.ts`（`LiveContextManager`）
  - `packages/providers/src/api/anthropic-messages.ts`（`getCacheControl`, `markCacheBreakpoint`, `skipFinalCacheWrite`, `TOOL_SEARCH_BETA`, `splitDeferredTools`）
  - `packages/providers/src/api/openai-responses.ts`、`openai-completions.ts`、`openai-prompt-cache.ts`、`simple-options.ts`（`resolveCacheRetention`, `promptCacheTtlMs`）

## 上下文构成与顺序
Step-Code 承袭 `pi` 的整体分层（`agent-core` + `coding-agent` + `providers`），但在日期稳定性、Live Context 管理与缓存感知压缩上做了显著扩展：
1. **System Prompt 顺序（`buildSystemPrompt`）**：
   - 默认模式：产品开场 `introduction` -> `Available tools:`（仅列出带一行业务 snippet 的工具）-> `Guidelines:` -> 可选产品文档路径（`includeDocumentation`）-> `appendSystemPrompt` -> `<project_context>`（多条 `<project_instructions path="...">`）-> `<skills>`（仅当 `read`/`read_file` 可用时注入）-> `productAppendix`（含可选的本地日期 `YYYY-MM-DD`）-> `Current working directory: <cwd>`。
   - 自定义模式（`customPrompt`）：`customPrompt` -> `appendSection` -> `<project_context>` -> `<skills>` -> `productAppendix` -> `Current working directory`。
   - **日期稳定化开关**：新增 `promptDate`（固定日期以保持会话系统提示词前缀稳定）与 `runtimeDateContext`（允许产品将日期迁至请求级上下文，从 system prompt 中省略）。
2. **Tools（支持延迟工具拆分）**：
   - `anthropic-messages.ts` 通过 `splitDeferredTools` 将工具分为 `immediateTools` 与 `deferredTools`；在支持 `TOOL_SEARCH_BETA`（`advanced-tool-use-2025-11-20`）的模型上支持延迟工具引用。
3. **对话消息流与稳定通知（`StableContextNotices`）**：
   - JSONL 树状会话记录经 `convertToLlm` 投影为标准消息；请求级临时通知通过 `StableContextNotices.project` 固定在其最初出现时的消息索引边界，保证只追加轮次中已发送前缀不发生位移。

## 初始化写入
- 会话启动时加载项目上下文文件（`AGENTS.md` 等）、技能目录、自定义/追加系统提示词及产品配置；锁定本次会话的 `promptDate`（或由 `runtimeDateContext` 外置），构建初始 system prompt 与工具集。

## 后续操作如何改上下文
- **只追加轮次与 `StableContextNotices`**：
  - 正常用户消息与工具结果按时间追加；若产生仅用于本次请求的提示性 notice，`StableContextNotices` 通过对 `messages` 逐条 `JSON.stringify` 做前缀指纹校验，把历史 notice 钉死在原始索引位置；一旦检测到分支切换、压缩或历史被编辑（前缀指纹不再匹配），立即清空旧 epoch 的 notices，避免串扰。
- **双轨上下文压缩（AutoCLM + 传统 Compaction）**：
  - **Live Context Maintenance（`AutoClmController`）**：独立的有界维护循环，不重入主 Agent；在 `soft-threshold` 或 `native-threshold` 触发时，优先使用宿主传入的 `cachedContext`（与主 Agent 上一次请求字节一致的 `systemPrompt` + `messages` + `tools`）以 `cached-json` 通道发起维护请求，最大化复用热缓存。
  - **传统 Compaction（`compaction.ts`）**：支持 `WarmSummaryRequest`（由 `AgentSession._warmSummaryRequest` 结合 `promptCacheTtlMs(model)` 判断主循环缓存是否仍温热），在缓存仍有效时复用主请求前缀生成摘要，而非冷起一条全新的摘要上下文。
- **恢复与分支（Resume / Branch）**：
  - 与 `pi` 同源的 JSONL 树式会话管理，支持分支摘要（`generateBranchSummary`）与断点续传。

## 提示词缓存相关处理
1. **Anthropic Messages（`anthropic-messages.ts`）**：
   - `getCacheControl` 根据 `resolveCacheRetention` 生成 `{ type: "ephemeral", ttl?: "1h" }`（`long` 且 `supportsLongCacheRetention` 时启用 1h）。
   - 断点位置：`system` 文本块、最后一个 `immediateTools` 工具（当 `supportsCacheControlOnTools` 为真）、以及 `convertMessages` 中最后一条 `user` 消息的尾部可缓存块。
   - **`skipFinalCacheWrite` 机制**：当最后一条消息是一次性的附加控制指令（如热缓存摘要/AutoCLM 指令）时，源码明确注释「标记最后一条会写入一个后续永不重放的前缀」，因此改为把 `cache_control` 挂在倒数第二条共享消息（`params[params.length - 2]`，允许 `user` 或 `assistant` 角色）上，只读共享缓存、不浪费写缓存费用。
2. **OpenAI Responses & Completions（`openai-responses.ts`、`openai-completions.ts`、`openai-prompt-cache.ts`）**：
   - 使用 `clampOpenAIPromptCacheKey(options?.sessionId)`（上限 64 字符）设置 `prompt_cache_key`。
   - `long` 且 `supportsLongCacheRetention` 时传 `prompt_cache_retention: "24h"`。
   - Responses API 在 `cacheRetention === "none"` 且支持显式模式时，主动发送 `prompt_cache_options: { mode: "explicit" }` 关闭隐式缓存。
   - Completions API 在 `compat.cacheControlFormat === "anthropic"` 时支持透传 Anthropic 风格的 `cache_control`。
3. **压缩与维护请求的缓存复用**：
   - `AgentSession._warmSummaryRequest` 与 `AutoClmController` 均围绕 `promptCacheTtlMs` 和 `cachedContext` 设计，避免摘要与上下文维护破坏或错过主对话热缓存。

## 没查清的点
- `packages/coding-agent/src/core/agent-session.ts` 超过 2500 行，本次未通读其全部扩展钩子（extension hooks）对 `systemPrompt` 动态改写的边界条件；已确认默认路径通过 `promptDate` / `runtimeDateContext` 与 `StableContextNotices` 维持前缀稳定。
- 未深入核查 `packages/providers/src/api/google-generative-ai.ts` 是否实现了 Gemini 显式 Context Caching API。

---

# 横向观察（本 harness 执行者视角）

## 一、共性
1. **「静态前缀 + 尾部增量」已成为所有成熟 coding harness 的第一架构原则**：
   - 8 个项目全部避免在每轮往 `system prompt` 头部塞高频变化内容（如精确到秒的时间戳、每轮实时刷新且覆写旧值的状态栏）。
   - 日期要么彻底不进 system prompt（`pi`、`dsh`、`ZCode`），要么只保留到 `YYYY-MM-DD` 甚至会话级固定/增量提醒（`codex`、`opencode`、`kimi-code`、`Step-Code`）。
2. **动态上下文外置为持久化对话消息（`<system-reminder>` / `meta_user` / `deltaBlock`）**：
   - 工作目录变化、权限模式变更、文件/指令文件变更、`AGENTS.md`、技能目录或时间提醒，几乎都采用「对当前状态做哈希或深度比对 -> 仅在变化时向历史尾部追加一条增量消息」的模式。
3. **Provider 协议层的缓存适配高度趋同**：
   - **Anthropic 协议**：在 `system`、工具列表末尾、以及对话末尾消息放置 `cache_control: { type: "ephemeral", ttl? }`（最多利用 3-4 个断点）。
   - **OpenAI Responses / Chat 协议**：透传会话级稳定的 `prompt_cache_key`（截断至 64 字符）与可选 `prompt_cache_retention: "24h"`。
   - **DeepSeek 等隐式前缀缓存端点**：不依赖显式标记，全靠序列化后的字节级前缀完全一致。
4. **Compaction 是天然的缓存 Epoch 边界**：
   - 压缩不仅是为了腾出上下文窗口，也被普遍当作「将段内积累的各类增量补丁重新折叠成一个干净新头部」的时机（`pi` 的 `CompactionEntry.systemMessage`、`dsh` 的 `needsRebuild`、`opencode` 的 `InstructionState.advanceEpoch`、`minimax-code` 的 `'segment-rebuild'`）。

## 二、核心差异
| 维度 | 代表实现与差异 |
| :--- | :--- |
| **中途 System / Tool 变化如何处理** | **协议级中段增量派**（`pi`、`codex` IncrementalTools、`dsh`、`opencode`、`ZCode` MCS）：把变化作为中段 `system` 消息或 `tool_addition`/`tool_removal` 块留在历史中，头部绝不动。<br>**段内冻结派**（`minimax-code` `FrozenTurnPrefixes`）：直接把首轮 `systemPrompt` 和 `tools` 按 TTL 冻死，非紧急变动一律延后到缓存过期或下次重建才生效。<br>**全量转 Reminder 派**（`kimi-code`、`Step-Code`）：基础 system prompt 绑定后几乎不动，所有变化通过 `user` 侧 `<system-reminder>` 或 `StableContextNotices` 注入。 |
| **压缩请求如何省 Prefill** | **共享前缀派**（`opencode` 留 15% 余量让压缩复用完整历史、`minimax-code` `checkpoint-shared-prefix`、`Step-Code` `WarmSummaryRequest` / `AutoClmController`、`ZCode` `skipCacheWrite`）：压缩请求直接复用主会话的热缓存前缀，并把 `cache_control` 往前挪一格避免给一次性摘要指令付写缓存费。<br>**独立摘要派**：`pi`、`codex`（远端/独立路径）以独立请求处理或另起窗口。 |
| **主动保活与预热** | **定时保活（Client-side Warmer）**：`pi` 的 `CacheWarmer` 在 90% TTL 时发 `maxTokens: 1` 重放续命。<br>**启动/恢复预热（Prewarm）**：`codex` 用 WebSocket v2 `generate: false` 在新建与恢复会话时提前预热。<br>**其余 6 家**：未见客户端定时续命或启动预热，而是聚焦被动命中率优化。 |
| **缓存可观测性与防御** | **`kimi-code`** 在运行期实时做 `trackCacheBreak`（跌破 95% 且超 2000 tokens 即告警，并归因 `tools_match` / `system_prompt_match` / `history_prefix_match`）以及 resume/fork/compaction 专项探针。<br>**`minimax-code`** 实现了字节级 `compareContextPrefix`，直接定位首次分叉的 JSON Pointer。<br>**`codex`** 和 **`dsh`** 则把缓存命中做成自动化测试门禁（`prompt_caching.rs`、`request-cache.e2e.ts`）。 |

## 三、对「保缓存」工程手法的系统归纳
1. **结构分层排序**：按「跨会话共享度从高到低、变化频率从低到高」排列前缀（典型如 `opencode` `SessionContext.select` 与 `ZCode` `orderSectionsForInjection`），再在层级交界处放缓存断点，让同一项目不同会话、甚至切换 Agent 也能复用前半段缓存。
2. **彻底消除隐式非确定性**：
   - 工具列表、MCP 工具、System 分段强制确定性排序（`dsh` `SECTION_ORDERS` / `orderTools`）；
   - 附件路径与占位名确定性生成（`opencode` `attachmentPaths`）；
   - 时间移出头部或只保留日期（`codex`、`ZCode`、`Step-Code` `promptDate`）；
   - 协议级消息归一化避免回改历史最后一块（`ZCode` 明确禁止在 OpenAI 兼容协议上给相邻 user 补换行）。
3. **把顶层可变参数下沉到历史流**：
   - 工具增删改走 `defer_loading` / `TOOL_SEARCH_BETA`（`dsh`、`ZCode`、`Step-Code`）或中段 `tool_addition`/`tool_removal`（`pi`、`dsh`、`opencode`、`codex`）；
   - 推理强度（effort）变化在支持协议上锁定顶层值，改为中段消息声明（`pi`、`opencode`）。
4. **控制写缓存成本（`skipFinalCacheWrite` / `skipCacheWrite`）**：
   - 对一次性旁路请求（压缩摘要、AutoCLM 维护、侧边总结）复用主请求前缀以**只读热缓存**，同时将最后的 `cache_control` 断点前移到共享历史末尾，避免为不再重放的尾消息支付昂贵的 cache write（`ZCode`、`Step-Code`）。
5. **跨请求亲和与状态延续**：
   - 父子会话与 Fork 会话继承相同的 `SessionAffinity` / `prompt_cache_key`（`opencode`）；
   - 利用服务端有状态会话与路由粘性头（`codex` `previous_response_id` + `x-codex-turn-state`）；
   - 结合 TTL 决定是冻结（`minimax-code`）、保活（`pi`）还是趁热发起压缩（`Step-Code`）。
6. **兼容副作用兜底**：
   - 当不得不切换前缀（如隔离压缩或模型切换）时，主动处理前缀绑定的签名思考块（`dsh` `bindThinkingToPrefix`、`minimax-code` `hasThinkingPrefixBinding`），避免保缓存机制与思考签名校验冲突。
