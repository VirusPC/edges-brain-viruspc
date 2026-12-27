# 八个学习目标-Harness-上下文与提示词缓存调研原文-Antigravity-CLI-xhigh

> 执行者：Antigravity CLI (agy 1.6.4，模型 gemini-4-neon，--effort xhigh，该模型支持最高档)
> 执行日期：2026-12-27（北京时间）
> 说明：本篇保留执行者完整研究原文，仅对本机绝对路径做了脱敏（替换为 ~/）。

已完成 8 个仓库的基础目录与 commit 盘点，现已并行启动 8 个源码深挖子任务（第一档 Pi / Codex / dsh 与第二档 OpenCode / Kimi Code / ZCode / MiniMax Code / Step Code 同步展开），分别深入排查各仓上下文构成、初始化、后续动态变更与提示词缓存机制，完成后将进行关键源码抽查复核并汇总完整报告。
已收到 Kimi Code（`repos/kimi-code`）的深度源码调研结果，继续等待其余 7 个仓库的研究子任务完成。
已收到 Pi（`repos/pi`）的深度源码调研结果（目前 2/8 完成：Pi、Kimi Code），继续等待其余 6 个仓库完成。
已收到 Step Code（`repos/Step-Code`）的深度源码调研结果（目前 3/8 完成：Pi、Kimi Code、Step Code），继续等待其余 5 个仓库完成。
已收到 OpenCode（`repos/opencode`）的深度源码调研结果（目前 4/8 完成：Pi、OpenCode、Kimi Code、Step Code），继续等待 Codex、dsh、ZCode、MiniMax Code 完成。
已收到 MiniMax Code（`repos/minimax-code`）的深度源码调研结果（目前 5/8 完成），继续等待第一档 Codex、dsh 及第二档 ZCode 完成。
已收到 ZCode（`repos/ZCode`）的深度源码调研结果（目前 6/8 完成，第二档 5 个仓库已全部完成），继续等待第一档 Codex 与 dsh（DeepSeek Harness）完成。
已收到 Codex（`repos/codex`）的深度源码调研结果（目前 7/8 完成），等待最后一个仓库 dsh / DeepSeek Harness（`repos/deepseek-harness`）完成。

已完成对全部 8 个 coding harness 源码仓库的深度只读分析与关键源码核验，以下为完整研究报告正文。

---

# Pi 上下文与提示词缓存

## 依据
- **版本 / 提交**：`earendil-works/pi` commit `8af3093bee633776a233e26de5fb3bfd3311e3e6`（`2026-12-26 15:14:57 +0000`），核心包 `@earendil-works/pi-{coding-agent,agent-core,ai,mcp}` 均为 `1.12.0`。
- **主要源码路径与关键符号**：
  - 系统提示构造：[system-prompt.ts](~/harness-study/repos/pi/packages/coding-agent/src/core/system-prompt.ts#L137-L235)（`buildSystemPromptSections`, `buildSystemPromptState`, `buildSystemPrompt`, `diffSystemPromptSections`）
  - Transcript 内嵌系统消息与工具增量：[transcript.ts](~/harness-study/repos/pi/packages/ai/src/utils/transcript.ts#L55-L162)（`getCurrentTools`, `getCurrentSystemMessage`, `collapseSystemMessages`, `resolveTranscript`, `getToolStateChanges`）、[text.ts](~/harness-study/repos/pi/packages/ai/src/utils/text.ts#L14-L20)（`getSystemMessageText`）
  - Agent 循环与会话编排：[agent-loop.ts](~/harness-study/repos/pi/packages/agent/src/agent-loop.ts#L168-L406)（`runAgentLoop`, `declareToolChanges`, `streamAssistantResponse`）、[agent-session.ts](~/harness-study/repos/pi/packages/coding-agent/src/core/agent-session.ts#L916-L1981)（`AgentSession`, `_prepareRun`, `_preparePromptAndToolLoadout`, `_applyToolLoadout`, `_installHiddenDeclarationsProjection`, `_installAgentForcedPromptProjection`, `_checkCompaction`, `compact`, `navigateTree`）
  - 会话存储与投影：[session-manager.ts](~/harness-study/repos/pi/packages/coding-agent/src/core/session-manager.ts#L45-L580)（`SessionManager`, `buildContextEntries`, `buildSessionProjection`, `buildSessionContext`, `ContextEditEntry`）、[resource-loader.ts](~/harness-study/repos/pi/packages/coding-agent/src/core/resource-loader.ts#L201-L716)（`DefaultResourceLoader`, `loadProjectContextFiles`, `findShadowedContextFile`）
  - 消息转换与跨模型清洗：[messages.ts](~/harness-study/repos/pi/packages/coding-agent/src/core/messages.ts#L156-L205)（`convertToLlm`）、[transform-messages.ts](~/harness-study/repos/pi/packages/ai/src/api/transform-messages.ts#L57-L256)（`transformMessages`, `downgradeUnsupportedImages`）、[runner.ts](~/harness-study/repos/pi/packages/coding-agent/src/core/extensions/runner.ts#L270-L277)（`restoreSystemMessages`, `emitContext`）
  - 压缩与截断：[compaction.ts](~/harness-study/repos/pi/packages/coding-agent/src/core/compaction/compaction.ts#L221-L1106)（`shouldCompact`, `prepareCompaction`, `findProjectedCutPoint`, `compact`, `completeSummarization`）、[truncate.ts](~/harness-study/repos/pi/packages/coding-agent/src/core/tools/truncate.ts#L11-L13)、[output-limit.ts](~/harness-study/repos/pi/packages/mcp/src/output-limit.ts#L8-L77)
  - Provider 缓存与预热：[anthropic-messages.ts](~/harness-study/repos/pi/packages/ai/src/api/anthropic-messages.ts#L84-L330)、[openai-responses.ts](~/harness-study/repos/pi/packages/ai/src/api/openai-responses.ts#L75-L133)、[openai-codex-responses.ts](~/harness-study/repos/pi/packages/ai/src/api/openai-codex-responses.ts#L572-L600)、[openai-completions.ts](~/harness-study/repos/pi/packages/ai/src/api/openai-completions.ts#L995-L1095)、[bedrock-converse-stream.ts](~/harness-study/repos/pi/packages/ai/src/api/bedrock-converse-stream.ts#L972-L1204)、[cache-warming.ts](~/harness-study/repos/pi/packages/ai/src/cache-warming.ts#L1-L115)（`CacheWarmer`, `evaluateCacheWarming`, `isCacheWarmingReplayable`）、[cache-stats.ts](~/harness-study/repos/pi/packages/coding-agent/src/core/cache-stats.ts)

## 上下文构成与顺序

Pi 的核心范式是 **Transcript 内嵌的 `SystemMessage` 增量状态机**（[types.ts](~/harness-study/repos/pi/packages/ai/src/types.ts#L502-L526)）：系统提示词和工具集不是独立于消息流之外的静态字段，而是直接作为 `role: "system"` 消息（含 `sections?: Record<string, string | null>`、`toolsAdded?: Tool[]`、`toolsRemoved?: ToolReference[]`）写入 transcript；发送到模型时，由 `resolveTranscript()` 决定支持中途 system 消息的模型原地保留增量，不支持的模型经 `collapseSystemMessages()` 折叠为单条头部 `SystemMessage`。

1. **System Prompt 分段顺序（`buildSystemPromptSections`）**（除 `preamble` 外每段包装为 `<name>\n...\n</name>`，以 `\n\n` 连接）：
   1. `preamble`（无标签）：默认固定引导语，或 `SYSTEM.md` / CLI `customPrompt`（自定义时跳过第 2–4 段）。
   2. `<tools>`：当前可见已声明工具的单行 snippet 列表 + `Additional tools may be available.`。
   3. `<rules>`：按已声明工具顺序去重拼接的 `toolGuidelines`、`promptGuidelines` 及固定规则（简洁、清晰标示文件路径）。
   4. `<docs>`：Pi 自身 README/docs/examples 绝对路径索引。
   5. `<addendum>`：`APPEND_SYSTEM.md` 或 `--append-system-prompt`。
   6. `<project_context>`：项目/全局上下文指令文件（逐个 `<project_instructions path="...">`）。
   7. `<skills>`：仅当 `read` 或 `bash` 在 `selectedTools` 中且存在允许模型调用的 skill 时，输出 `<available_skills>` 清单（仅名称、描述、路径，**不内联正文**）。
   8. `<model>`：`You are powered by the model ...`（注释明示部分模型如 Qwen4 需要知道自身模型名，否则推理下降）。
   9. `<cwd>`：强制正斜杠归一化的工作目录。
   10. 自定义 sections（如内置扩展追加的 `<codemode>`、`<mcp_servers>`）。
   - **不含当前日期与时间**：全仓未向系统提示或消息流注入日期/时间戳。
2. **Tools Schema 组装与 5 种 Exposure**：
   - 默认激活 `["read", "bash", "edit", "write"]`；扩展工具与 SDK `customTools` 可覆写同名内置工具。
   - 支持 5 种暴露模式：`direct`、`model-only`（如 `codemode`、`tool_search`）、`codemode`（**MCP 默认模式**，不暴露进顶层 tools schema，仅由 codemode 脚本调用并在 `<codemode>` 列出命名空间）、`deferred`（经 BM25 `tool_search` 激活后声明）、`hidden`。
   - **保序策略**（`_applyToolLoadout`，修复 `#11495`）：保留已有活跃工具的相对顺序，新激活工具仅追加到末尾。每次请求前 `declareToolChanges()` 对标准化后的工具声明做 diff，产出 `toolsAdded`/`toolsRemoved`。
3. **消息历史与五级转换管线**：
   - `prepareRequest`（按 `buildSessionProjection` 刷新并路由虚拟模型）→ `transformContext`（扩展 `context`/`context_with_system` → 剥离 `_hiddenDeclarations` → 如有 `forceSystemPrompt` 则头部折叠覆盖）→ `convertToLlm`（`bashExecution`、`custom`、`branchSummary`、`compactionSummary` 均转为 `role: "user"`；`!!` 命令跳过；`blockImages` 替换图片为占位）→ Provider `resolveTranscript` & `transformMessages`（无视觉能力图片降级；异模型**直接丢弃所有 `thinking` 块**并按目标 provider 规范化 `toolCallId`；跳过 `stopReason === "error" | "aborted"` 的 assistant；为孤儿 `toolCall` 补合成错误 `toolResult`；把夹在 `toolCall` 与 `toolResult` 之间的中途 `system` 暂存到该批 `toolResult` 之后）→ Wire 序列化。
   - **各协议排布**：Anthropic 首条 system 进顶层 `params.system`（OAuth 模式前插 Claude Code 身份句）、中途 system 移至下一 assistant 前、`toolResult` 合并为单条 `user`；OpenAI Responses / Codex 弃用顶层 `instructions`，全部 system 放进 `input`（推理模型用 `developer` 角色），`thinking` 还原 `ResponseReasoningItem`；Bedrock 与 Google 强制折叠全部 system 至顶层。

## 初始化写入
- **资源发现来源**（`DefaultResourceLoader.reload` + `DefaultPackageManager.resolve`）：
  - **上下文文件（不受 Project Trust 限制）**：全局 `~/.pi/agent` 及从 `cwd` 逐层向上至文件系统根，每目录按优先级择一：`AGENTS.override.md > AGENTS.md > AGENTS.MD > CLAUDE.md > CLAUDE.MD`，按 realpath 去重并由 `findShadowedContextFile()` 屏蔽 linked git worktree 遮蔽的主仓文件，最终排序为「全局 → 顶层祖先 → ... → `cwd`」。
  - **受 Project Trust 门控的项目资源**：`.pi/settings.json`、`.pi/SYSTEM.md`、`.pi/APPEND_SYSTEM.md`、`.pi/extensions/`、`.pi/skills/`、向上至 git root 的 `.agents/skills/`、`.pi/mcp.json`。
  - **全局资源**：`~/.pi/agent/` 下的 `settings.json`、`auth.json`、`models.json`、`SYSTEM.md`、`APPEND_SYSTEM.md`、`extensions/`、`skills/`、`prompts/`、`mcp.json` 及 `~/.agents/skills/`。
- **JSONL 初始化与延迟落盘**（`CURRENT_SESSION_VERSION = 3`）：
  - 内存建 `SessionHeader`（含 UUIDv7 `id`, `cwd`, `parentSession`），`createAgentSession` 立即追加 `model_change` 与 `thinking_level_change`，但 `_persist()` **延迟建文件**直到出现首条 `user`/`assistant` 消息。
  - 首条 `SystemMessage` 并不在 `createAgentSession` 中写入，而在**首次 `_startRun()` / `_prepareRun()`** 时生成全量 sections 并由 `declareToolChanges()` 附上初始 `toolsAdded`，于 `message_end` 持久化到 JSONL。
  - 后续每轮动态重算 sections 与 tools 的 diff；**未变化则不写新条目**；`transformContext`（含 `forceSystemPrompt` 与 `context` hook）仅作用于单次请求副本，不写回 JSONL。

## 后续操作如何改上下文
- **用户消息 / Steering / FollowUp / Slash / Bash**：
  - `AgentSession.prompt()` 依次处理：扩展 slash 命令 → `input` hook → 展开 `/skill:<name>`（读 `SKILL.md` 剥离 frontmatter 包裹 `<skill>` 标签）→ 展开 `/template` → 流式期间入 `steeringQueue`（工具批次结束后注入）或 `followUpQueue`（无更多工具调用与 steering 后注入，默认均为 `one-at-a-time`）。
  - `!` / `!!` 用户 bash 在流式期间暂存 `_pendingBashMessages`，待 run 结束或下轮前 flush 防打断工具配对；`!!` 标记 `excludeFromContext: true` 不发给模型。
- **扩展 Hooks**：`before_agent_start` 可改 `systemPromptOptions`、注入 `CustomMessage` 或设 `forceSystemPrompt`；`context` / `context_with_system` 改写请求期消息副本（**注意：`context` hook 只要改了数组，`restoreSystemMessages()` 会把全部中途 `SystemMessage` 折叠回头部**）；`turn_end` / `agent_before_settle` 可事务性提交 `context_edit` / `compaction` 等。
- **工具结果截断与落盘**：
  - 默认硬限 `2000 行` / `50 KB`：`read` / `grep` / `find` / `ls` 走 `truncateHead`（保头，不落盘）；`bash` / `powershell` 走 `truncateTail`（保尾），超限时流式落盘 `<tmpdir>/pi-bash-*.log` 并附路径；MCP 工具上限 `20 KB` 走 `truncateMiddle`（保头尾）并落盘 `.txt`。
  - 扩展/MCP 返回的图片在 `_afterToolCall` 中经 `normalizeToolResultImages` 一次性缩放归一化后入历史（注释注明 cache-safe）。
  - 核心默认**不做自动历史工具结果清理**；但支持 append-only `ContextEditEntry`（内核用于溢出恢复时隐藏失败回复，扩展可用于自定义裁剪）。
- **压缩（Compaction）与分支摘要（Branch Summary）**：
  - 触发阈值：`contextTokens > contextWindow - reserveTokens`（默认 `reserveTokens = 16384`），在发新 prompt 前、多轮下一 turn 前、以及 run 结束（含 1 次 overflow retry）检查。
  - 保留尾部 `keepRecentTokens = 20000` tokens（绝不切在 `toolResult`）；若切在 turn 中间则单独摘要前半 turn 并拼接；待摘要消息经 `serializeConversation()` **省略全部 `thinking` 块**、每个 `toolResult` 截断至 `2000` 字符，末尾附 `<read-files>` / `<modified-files>`。
  - **摘要调用缓存隔离**：`completeSummarization()` 强制设 `cacheRetention: "none"` 并分配独立 `uuidv7()` `sessionId`，不写主缓存。
  - `CompactionEntry` 落盘时**捕获重放后的完整 `systemMessage` 快照**；后续 `buildContextEntries()` 从最新 `CompactionEntry` 起输出 `[entry.systemMessage, CompactionSummaryMessage, keptEntries...]`（过滤保留段内旧 `system` 消息）。`/tree` 切分支生成 `BranchSummaryEntry` 同理。
- **Session Resume / Fork / 换模型 / 换 Thinking**：
  - Resume 从 JSONL 重放 `leafId → root`，还原 `SystemMessage`、工具集合（`_restoreToolsFromTranscript`）、`model` 与 `thinkingLevel`；下轮仅对变化了的 sections 追加 diff。
  - 换模型会更新 `<model>` section 并丢弃异模型 thinking 块；换 `thinkingLevel` 在支持 `supportsMidConvoEffort` 的模型上锁死顶层 effort，改为中途注入配置更新。

## 提示词缓存相关处理
- **显式 `cache_control` / `cachePoint`（有）**：
  - `cacheRetention` 三档 `"none" | "short" | "long"`（默认 `"short"`，可用 `PI_CACHE_RETENTION=long` 或 `options.cacheRetention` 切换；`settings.json` 无此项）。
  - **Anthropic Messages**（[anthropic-messages.ts](~/harness-study/repos/pi/packages/ai/src/api/anthropic-messages.ts#L1418-L1739)）：最多 **3 个断点（OAuth 模式 4 个）**：`params.system`（1 块；OAuth 2 块各打 1 个）、`params.tools` 最后一个真实工具（跳过 `DEFERRED_TOOL_PLACEHOLDER`）、`params.messages` 最后一条 `user`/`system` 消息的最后一个内容块；`long` 发 `ttl: "1h"`。
  - **OpenAI Completions（Anthropic 兼容代理）**：`cacheControlFormat === "anthropic"` 时打最多 3 个断点（首条 system/developer、最后 tool、末消息最后 text part）。
  - **Amazon Bedrock Converse**：仅 Claude 3.5 Haiku / 3.7 / 4.x / 5.x 打最多 **2 个** `cachePoint`（`system` 末、最后一条 `USER` 消息末，**未在 `toolConfig.tools` 打断点**）。
  - **Google GenAI / Vertex / Interactions（无显式参数）**：仅消费 `cachedContentTokenCount`。
- **会话缓存键与服务端增量（有）**：
  - OpenAI Responses / Completions / Codex / Mistral：发送 `prompt_cache_key`（截断至 64 字符的 `sessionId`）与亲和头（`session-id` / `x-session-id` / `x-affinity`）；OpenAI Responses 支持 `prompt_cache_retention: "24h"` 及 GPT-5.6+ 的 `prompt_cache_options`（`none` 发 `{ mode: "explicit" }`，`long` 发 `{ ttl: "30m" }`）；Codex 支持 WebSocket `previous_response_id` 增量续传；Anthropic 支持 `MESSAGE_THREADS_BETA`（`hashThreadPrefix` 忽略移动中的 `cache_control`）。
- **中途变更不破前缀的协议级特技（有，极具代表性）**：
  - **预锚定隐藏脚手架**：`DEFERRED_TOOL_PLACEHOLDER`（`__pi_deferred_placeholder__`, `defer_loading: true`，[anthropic-messages.ts](~/harness-study/repos/pi/packages/ai/src/api/anthropic-messages.ts#L214-L227)）首请求即声明，锁定 Anthropic 为中途工具变更注入的隐式提示词脚手架（源码注明实测缺它首变全 miss）。
  - **中途工具增删**：支持 Anthropic `INLINE_TOOLS_BETA`、OpenAI `additional_tools` / `tool_search`、Kimi `supportsMidConvoToolAdditions`。
  - **中途切换 Effort 锁顶层**：支持 `supportsMidConvoEffort` 的模型顶层锁死 `effort`（Anthropic `"low"`、OpenAI `"medium"`、Codex `"initial"`），变动改发中途 `output_config` / `configuration_update`。
  - **Codex 弃用顶层 `instructions`**：改放 `input[0]` 的 `developer` 消息（注释 `#12273`：防 GPT-6.2+ 把 `instructions` 拼到 `input` 尾部导致跨轮不命中），且工具调用重放显式带 `status: "completed"`（`#12367`）。
- **主动缓存预热 `CacheWarmer` 与浪费检测 `cache-stats`（有）**：
  - 默认 `cacheWarming = "idle"`（仅对声明 `model.promptCache` 的 Anthropic / Copilot Claude 生效），在 90% TTL 留 ≥10s 余量时按经济学公式 `expectedSavings = p * missCost - warmCost >= $0.05`（`streaming` $p=1.0$，`idle` $p=0.15$）重发 `maxTokens: 1` 预热请求；对旧版 Anthropic budget-based thinking 自动跳过（改 `maxTokens: 1` 会改变 `budget_tokens` 反破缓存，[cache-warming.ts](~/harness-study/repos/pi/packages/ai/src/cache-warming.ts#L67-L106)）。
  - `cache-stats.ts` 追踪超过 1024 token 噪声底的 `missedTokens` 与额外美元成本。
- **源码级破缓存隐患（已查实）**：
  - 在不支持 mid-convo system/tools 的模型上，切模型（改 `<model>`）或 MCP/tool_search 变动会触发头部折叠重建。
  - 任意扩展的 `context` hook 只要改动了返回数组，`restoreSystemMessages()` 会强制把所有中途 `SystemMessage` 折叠到头部。
  - Anthropic OAuth 已占满 4 个断点上限；Azure OpenAI Responses 未对 `cacheRetention === "none"` 抑制 `prompt_cache_key`（[azure-openai-responses.ts](~/harness-study/repos/pi/packages/ai/src/api/azure-openai-responses.ts#L195-L197)）。

## 没查清的点
- `packages/durable` 独立持久化 harness 的完整内部上下文与压缩细节未展开（已确认其 compaction 也设 `cacheRetention: "none"`）。
- `pi-messages` 协议后端（如 Radius 网关）收到 `TranscriptContext` 后的服务端路由与缓存策略不在本地源码中。
- `models.generated.ts` 全部第三方代理模型 ID 的逐一 compat 开关未全量枚举。

---

# Codex 上下文与提示词缓存

## 依据
- **版本 / 提交**：`openai/codex` commit `2c3aa99b28a441c46d5ccff3deb0e794d7cef93b`（`2026-12-26 10:15:52 +0000`），Rust 主仓 `codex-rs`。
- **主要源码路径与关键符号**：
  - Wire 协议结构体：[common.rs](~/harness-study/repos/codex/codex-rs/codex-api/src/common.rs#L414-L515)（`ResponsesApiRequest`, `ResponseCreateWsRequest`, `PromptCacheOptions`）、[lib.rs](~/harness-study/repos/codex/codex-rs/model-provider-info/src/lib.rs#L122-L145)（`WireApi::Responses`）
  - 传输客户端、WS 增量与粘性路由：[client.rs](~/harness-study/repos/codex/codex-rs/core/src/client.rs#L395-L622)、[client.rs](~/harness-study/repos/codex/codex-rs/core/src/client.rs#L1446-L2139)（`ModelClientSession`, `WebsocketSession`, `build_responses_request_base`, `prepare_websocket_request`, `get_incremental_items`, `responses_request_properties_mismatch`, `prewarm_websocket`）、[http_transport.rs](~/harness-study/repos/codex/codex-rs/core/src/client/http_transport.rs#L20-L32)（`ResponsesTurnState`）
  - WorldState 增量上下文引擎：[world_state/mod.rs](~/harness-study/repos/codex/codex-rs/core/src/context/world_state/mod.rs#L568-L1231)（`WorldState`, `WorldStateSection`, `Placement`, `render_history_diff`）、[session/world_state.rs](~/harness-study/repos/codex/codex-rs/core/src/session/world_state.rs#L124-L707)（`build_world_state_for_step`）、[session/mod.rs](~/harness-study/repos/codex/codex-rs/core/src/session/mod.rs#L569-L6527)（`prepare_initial_context`, `try_publish_initial_context`, `record_step_world_state_if_changed`, `replace_compacted_history`）
  - 历史管理与归一化：[history.rs](~/harness-study/repos/codex/codex-rs/core/src/context_manager/history.rs#L124-L1525)（`ContextManager`）、[normalize.rs](~/harness-study/repos/codex/codex-rs/core/src/context_manager/normalize.rs#L19-L315)（`SYNTHETIC_OUTPUT_ID_NAMESPACE`, `ensure_call_outputs_present`, `remove_orphan_outputs`）
  - 思考档位钉住与工具规划：[reasoning_effort.rs](~/harness-study/repos/codex/codex-rs/core/src/session/reasoning_effort.rs#L1-L110)（`ReasoningEffortPin`, `record_reasoning_effort_override`）、[spec_plan.rs](~/harness-study/repos/codex/codex-rs/core/src/tools/spec_plan.rs#L171-L1435)（`build_tool_router`, `merge_into_namespaces`）、[mcp_tool_exposure.rs](~/harness-study/repos/codex/codex-rs/core/src/mcp_tool_exposure.rs#L140-L235)
  - 压缩、预热与 Rollout 重建：[compact.rs](~/harness-study/repos/codex/codex-rs/core/src/compact.rs#L355-L869)、[compact_remote_v2.rs](~/harness-study/repos/codex/codex-rs/core/src/compact_remote_v2.rs#L344-L835)、[compact_remote_v2_attempt.rs](~/harness-study/repos/codex/codex-rs/core/src/compact_remote_v2_attempt.rs#L219-L280)、[async_compaction.rs](~/harness-study/repos/codex/codex-rs/core/src/session/async_compaction.rs)、[compact_token_budget.rs](~/harness-study/repos/codex/codex-rs/core/src/compact_token_budget.rs)、[startup_prewarm.rs](~/harness-study/repos/codex/codex-rs/core/src/session/startup_prewarm.rs)、[rollout_reconstruction.rs](~/harness-study/repos/codex/codex-rs/core/src/session/rollout_reconstruction.rs#L220-L725)

## 上下文构成与顺序

Codex 已彻底移除 `wire_api = "chat"`，仅保留 **Responses API（HTTP SSE 与 WebSocket v2）**，且 **`ResponsesApiRequest` 已移除顶层 `instructions` 字段**！结构体内字段按声明序精确排列（`model`, `stream`, `service_tier`, [`previous_response_id`], `input`, `tools`, `tool_choice`, `parallel_tool_calls`, `reasoning`, `store: false`, `stream_options`, `include: ["reasoning.encrypted_content", ...]`, `prompt_cache_key`, `prompt_cache_options`, `text`, [`generate`], `client_metadata`, `access_programs`, `request_country`），显式把路由字段置于可能数 MB 的 `input` 之前以支持网关流式检查。

1. **两种窗口模式下的最前端前缀**：
   - **普通窗口模式**：`build_responses_request_base` 向 `input` index 0 插入 `prefix`：[可选 `AdditionalTools`（RLite 时）] → `BaseInstructionsFragment`（`role: "developer"`, 确定性 `id_by_content("msg", text)`）；其余工具放顶层 `request.tools`。
   - **增量工具窗口模式（RLite + `Feature::IncrementalTools`）**：顶层 `request.tools` 仅留托管 `WebSearch`，初始工具与基础指令由 `TopLevelToolsState` 和 `ModelInstructionsState` 以 `Placement::Prefix` 直接持久写入 `ContextManager` 最前端：`input[0] = AdditionalTools (developer)` → `input[1] = BaseInstructionsFragment (developer)`。
2. **`input` 中初始上下文的严格落盘顺序**（`WorldState` 23 个有序 `WorldStateSection` 经 `PreparedInitialContext::render` 重组）：
   1. `prefix` 项（增量工具模式下的 `AdditionalTools` → `BaseInstructionsFragment` → 扩展 `is_window_prefix()` 项）。
   2. **主聚合 `developer` 消息**（合并同段片段为单条消息）：可选置顶 `<model_switch>` → `developer_instructions` → 扩展 `DeveloperPolicy`/`DeveloperCapabilities`（如 `MemoriesExtension`、`SkillsExtension`）→ 扩展 `turn_context` → 普通 `developer` WorldState 节（`command_sessions` → `context_window_guidance` → `realtime` → `host_skills`[刻意插在 permissions 之前] → `permissions` → `collaboration_mode` → `persistent_mode` → `environments_instructions` → `apps_instructions` → `plugins_instructions` → `<tools>` 延迟命名空间摘要）→ `RecommendedPluginsInstructions`。
   3. 可选独立 `developer` Window Hint（`TokenBudget` 窗口身份与 `HistoryNotesExtension`）。
   4. `standalone_items`（如 `MultiAgentRoleInstructions`）与紧随其后的独立 `multi_agent_mode` `developer` 消息。
   5. **主聚合 `user` 上下文消息**：`# AGENTS.md instructions...`（`AgentsMdState`）+ `<environment_context>` XML（`<cwd>`, `<shell>`, `<current_date>` 仅日期不含时刻, `<timezone>`, `<network>`, `<filesystem>`, `<subagents>`；若有首轮客户端 `additional_context` 则推迟到 `record_submission_context` 置于 `additional_context` 之后）。
   6. Guardian 独立 `developer` 策略消息（仅审查子会话）与独立 `managed_developer_instructions`。
   7. 对话历史 `ResponseItem` 流：用户输入、`$skill`/插件追加项、`Reasoning`（含 `encrypted_content`）、`Message`、`FunctionCall`/`CustomToolCall`/`LocalShellCall`/`ToolSearchCall` 与配对 Output、`AgentMessage`、`ConfigurationUpdate`、`Compaction` 以及后续步骤的增量 WorldState diff。
3. **Tools Schema 确定性排序**：
   - `ToolRegistry` 使用 `IndexMap`；内置核心工具按固定注册顺序 → MCP 工具先按 `raw_tool_identity` 字典序排序（[tools.rs](~/harness-study/repos/codex/codex-rs/mcp/src/tools.rs#L276)）→ Apps/扩展/动态工具 → `tool_search` → 若为 Code Mode 则 `exec`/`wait` 插到最前且内部嵌套工具按 `(namespace, tool_name, name)` 排序 → Hosted `web_search` 末尾。
   - `merge_into_namespaces` 合并同名命名空间并在组内按工具名严格字典序排序；RLite 的 `functions` 命名空间保持固定字段顺序以稳定 `AdditionalTools` 内容哈希 ID。

## 初始化写入
- **延迟写入初始上下文（Deferred Initial Context）**：`Session::spawn` → `Session::new` 启动 MCP prewarm 与 **Startup WebSocket Prewarm**，但在 `InitialHistory::New | Cleared` 时**故意不写入任何初始上下文 item**，推迟到第一轮 `run_turn` 调用 `try_publish_initial_context` 时才把首轮 `turn/start` 覆盖一并融合后一次性写入 `ContextManager` 与 rollout JSONL（同步持久化 `RolloutItem::WorldState(full)` 建立 `world_state_baseline` 和 `reference_context_item`），避免开局即产生额外 diff。
- **加载来源**：
  - `base_instructions`：优先模型目录 `ModelInfo.model_messages.instructions_template`（按 `personality == None` 剥离 `# Personality`，按 `update_plan_enabled` 剥离 `update_plan` 指引），兜底 `models-manager/prompt.md`。
  - `AGENTS.md`：全局 `~/.codex` 按 `AGENTS.override.md > AGENTS.md` 取一；项目从 `cwd` 向上找 `.git` 根再向下逐层收集 `AGENTS.override.md`/`AGENTS.md`/fallback（受 `project_doc_max_bytes` 限制），与全局间以 `--- project-doc ---` 拼接。
  - Skills（`ext/skills`）、Memories（`ext/memories`，V2 按 8900 字节分片）、History Notes（`ext/history-notes`）、MCP & Connectors。
  - **注**：`shell_snapshot` 仅用于加速 shell 启动，不注入模型上下文。

## 后续操作如何改上下文
- **用户消息 / Steer / 附件 / AdditionalContext**：
  - 每次采样前排空 `ActiveTurn.pending_input` 与异步 hook 输出；用户输入中的 `$skill` / plugin 展开为紧随其后的 `ResponseItem`；开启 `InstantInterrupt` 时先吸收 steer 再采样。
  - 客户端 `AdditionalContext` 每项按 10,000 tokens 中间截断（`Application` 用 `developer`，`Untrusted` 用 `user` 或无 `call_id` 的 `FunctionCallOutput`），按 hash 去重不重发。
- **配置与环境变更只追加 Diff（不覆写初始前缀）**：
  - 每步采样前调用 `record_step_world_state_if_changed`，经 `WorldState::render_history_diff` 与 `world_state_baseline` 逐节比对：未变则零消息；变化则仅把变更节按角色合并后追加到历史尾部，并在 rollout 记 RFC 7386 merge patch（覆盖 cwd/多环境、sandbox/approval、`AGENTS.md` 替换、`<model_switch>`、协作模式、以及增量工具模式下的 `AdditionalTools` 细粒度增删改）。
  - **Reasoning Effort 切换**：开启 `ReasoningEffortOverride` 时，首个请求钉住顶层 `reasoning.effort`（`ReasoningEffortPin`），后续变更仅向历史尾部追加 `ResponseItem::ConfigurationUpdate { reasoning: { effort } }`。
  - **时间流逝**：顶部 `<environment_context>` 仅含日期，时间流逝靠尾部节流追加的 `CurrentTimeReminder`（`developer`）。
- **工具结果截断与裁剪**：
  - 写入内存 `ContextManager` 时即刻做 **Head+Tail 对半中间截断**（`policy * 1.2` 序列化冗余，按 UTF-8 字符边界），rollout JSONL 保留完整原始输出。
  - 常规采样期间**不做历史旧工具结果自动裁剪**；仅在远程压缩 V2 准备输入超窗时，从新到旧把旧工具输出替换为截断占位直到装入窗口。
- **压缩（4 种模式）**：
  - **本地压缩（`compact.rs`）**：尾部加 `SUMMARIZATION_PROMPT` 调 `/responses`；超窗时从头部 `remove_first_item()` 收缩；重建时按 `20,000` tokens 保留最近真实用户消息 + `CompactionSummary` + 重建的 `prefix`/`initial_context`。
  - **远程压缩 V2（`compact_remote_v2*.rs`）**：**不走独立端点，直接复用当前对话完全相同的前缀、工具、指令、缓存键与粘性路由走 `/responses`，仅在 `input` 尾部追加 `ResponseItem::CompactionTrigger {}`**，服务端流式返回 1 个加密 `ResponseItem::Compaction`；按 `64,000` tokens 保留最近用户消息/关键客户端项 + `Compaction` + 重建初始上下文。
  - **异步预压缩（`async_compaction.rs`）**：达阈值时后台经 HTTP 回放 `x-codex-turn-state` 投机压缩当前前缀快照，安装时原子校验版本并将 cutoff 后的 live suffix 拼在后面。
  - **TokenBudget 窗口重置（`compact_token_budget.rs`）**：跳过摘要直接开启新窗口，靠外部 notes/history 工具跨窗取回记忆。
- **Resume / Fork / Rollback**：
  - `reconstruct_rollout` 从最新有效 `Compacted` 记录起步，先逆向跳过历史 `ThreadRolledBack` 轮次，再正向重放消息与 `world_state_replay` merge patch 精确还原 `world_state_baseline`，因此恢复后仅对变化的配置向尾部追加 diff。
  - `GhostSnapshot` 已退役仅剩兼容配置；实时分支回退通过 fork + `fork_prefix_len` 完成。

## 提示词缓存相关处理
- **`prompt_cache_key` 与亲和路由（有）**：
  - `PromptCacheKey::SessionDerived`（默认）优先取 `session_id_override`（Ephemeral Fork / Guardian 共享父会话 ID），内部子会话取 `"{source}:{parent_thread_id}"`，普通会话取 `session_id`；`spawn_agent` 子线程继承父线程策略；`session-id` HTTP 头同步使用派生 cache key（注释明示 ChatGPT 端据此计算缓存亲和）。
- **`prompt_cache_options`（有，取代旧 `prompt_cache_retention`）**：
  - 全仓未发现 `prompt_cache_retention`，当前协议字段为 `prompt_cache_options: { "ttl": "30m" | "12h" }`，透传至常规采样与压缩请求。
- **`x-codex-turn-state` 单 Turn 粘性路由（有）**：
  - 每 turn 独立 `ModelClientSession` 从首包 HTTP 头或 WS 握手/事件捕获 `x-codex-turn-state` 存入 `OnceLock`，同 turn 后续工具轮、重试、前/后台压缩均回放（HTTP 头或 WS `client_metadata`），跨 turn 或切换 `auth_owner` / 模型回退即清空；另发 `x-codex-routing-hint`。
- **WebSocket v2 `previous_response_id` 增量发送与 Startup Prewarm（有）**：
  - 跨 turn 复用 `WebsocketSession` 连接；发送前用 `responses_request_properties_mismatch` 穷举校验 12 个非 input 字段一致、并用 `response_items_equal_ignoring_internal_metadata` 校验精确前缀，命中则仅发增量尾部 + `previous_response_id`，否则退回全量并记录细粒度归因指标。
  - 会话启动/idle resume 后台发送 `ResponseCreateWsRequest { generate: Some(false) }` 预热拿到 `response_id`，首轮真实请求直接续传增量。
- **前缀稳定性刻意工程（有，极其严密）**：
  - 初始上下文一次写入不原地改、配置变动只尾追 diff（有专门 `prompt_caching.rs` 集成测试逐字节断言前缀一致）；增量工具窗口使工具与指令变更均成尾部追加；`ReasoningEffortPin` + `ConfigurationUpdate`；确定性 UUIDv5 ID（`SYNTHETIC_OUTPUT_ID_NAMESPACE` 与 `RequestIds::id_by_content`，注释直白警告修改会令缓存失效）；工具与命名空间严格确定性排序；被拒媒体仅在请求副本投影不改内存历史；远程压缩 V2 复用全量热前缀。
- **显式块级 `cache_control`（无）**：Responses API 采用服务端隐式前缀匹配，无 Anthropic 式块级断点。
- **仍会破缓存/断增量的边界（已查实）**：
  - 普通窗口模式（非 `IncrementalTools`）下工具集或 `base_instructions` 变化会改写顶层 `tools` 或 `input[0]`。
  - 切换模型、`prompt_cache_key`/`prompt_cache_options`/`service_tier`/`text` 变动、`auth_owner` 变更、压缩/重置窗口、WS 426 或 5 分钟冷却退回 HTTP、历史 `tool_result_metadata` 延迟更新、以及本地压缩超窗触发 `remove_first_item()`（注意 `compact.rs:413` 有一处陈旧注释称删头保缓存，实则删 index 0 必破前缀缓存）。

## 没查清的点
- OpenAI 服务端闭源侧对 `prompt_cache_key`、`session-id`、`x-codex-turn-state`、`previous_response_id`、`AdditionalTools`、`ConfigurationUpdate` 的具体 KV Cache 路由与命中实现不可见。
- 第三方自定义 Responses 网关是否实际消费透传的 `prompt_cache_key` / `prompt_cache_options` 不在本仓范围内。
- `ext/skills/src/prompt_catalog.rs` 内部 token 预算裁剪与 delta 渲染模板、以及 Realtime 语音侧独立 `session.instructions` 同步细节未逐行展开。

---

# dsh / DeepSeek Harness 上下文与提示词缓存

## 依据
- **版本 / 提交**：`deepseek-harness` commit `a27af8b2726eccfcbdbffc1c79b5100248bb81bc`（`2026-12-26 23:42:48 +0800`），版本 `0.4.0-rc.1`，自研全插件化 TypeScript ESM Monorepo（基于 vendored Cordis 依赖注入与 waterfall 架构；多模型适配器 `llm-pi-ai` 封装 `@earendil-works/pi-ai@^1.11.0`）。
- **主要源码路径与关键符号**：
  - 主循环与不可变请求冻结：[agent.ts](~/harness-study/repos/deepseek-harness/packages/core/agent-loop/src/agent.ts#L404-L748)（`ReactLoopAgent`, `preStep`, `prepareRequest`, `buildRequest`）、[runtime-context.ts](~/harness-study/repos/deepseek-harness/packages/core/agent-loop/src/runtime-context.ts#L44-L93)（`RuntimeContextProjection`）
  - System Prompt 注册与增量接纳：[system-prompt/src/index.ts](~/harness-study/repos/deepseek-harness/packages/core/system-prompt/src/index.ts#L194-L310)（`SystemPrompt`, `SECTION_ORDERS`, `CONTEXT_ORDERS`, `orderTools`）、[admission.ts](~/harness-study/repos/deepseek-harness/packages/core/system-prompt/src/admission.ts#L75-L160)（`assembleSystemAdmission`）、[projection.ts](~/harness-study/repos/deepseek-harness/packages/core/system-prompt/src/projection.ts#L41-L43)
  - Session Surface 与工具历史：[session-store/src/index.ts](~/harness-study/repos/deepseek-harness/packages/core/session-store/src/index.ts#L594-L621)、[surface.ts](~/harness-study/repos/deepseek-harness/packages/core/session-store/src/surface.ts#L127-L175)、[tool-history.ts](~/harness-study/repos/deepseek-harness/packages/core/session-store/src/tool-history.ts)
  - DeepSeek 原生适配器（Anthropic Messages 协议）：[serialize.ts](~/harness-study/repos/deepseek-harness/packages/llm/llm-deepseek/src/serialize.ts#L27-L169)（`serialize`, `flushSystemUpdates`）、[models.ts](~/harness-study/repos/deepseek-harness/packages/llm/llm-deepseek/src/models.ts#L1-L23)（`DEFAULT_MODELS`: `deepseek-flash` vs `deepseek-v4-pro`）、[adapter.ts](~/harness-study/repos/deepseek-harness/packages/llm/llm-deepseek/src/adapter.ts#L127-L175)、[translate.ts](~/harness-study/repos/deepseek-harness/packages/llm/llm-deepseek/src/translate.ts#L36-L45)、[defaults.ts](~/harness-study/repos/deepseek-harness/packages/llm/llm-deepseek/src/defaults.ts#L13-L17)
  - 多协议适配器与投影：[llm/src/content.ts](~/harness-study/repos/deepseek-harness/packages/llm/llm/src/content.ts#L154-L442)（`projectFilesToText`, `projectToolUpdates`）、[llm-pi-ai/src/prefix-binding.ts](~/harness-study/repos/deepseek-harness/packages/llm/llm-pi-ai/src/prefix-binding.ts#L69-L96)（`bindThinkingToPrefix`）、[llm-pi-ai/src/catalog.ts](~/harness-study/repos/deepseek-harness/packages/llm/llm-pi-ai/src/catalog.ts#L523-L579)
  - 压缩、裁剪与图片卸载：[compaction-basic/src/index.ts](~/harness-study/repos/deepseek-harness/packages/compaction/compaction-basic/src/index.ts#L174-L294)、[region.ts](~/harness-study/repos/deepseek-harness/packages/compaction/compaction-basic/src/region.ts#L152-L826)、[summarizer.ts](~/harness-study/repos/deepseek-harness/packages/compaction/compaction-basic/src/summarizer.ts#L173-L253)、[compaction-tool-result-pruner/src/index.ts](~/harness-study/repos/deepseek-harness/packages/compaction/compaction-tool-result-pruner/src/index.ts#L144-L187)、[compaction-image-offload/src/index.ts](~/harness-study/repos/deepseek-harness/packages/compaction/compaction-image-offload/src/index.ts#L24-L43)
  - 上下文插件：[agent-instructions/src/files.ts](~/harness-study/repos/deepseek-harness/packages/context/agent-instructions/src/files.ts#L340-L405)、[time-context/src/index.ts](~/harness-study/repos/deepseek-harness/packages/context/time-context/src/index.ts#L184-L224)、[plan-mode/src/index.ts](~/harness-study/repos/deepseek-harness/packages/plan/plan-mode/src/index.ts#L183-L407)

## 上下文构成与顺序

DSH 坚持核心不变量 **`Model-visible ⟺ logged`**（所有发往模型的内容都由 append-only `SessionEvent` 经纯函数 `Surface` 确定性折叠重建，并在 `buildRequest()` 中对 `GenerateOptions` 做 `deepFreeze`），且**原生适配器默认对接 DeepSeek 的 Anthropic Messages 端点（`https://api.deepseek.com/anthropic/v1/messages`）**，而非旧 OpenAI Chat Completions。

1. **System Prompt 静态段（`ctx.systemPrompt.section()`）严格顺序（`SECTION_ORDERS`）**：
   - 仅放进程无关、跨会话稳定的静态指令，按 `(order, Unicode code-unit name)` 升序以 `\n\n` 连接：
     1. `-1000` `HARNESS_IDENTITY`（`"You are an AI agent powered by DeepSeek Harness."`）
     2. `0` `DEPLOYMENT_PERSONA_PREFIX`
     3. `100` `BEHAVIOR_PROGRESS_UPDATES`
     4. `500–501` `PLAN_POLICY` / `plan:status`
     5. `600` `TEAM_POLICY`
     6. `800` `PTC_ONLY`（开启 PTC 时声明仅调 `run_code`）
     7. `900` `FILE_REFERENCE`（`@path` 语法）
     8. `1000–3000` 各活跃工具自带 `guidance`（按 `bash 1000` 到 `computer_use 3000` 固定序号，仅当前 scope 可见的工具才渲染）
     9. `3100` `MCP_SERVERS`（MCP instructions 与按需加载目录）
     10. `5000` `TOOLS_SDK`（PTC TypeScript SDK 声明）
     11. `9000` `DELIVERABLE_FILE_REFERENCES`、`10000–10100` 纯静态 `HARNESS_SOURCE`/`WEB_SURFACE`、`10200` `DEPLOYMENT_PERSONA_SUFFIX`。
   - **彻底移出 System Prompt 的动态内容**（全部走 `user/message` `<system-reminder>`）：
     - `RuntimeContextProjection`（`CONTEXT_ORDERS`：`100` CWD、`101` execution host、`105` 其他目录、`110` sandbox、`115` approval、`120` subagent 委托、`200–220` checkout 路径/GUI URL/plugin CLIs）。
     - `AGENTS.md`/`CLAUDE.md`（`agent-instructions` 在 `pre-step` 以 `user/message` 注入，位于用户 prompt 之后、`runtime-context` 之前）。
     - Skills 目录（`skill-catalog`，`<available_skills>` 摘要，SHA-256 去重）。
     - 时间（opt-in `time-context` 每 10 分钟追加一次 ISO 时间+耗时；opt-in `latest-reminder` 仅在真实用户步追加日期+星期）。
     - **未发现** Git 状态（branch/status/log）注入，也**未发现**跨会话 Memory 子系统。
2. **Tools Schema 组装与排序**：
   - `ToolsService` 采用 `global → preset → agent` 分层作用域；`ToolStep.capture()` 锁定单步工具快照。
   - `orderTools()` 强制 **locale 无关的 Unicode code-unit 字典序**（或带 `<unlisted-tools>` 的显式序）。
   - 支持 `tool-registry-native` 与 `tool-registry-ptc`（仅暴露 `run_code`）；MCP 按需加载时暴露 `mcp__<server>__load_tools`，加载后以 `developer/message` (`tool-addition`) + `deferLoading: true` 增量激活。
3. **Wire 序列化与消息顺序**：
   - `LlmRuntime.adapterStream()` 先依次执行：`projectFilesToText`（所有文件均转只读路径文本，不传字节）→ 无视觉模型图片降级 → `projectToolUpdates` → `fitOutputCap`。
   - **DeepSeek 原生 `serialize()`**：开头连续 `system` 拼进顶层 `system`；中途 `system`（当 `systemPromptUpdate === 'in-history'`，默认 `deepseek-flash` 开启、`deepseek-v4-pro` 未开启）和 `developer` 工具增删块（`tool_addition`/`tool_removal` + 头 `anthropic-beta: mid-conversation-tool-changes-2026-07-01`）经 `flushSystemUpdates` 重排至前一个 `user`/tool-result turn 之后、下一个 `assistant` 之前；相邻 `tool` 与 `user` 合并为单条 `user` 消息并**强制所有 `tool_result` 排在普通 text/image 块之前**；每条历史 `assistant` 的 `reasoning` **跨轮全部保留**为 `thinking` 块（同模型带 `signature`，跨模型仅去签名保留文本）。
   - **`llm-pi-ai` 适配器**：对 Anthropic 通过 `bindThinkingToPrefix()` 维护链式 SHA-256 前缀摘要，前缀失配时剥离签名 thinking（但 manual thinking 开启时强制保留未闭合工具轮的最后一条 assistant thinking）；中途 system 在不支持的模型自动降级为 `<system-reminder>` user 消息。

## 初始化写入
- **配置与目录**：`$DSH_HOME`（默认 `~/.dsh`）与 `$DSH_AGENTS_HOME`（`~/.agents`）；按 bundle + profile + `--patch` 叠加 `cordis.patch.yml`。
- **延迟落盘与空初始化**：`SessionHeader`（`version: 4`）仅在内存构建，默认 JSONL 存储（`session.v4.jsonl.zstd`，Zstd 帧压缩，可选 SQLite 后端）采用**惰性物化**，首次 `append`/`flush` 才建文件；空白新会话不写任何初始事件。
- **指令发现来源**：用户全局链（`~/.dsh/AGENTS.md` → `~/.agents/AGENTS.md` → 可选远端家目录）+ 项目祖先链（从 `.git` 根到 `cwd` 逐层查 `AGENTS.md`/`CLAUDE.md` 再查 `AGENTS.local.md`/`CLAUDE.local.md`），同组内容 SHA-256 去重，单文件上限 1 MiB、链上限 64 KiB。
- **首条 System 落盘时机**：直到第一个被接受的 step 在 `prepareRequest()` 通过后，才向 surface node 0 提交首条 `system/message`，再提交 `user/message`（用户输入 → `agent-instructions` → `runtime-context` → `skill-catalog` 等）与 `request/header (reason: 'initial')`。后续每步重算对比，`deepEqualJson` / SHA-256 未变则零追加。

## 后续操作如何改上下文
- **双队列持久化 Inbox**：`followup()` 进 `next-turn`；`steer()` 进 `next-step`（当前 turn 下一步立即认领）；`inject()` 进 `next-step` 不唤醒。取消/异常时 `returnClaims()` 退回未开步消息，`ToolCallRecovery` 为未结清 tool call 补错误 `tool/result`。
- **工具输出截断落盘与裁剪**：
  - `dsh-spill-policy` 在 `tools/post-execute` 拦截（跳过 `read`）：超 `maxInlineTokens = 12500` 时全文落盘 `spillStore`，内联返回 `head + [...] + tail + spillNotice`。
  - **不做常态化每步 micro-compact**；`ToolResultPruner` 仅在 `context-overflow` 恢复第一阶段把超 `8192` code points 的历史 `tool/result` 原地 `replace` 为 `头 4096 + 尾 1024`。
  - `dsh-compaction-image-offload` 在路由报 `IMAGE_OFFLOAD_REQUIRED` 时写入 `@messageProjection` 事件 `image/offload`，按量子批量把最旧图片投影为带路径文本占位并重试。
- **压缩（`BasicCompactionEngine`）**：
  - 压力触发：`totalTokens >= floor(min(contextWindow * 0.9, contextWindow - 32768))`（使用 `tokenMeter` 实测 usage 锚点 + 增量估算）；切模型超新窗口时先由旧模型压缩；溢出时先无模型 prune 再全量 compact。
  - 保护 surface node 0 且绝不拆散 tool pairing；默认 `retainTail = false`，用 `<compacted-summary>` + `<recent-messages>`（最多 `min(32768, 16% window)`，不含 reasoning）通过 `surfaceOp: replace` 替换区间。
  - **摘要复用热前缀**：`summarizeWithLlm()` 原样重放 system head、tools、toolHistory、被压缩区间及 `reasoningEffort`，尾部追加 `COMPACTION_INSTRUCTION`（带头 `x-deepseek-harness-compact: 1`），要求新 checkpoint 严格小于原 token 数。
  - 压缩完成后触发 `needsRebuild = true`，下一步先清空残留中途 `system/message`，再把 **surface node 0 原地重建为干净的最新 sections 合集**，被遮蔽的 `runtime-context`/`agent-instructions`/`skill-catalog` 随之重发最新快照。
- **Resume / Fork / 中间注入**：
  - Resume 自动修补崩溃遗留未闭 turn，重放 Surface 与投影；表面未变则延续原 series，系统提示仅对变化节追加 delta，不改 node 0。
  - Fork 复制 `[0..boundary]` 精确前缀并关闭未结 turn；`subagent_fork` 刻意禁选模型以继承父级完整前缀和路由。
  - Plan Mode 进入时追加 `plan:policy`/`plan:status` 与 `exit_plan_mode`，**退出时仅改 `plan:status` 为单行 inactive，刻意保留 `plan:policy` 和 `exit_plan_mode` 不撤回**；`read`/`write`/`edit` 触及子目录后按需增量注入新发现的 `AGENTS.md`/`CLAUDE.md`；每 64 步未更新未完 todo 注入提醒，重复工具调用第 3/5/8 次提醒；兼容 Claude Code / Codex Hooks。

## 提示词缓存相关处理
- **显式 `cache_control` / `prompt_cache_key`（原生 DeepSeek：无；`llm-pi-ai` 路由：有透传）**：
  - 原生 `dsh-llm-deepseek` [serialize.ts](~/harness-study/repos/deepseek-harness/packages/llm/llm-deepseek/src/serialize.ts#L152-L169) **不发送 `cache_control` 也不发送 `prompt_cache_key`**，完全依赖 DeepSeek 服务端自动前缀 KV Cache；HTTP 头发送 `x-deepseek-harness-session-id` / `x-deepseek-harness-user-id` / `x-deepseek-harness-compact: 1`。
  - `llm-pi-ai` 向上游 `@earendil-works/pi-ai` 透传 `cacheRetention`、`sessionId` 及全套 `compat` 开关（`cacheControlFormat`、`promptCacheKeyMode`、`supportsLongCacheRetention`、`supportsCacheControlOnTools`、`supportsMessageThreads`）。
- **静态/动态双通道隔离（有，源码明文以缓存为理由）**：
  - 不使用单字符串哨兵，而是把 CWD、sandbox、approval、subagent 委托、checkout 路径、URL、`AGENTS.md`、Skills、时间全部移出 `system` 放进尾部 `user/message` `<system-reminder>`；`harness-dev-context` 甚至为旧会话保留 legacy 原文防恢复时改写前缀。
- **Append-Only 系统更新与工具增量激活（有）**：
  - 常规期所有 section 变化由 `assembleSystemAdmission()` 尾部追加新 `system/message`，绝不改 node 0，直到压缩后才重建。*注意*：`deepseek-v4-pro` 未在默认目录开启 `systemPromptUpdate: 'in-history'`，其后续 `system/message` 会合并回顶层 `system` 从而破坏前缀。
  - `deepseek-flash` 支持 `toolUpdate: 'addition-only'`（`defer_loading: true` + `tool_addition` + `mid-conversation-tool-changes-2026-07-01` beta），Anthropic 路由支持 `in-history`；Plan Mode 全程不删工具且不撤回 `exit_plan_mode`，正是为避免触发 `addition-only` 的 rebase 清缓存。
- **按量子批量 Image Offload 与拒绝常态 Micro-Compact（有）**：
  - DeepSeek 默认 `imageOffloadCountQuantum = 20` / `64 MiB`，`pi-ai` 默认 `10` 张（源码注释：每 10 张图只重写一次前缀，而非每张图都破缓存）。
- **热缓存复用压缩与 Fork（有）**：
  - Compaction 摘要复用主会话前缀/工具/路由/`reasoningEffort`；`subagent_fork` 强制继承父路由与前缀。
- **精细化互斥缓存观测（有）**：
  - `TokenUsage` 严格拆分互斥的 `inputTokens`（未命中）、`cacheReadTokens`（解析 `cache_read_input_tokens`）、`cacheWriteTokens`（`cache_creation_input_tokens`），全链路落库并在 UI 计算精确缓存命中率。

## 没查清的点
- 外部依赖 `@earendil-works/pi-ai` 未安装在本仓 `node_modules` 内，故 `dsh-llm-pi-ai` 委托给它的底层细节（如 `openai-completions` 下 `thinkingFormat: 'deepseek'` 跨轮行为与断点放置）无法直接从本仓读到（可交叉参考第一篇 Pi 源码）。
- DeepSeek 服务端 `/v1/messages` 对中途 `role: 'system'`、`tool_addition`/`tool_removal`、多轮历史 `thinking` 块的实际 KV Cache 命中规则以及 `x-deepseek-harness-session-id` 是否参与路由亲和属闭源服务端行为。
- `packages/experimental/*` 与 `packages/connector/*` 的部分业务 section 文本未逐一展开。

---

# OpenCode 上下文与提示词缓存

## 依据
- **版本 / 提交**：`anomalyco/opencode` commit `af5bda3928d4ed0e56f322a17b69e6ec3ca4de53`（`2026-12-26 10:28:25 -0600`）。
- **重大架构演进提示**：旧版 `packages/opencode`、`MessageV2.toModelMessages`、`ProviderTransform.applyCaching`、`SessionCompaction.prune`、`experimental.chat.{system,messages}.transform` **均已彻底移除**；当前为基于 Effect 的 `packages/core` + 自研 TS 协议缓存引擎 `packages/ai`（`@opencode/ai`）+ 对齐 Rust SDK `packages/ai-rs`（`opencode-ai`），仅第三方扩展 provider 走 `aisdk.ts` 兼容桥接。
- **主要源码路径与关键符号**：
  - 上下文与指令基线冻结：[context.ts](~/harness-study/repos/opencode/packages/core/src/session/context.ts#L228-L271)（`SessionContext.select`）、[instruction-state.ts](~/harness-study/repos/opencode/packages/core/src/session/instruction-state.ts#L78-L173)（`InstructionState.{prepare,apply,advanceEpoch,rewind,at}`）、[model-request.ts](~/harness-study/repos/opencode/packages/core/src/session/model-request.ts#L114-L575)（`SessionModelRequest.{baseTranscript,prepare}`, `boundMedia`）
  - 消息转换与系统提示：[to-llm-message.ts](~/harness-study/repos/opencode/packages/core/src/session/runner/to-llm-message.ts#L93-L466)（`toLLMMessages`）、[optimize.ts](~/harness-study/repos/opencode/packages/core/src/plugin/optimize.ts#L28-L135)（`OptimizePlugin`）、[tool.ts](~/harness-study/repos/opencode/packages/core/src/tool.ts#L614-L702)（`Tool.snapshot`）
  - 压缩、输出截断与历史读取：[compaction.ts](~/harness-study/repos/opencode/packages/core/src/session/compaction.ts#L368-L1262)（`SessionCompaction.{precompute,compact,summarize,compactNatively}`）、[tool-output.ts](~/harness-study/repos/opencode/packages/core/src/tool-output.ts#L16-L152)、[history.ts](~/harness-study/repos/opencode/packages/core/src/session/history.ts#L100-L308)
  - 缓存策略、WS 续传与保活：[cache-policy.ts](~/harness-study/repos/opencode/packages/ai/src/cache-policy.ts#L1-L244)（`applyCachePolicy`, `QWEN`, `gatewayCache`）、[prepare.rs](~/harness-study/repos/opencode/packages/ai-rs/crates/opencode-ai/src/protocols/prepare.rs#L624-L725)（`apply_cache_policy`）、[open-responses-continuation.ts](~/harness-study/repos/opencode/packages/ai/src/protocols/open-responses-continuation.ts#L140-L245)、[affinity.ts](~/harness-study/repos/opencode/packages/core/src/session/affinity.ts#L6-L7)、[warming.ts](~/harness-study/repos/opencode/packages/core/src/plugin/warming.ts#L1-L243)（`WarmingPlugin`）

## 上下文构成与顺序

1. **`system` 数组（默认 2 个 `SystemPart`）**：
   - **`system[0]`**：基础 Agent / Harness 提示词（自定义 `agent.system` 或 `system.txt` 按工具展开），经 `OptimizePlugin` 按模型族改写（GPT 覆盖为 `gpt*.txt`，Claude/Kimi/Meta 追加专属片段），若开启 `full_codemode` 替换并行工具行。
   - **`system[1]`**：由 `InstructionState` 冻结的初始指令基线，内部 11 类源**刻意按跨会话共享度从高到低排序**（[context.ts](~/harness-study/repos/opencode/packages/core/src/session/context.ts#L254-L271)）：
     1. `CodeModeInstructions`（Code Mode 工具目录）
     2. `CodeModeAgents`
     3. `McpInstructions`（按 server 名排序）
     4. `ReferenceInstructions`（按 name 排序；开 `home_memory` 时含 `<global.data>/files`）
     5. `SkillInstructions`（`<available_skills>`，按 id 排序）
     6. `MachineInstructions`
     7. `InstructionDiscovery`（全局 → 项目向上发现的 `AGENTS.md`/`CLAUDE.md` → 配置 `instructions`）
     8. `InstructionBuiltIns`：`core/date`（`date.toDateString()` 天级精度）、`core/environment`（`<env>`）、`core/temp-dir`
     9. `SessionCwdInstructions`（非本地/切目录后的目录指令）
     10. `InstructionEntry`（API 附加的 `<context key="...">`）
     11. `AgentInstructions`（**刻意放最后**：Build ↔ Plan 切换不波及前 10 项）。
   - **各协议对 `system` 的拆分/合并**：Anthropic 与 Bedrock 与 Gemini 保持多块数组（各自独立挂断点）；OpenAI Chat 启用显式 `cacheControl` 时保留多段数组否则 `\n` 合并为单字符串；OpenAI Responses **弃用顶层 `instructions`**，合并为 `input` 开头的 `developer` 消息（注释：`GPT-6.2 models never cache top-level instructions`）。
2. **`tools` Schema**：
   - 按模型策略过滤（如 GPT-5+ 暴露 `patch` 隐藏 `edit`/`write`）、权限过滤，并按 Code Mode 分流（将普通工具归入 `codemodeEntries`，对外仅暴露 `execute`）。
   - **确定性排序**：直接工具按 ASCII 字典序排列，`execute` 固定放末尾。
3. **历史 `messages`（`toLLMMessages`）**：
   - `user` 按序拼「附加 `skills` 展开 → `message.text` → `files` 附件（inline `@mention` 媒体去重）」；`synthetic`/`skill`/`shell`/`location-switched` 转 `user`；`model-switched` 仅同模型切推理变体时发 `Message.effort`；`assistant` 后紧跟拆出的 `Message.tool`，跨模型/跨 `credentialID` 剥离签名与加密推理；`system`（`InstructionState` 增量更新）在 Claude Opus 4.8+/5+ 保留为 `role: "system"`、OpenAI Responses 转 `developer`、其余协议降级为 `<system-update>` `user` 消息；`compaction` 展开为原生 canonical window 或 `<conversation-checkpoint>`（含 `<summary>` + 动态还原的 `<recent-context>`）。
   - 发给 `@opencode/ai` 前经 `unsupportedParts`（MIME/模态检查）与 `boundMedia`（媒体滞回裁剪）。

## 初始化写入
- `Session.create` 仅向 SQLite `session_v2` 写入元信息事件，**不写任何消息或 `instruction_state`**。
- 首步运行前 `InstructionState.prepare` 并行读取全部 11 类指令源，对规范化 JSON 算 SHA-256，内容去重写入内容寻址表 `instruction_blob`，初始化 `instruction_state`（`epoch_start = seq`, `initial_values = current_values`）；首步不产生历史消息，此后全 epoch 的 `system[1]` 均只从 `initial_values` 渲染。
- **配置与指令发现**：覆盖系统级（含 macOS MDM / Windows GPO）、全局 `<global.config>` / `~/.claude` / `~/.agents`、项目向上查找 `.opencode` / `opencode.json(c)`；指令文件全局按 `<global.config>/AGENTS.md > ~/.claude/CLAUDE.md` 取一，项目向上至 home/project root 每层按 `AGENTS.md > CLAUDE.md` 取一（单文件上限 512 KiB），并挂 100ms 防抖热监听；配置 `instructions` 还支持 glob 与 HTTP(S) URL。
- **新 Hook 体系（16 个强类型 Hook）**：`prompt`、`context`/`compaction`/`generate`/`title`（统一可改 `system`/`messages`/`tools`/`options`）、`experimental.step`、`experimental.idle`、`fork` 等。

## 后续操作如何改上下文
- **用户新消息 / 附件 / `@file` / 模式切换**：
  - 经 `SessionInbox` 按 `steer`（步间插入）或 `queue`（空闲边界晋升）投递；附件硬限 20 MiB；`@file` 封装入 `files`，`@skill` 展开放正文前，`@agent` 仅记录不改会话 agent。
  - **Build ↔ Plan 切换与所有指令变更**：不改 `system[1]`，而是由 `InstructionState.commit` 检测源 hash 变化后追加时间序 `system` 消息（`InstructionDiscovery` 变化优先发 unified diff）。
  - `ReadTool` 读取文件后调用 `SessionInstructions.discover` 按需向上发现子目录新 `AGENTS.md`/`CLAUDE.md`，去重后追加 `synthetic` 消息。
- **工具结果截断、Prune 移除与媒体滞回裁剪**：
  - 实时截断上限 `2000 行` / `50 KiB`，超限全文落盘 `<global.data>/tool-output/tool_<id>`（保留 7 天），内联**保留首尾各一半** + 路径指针。
  - **旧版 `SessionCompaction.prune` 已彻底移除**（[normalize.ts](~/harness-study/repos/opencode/packages/core/src/config/normalize.ts#L400) 标为 unsupported），不再原地改写旧工具文本。
  - 新增媒体滞回裁剪 `boundMedia`（图片 25→15 MiB、音视频 60→30 MiB / 4→2 个）+ `MediaLimit` 遇错学习上限留 25% 余量重试。
- **压缩（`SessionCompaction`）**：
  - 自动触发：实测 usage 锚点 + 增量估算 ≥ `window - max(15%, 16000)`；支持 **后台预计算摘要（`precompute`）**：在接近阈值且距上次响应 `<= cacheLifetime - 30s`（缓存尚热）时 fork 后台 fiber 提前生成摘要，但不提前替换，真到阈值再换入。
  - **双模式**：(A) Summary 模式原样复用 `[system][tools][messages]` 吃热缓存，保留区 `keep: 15,000` tokens 仅存 `keepID`（读取时动态重建、工具输出截 1250 字符），超窗依次降级为去尾原样 → 扁平文本 5 级逐轮收缩；(B) Native 模式支持 OpenAI Responses `compaction_trigger` 或 `/responses/compact`。
  - 完成后调用 **`InstructionState.advanceEpoch`** 将当前最新指令折叠进新 `initial_values`，后续 `SessionHistory.messageEntries` 直接从最新可回放 compaction 的 `seq` 起切片读库（跨模型/账号不可回放时自动回退更早检查点）。
- **Resume / Fork / Revert / 中间注入**：
  - 服务重启由 `SessionRestart` 恢复挂起 claim（上限 10 次）并注 `CONTINUE_AFTER_SERVER_RESTART`；Fork 拷贝已结算消息并用 `InstructionState.at` 精确还原父会话指令状态 + 共享 affinity；Revert 分 `stage/clear/commit`，提交时 `InstructionState.rewind` 倒回 `current_values` 但**保留 `initial_values` 基线**。
  - 最大步数在请求副本尾临时插 `Message.assistant` 提醒；输出截断/空响应各最多 3 次 synthetic 续写；`GoalPlugin` 压缩后补发 `<system-update>` 目标提醒；**未发现**运行时 `doom_loop` 拦截（仅残留在 V1 迁移与 UI 文案）。

## 提示词缓存相关处理
- **统一断点策略 `applyCachePolicy`（TS 与 Rust `ai-rs` 1:1 对齐，有）**：
  - 仅对声明 `capabilities.cache.explicit` 的模型生效；默认 `AUTO = { tools: true, system: true, messages: { tail: 1 } }`，总预算 `maxBreakpoints = 4`，**不再是旧版“前 2 system + 最后 2 非 system”**，而是精准投放 **1 + 2 + 1 = 4 个断点**：
    1. `tools` 最后一个叶子工具；
    2. `system[0]`（agent/harness prompt）；
    3. `system[last]`（`system[1]` 冻结指令基线）；
    4. `messages` 跳过 marker 后的最后 1 条真实消息的最后可缓存块。
  - Anthropic Messages 发 `cache_control: { type: "ephemeral", ttl? }`；Bedrock Converse 发位置式 `{ cachePoint: { type: "default", ttl? } }`（对 6 个旧 Claude 型号剥离 `"1h"`）；Alibaba Qwen 仅允许 `["system", "messages"]`（跳过 `tools`）；OpenRouter/Vercel AI Gateway 通过 `gatewayCache(modelID)` 仅对 `anthropic/*` 与 `qwen/*` 放断点，**刻意跳过 Gemini**（注释：Gemini 只认最后一个断点，放 tail 上每步重写缓存更贵）。
- **隐式缓存键、亲和路由与 WebSocket 增量（有）**：
  - `SessionAffinity.get(session) = session.parentID ?? session.fork?.sessionID ?? session.id`（子会话与一跳 fork 共享父亲和键），随 `prompt_cache_key`（OpenAI/Azure/OpenRouter/Moonshot/Cerebras/DeepInfra/Fireworks/Meta/Venice/Mistral 等）及 6 个亲和 HTTP 头（`x-session-affinity`、`X-Session-Id` 等）发送；OpenAI 支持 `"24h"` 走 `prompt_cache_retention`、其余走 `prompt_cache_options: { ttl }`；DeepSeek 走服务端自动缓存，不发 `prompt_cache_key`。
  - OpenAI Responses 支持 WebSocket `previous_response_id` 增量 delta 续传（`open-responses-continuation.ts`）。
- **主动保活 `WarmingPlugin`（有）**：
  - 按 `0.9 * cache.ttl`（默认 4 分钟，最长 30 分钟）发 `OK` 保活请求，若发现 `cache.read < cache.write`（已 miss 重建）立刻停发止损。
- **跨流程前缀共享与稳定性（有）**：
  - `primary`、`compaction`、`generate` 共用 `baseTranscript` 与核心 hooks；`InstructionState` 冻结基线 + 共享度排序 + 天级日期 + 无历史 `prune` + 媒体滞回窗口 + 后台预压缩仅在热缓存窗口触发。
  - 计费支持 models.dev v2 按 TTL（`5m`/`1h`）分别计 `cache.write` 及 OpenTelemetry span 记录。
- **潜在破缓存点**：第三方插件仅 hook `context` 而未同步 hook `compaction`/`generate`；跨越媒体滞回阈值；多跳嵌套 fork 尚未持久保存根 lineage（源码留 TODO）。

## 没查清的点
- TUI / Desktop / `cli-rs` 输入框侧 `@file`/`@agent`/`@skill` 词法拆分细节未逐行核查。
- `claude-agent` 子进程桥接外部 `@anthropic-ai/claude-agent-sdk` 的内部缓存逻辑不在本仓源码中。
- 远端 `models.dev` 动态目录中各小众第三方模型的默认 `cache.ttl` 配置依赖运行时远端数据。

---

# Kimi Code 上下文与提示词缓存

## 依据
- **版本 / 提交**：`MoonshotAI/kimi-code` commit `2cbcdfaebed7f4e3c0bf5197b43aa2b31f3abab9`（`2026-12-26 08:04:47 -0800`），全 TypeScript / Node.js pnpm monorepo（v2 四层 DI 架构 `App → Project → Session → Agent`）。
- **主要源码路径与关键符号**：
  - 核心循环与协议编译管线：[loop-actor.ts](~/harness-study/repos/kimi-code/packages/core/src/loop/loop-actor.ts#L137-L325)（`LoopActor`, `LoopMailbox`）、[pipeline.ts](~/harness-study/repos/kimi-code/packages/core/src/llm/protocol/pipeline.ts#L127-L164)（`runPipeline`）、[recovery.ts](~/harness-study/repos/kimi-code/packages/core/src/llm/policy/recovery.ts#L74-L112)（`createRecoveryMemory`）、[thinking.ts](~/harness-study/repos/kimi-code/packages/core/src/llm/thinking.ts#L201-L214)（`resolveThinkingKeep`）
  - 协议实现与 Kimi 定制：[provider/kimi/protocol.ts](~/harness-study/repos/kimi-code/packages/core/src/llm/builtin/provider/kimi/protocol.ts#L141-L201)（`kimiOpenAIProtocol`, `kimiAnthropicProtocol`）、[anthropic/lower.ts](~/harness-study/repos/kimi-code/packages/core/src/llm/builtin/protocol/anthropic/lower.ts#L205-L413)（`annotateCache`）、[openai/lower.ts](~/harness-study/repos/kimi-code/packages/core/src/llm/builtin/protocol/openai/lower.ts#L346-L389)
  - Profile、动态工具与提醒：[profile-shared.ts](~/harness-study/repos/kimi-code/packages/agent-core-v2/src/app/agentProfileCatalog/profile-shared.ts#L126-L192)、[system.md](~/harness-study/repos/kimi-code/packages/agent-core-v2/src/app/agentProfileCatalog/system.md#L1-L49)、[toolSelectService.ts](~/harness-study/repos/kimi-code/packages/agent-core-v2/src/features/toolSelect/toolSelectService.ts#L161-L190)、[reminderService.ts](~/harness-study/repos/kimi-code/packages/agent-core-v2/src/features/reminder/reminderService.ts#L45-L330)
  - 压缩、回退、侧边问答与缓存遥测：[fullCompactionService.ts](~/harness-study/repos/kimi-code/packages/agent-core-v2/src/features/compaction/fullCompactionService.ts#L1207-L1725)、[compactionRetention.ts](~/harness-study/repos/kimi-code/packages/agent-core-v2/src/agent/contextMemory/compactionRetention.ts#L116-L184)、[undoService.ts](~/harness-study/repos/kimi-code/packages/agent-core-v2/src/agent/undo/undoService.ts#L95-L145)、[btw.ts](~/harness-study/repos/kimi-code/packages/agent-core-v2/src/features/btw/btw.ts#L16-L20)、[requestObservation.ts](~/harness-study/repos/kimi-code/packages/agent-core-v2/src/agent/loop/requestObservation.ts#L536-L581)（`trackCacheBreak`）、[cache-hint-controller.ts](~/harness-study/repos/kimi-code/apps/kimi-code/src/tui/controllers/cache-hint-controller.ts)

## 上下文构成与顺序

每一步依次经过 7 个 `LlmResolver`（`tool-select` → `agent-media-tools` → `structure` → `agent-media` → `agent-request-metadata` → `managed-instructions` → `bash-tool-schema`）与 6 阶段协议编译管线（`legalize → convert → merge-turns → annotate-cache → finalize-params → flatten`）。

1. **极简纯静态 System Prompt**：
   - 仅含内置角色模板 `system.md`（按是否只读展开 `coding.md`/`delivering-work*.md`，主 agent 调 Kimi 模型时可被云端 `model_system_prompt` 替换）+ 会话创建时冻结的 `<organizationInstructions>` + 可选本地托管策略 `managedPolicy.instructions`（上限 64KB，由 resolver 尾部动态追加）。
   - **明确剥离出 System Prompt、全部改为消息级 `<system-reminder>` 的项**：日期（仅日期+时区不含时刻，跨日追加）、OS/Shell/CWD/两层目录树/Additional Dirs、`AGENTS.md`、Skills 目录、Plugin 指令（64KB 预算）、Subagent 角色与模型池。
   - **未发现**读取 `CLAUDE.md` 的逻辑（只读 `AGENTS.md`/`agents.md`），也**未发现**跨会话长期 Memory 系统。
2. **Tools Schema 冻结与动态按需挂卸**：
   - `AgentToolRegistryService` 与 `toActiveToolDescriptions` 按 `name.localeCompare` 字典序排序；MCP 工具与插件工具默认 `deferred: true`。
   - **顶层 `tools` 永久锁定为启动基线**，绝不追加迟到 MCP 工具。当模型支持 `dynamically_loaded_tools` 时，顶层仅保留内联工具 + `select_tools`，在 `messages[0]` 前置一条 `user` `<tools_added>` 快照；模型调用 `select_tools` 后向历史追加 `{ role: 'system', tools: [...] }`（Kimi OpenAI 协议原生下发，卸载则发 `{ role: 'system', unload_tools: [...] }`）。不支持该能力的模型则在请求层展开基线 deferred 工具并剥离 `select_tools`。
3. **消息历史与多协议序列化**：
   - Kimi OpenAI：顶层 system 为 `messages[0]`，保留中途 `system.tools`/`unload_tools`；`tool` 默认 `keep_parts` 保留多模态；开启思考且 `keep === 'all'`（默认）时 `preserveThinking: true`，**所有历史 assistant 均回传 `reasoning_content`（缺失补 `""`）**。
   - Anthropic / Kimi Anthropic：中途 system 降为 `<system>...</system>` `user` 消息；连续 `user`/`tool_result` 合并；`thinking.keep` 非 `'all'` 时映射为 `context_management.edits: [{ type: 'clear_thinking_20251015', keep }]`。
   - OpenAI Responses：顶层 `instructions`（特定模型改 `input[0]` `developer`），`store: false`，`include: ['reasoning.encrypted_content']`；Google GenAI：走 `systemInstruction`，按调用序对齐 `functionResponse`。

## 初始化写入
- **持久化存储**：每 agent 一份 append-only `agents/<agentId>/wire.jsonl`（首行 `metadata`，大媒体脱水至 BlobStore）+ 原子会话元数据 `state.json` + SQLite 索引库（仅存会话列表索引，不存正文）。
- **加载来源**：
  - `AGENTS.md`：`~/.kimi-code/AGENTS.md` → `~/.agents/{AGENTS,agents}.md` → 从 Git worktree 根到 `workDir` 逐级 `.kimi-code/AGENTS.md` 及 `{AGENTS,agents}.md`（超 32KB 仅告警不截断）。
  - Skills：`~/.kimi-code/skills`、`~/.agents/skills`、项目 `.kimi-code/skills` & `.agents/skills` 及插件/内置来源。
- **冻结 vs 动态**：
  - **启动冻结落盘**：`profile.bind` 冻结基础 `systemPrompt`；`startLoop` 最多等 2000ms 初始 MCP 后冻结 `loop.seedProfile({ systemPrompt, tools })`，首步前写 `tools.settled` 与 `ToolSelectInitialized`。
  - **首步与变更时按 `ReminderFold` 增量注入**：环境快照、`AGENTS.md`（含工具访问子目录触发 `tree-sitter-bash` 探测新 `AGENTS.md`）、Skills、Plugin 指令、Subagent 角色、日期等全部首次全量、变更仅发增量 diff。

## 后续操作如何改上下文
- **用户消息与三队列邮箱**：`LoopMailbox` 区分 `normal`（普通排队）、`outbox`（通知与 `steer` 抢占）、`remind`（被动附着不唤醒）；`/skill` 展开为 `user` 消息，模型调 `Skill` 工具经 50k 限流后以 `remind` 追加 `user` 消息；`steer` 在未开始流式 `tool_call` 前可打断当前请求；取消时抢救非空文本/思考并清空未完 `toolCalls`，追加 `interruption_reminder`。
- **工具结果限流、熔断与裁剪**：
  - 默认上限 `50,000` 字符、单行 `2,000` 字符、落盘上限 `10,000,000` 字符；超限时全文落盘，内联留 **前 4096 + 后 1024 字符** 与 `output_path`。
  - `AgentToolDedupeService` 连续相同调用第 3/5/8 次尾追 `<system-reminder>`、第 12 次强制收尾、超 12 次熔断。
  - **未发现**常规文本旧工具结果的本地 micro-compaction；仅在 `request_too_large` 时由 `createMediaDegradeRecovery` 保留最近 2 个媒体、其余旧媒体在请求投影层降级占位，并经 `LlmRecoveryMemory` 粘性复用。
- **压缩（`AgentFullCompactionService`，`head-tail-v1`）**：
  - 自动触发：`usedSize >= 0.85 * maxSize` 或 `usedSize + 50,000 >= maxSize`（以最近带 usage 的 assistant 为准），另支持溢出应急最多 3 次。
  - **复用热前缀生成摘要**：取到 `anchorIndex` 为止的原样前缀 + 相同 `systemPrompt`/`tools`/`cacheKey`，补齐悬挂工具占位后追加 `compaction-instruction.md`（超窗按 `0.7 → 0.5 → 0.35` 裁头）；强制校验 `<summary>`。
  - **重构上下文（3 段）**：① `beforeSummary`（在 20,000 token 预算内保留旧真实用户输入，首条尽量固定，超限中段插省略提醒）→ ② `summaryMessage`（`<summary>` + 自动拼实时 `## TODO List` + `## Context Recovery` 给出 `wire.jsonl` 绝对路径及历史压缩窗口行号范围供按需查阅）→ ③ `afterSummary`（保留切点后消息与新到达尾部）。压缩后 `ReminderFold` 重置，下一步自动重注环境/`AGENTS.md`/Skills/日期等基线。
- **Undo / Resume / Fork / 提醒**：
  - **未发现** D-Mail；Conversation Undo 通过树形 append-only 日志切新分支实现（绝不截断 `wire.jsonl`，触及 compaction 边界则拒绝）。
  - Resume 沿活动分支重放 `wire.jsonl` 无损还原冻结 `systemPrompt` 与基线 `tools`；Agent 级 Fork（用于 `/btw`）原样继承源 `systemPrompt`、`baselineTools` 与闭合历史。
  - `AgentReminderService` 统一管理 20+ 种 `<system-reminder>`（优先级 `date_change -2` → `workdir_moved -1` → 其余 `0`；Plan/Tower 模式带 2 步稀疏 / 5 步全量去重刷新）。

## 提示词缓存相关处理
- **显式 `cache_control` 断点（Anthropic 协议：有；OpenAI / Responses / Gemini：无）**：
  - [anthropic/lower.ts](~/harness-study/repos/kimi-code/packages/core/src/llm/builtin/protocol/anthropic/lower.ts#L213-L240) 固定打 **3 个 `{ type: 'ephemeral' }` 断点**：`system` 块、`tools` 末尾、`messages` 最后一条消息的最后一个可缓存块（**显式排除 `thinking`/`redacted_thinking`**）。未见 `ttl: "1h"` 设置。
- **会话级 `prompt_cache_key`（有）**：
  - 统一绑 `sessionId`：OpenAI / Kimi-OpenAI / Responses 发 `prompt_cache_key`，Anthropic / Kimi-Anthropic 映射为 `metadata.user_id`；Google GenAI 清空；HTTP 头未见独立缓存键头（发 `X-Msh-Client-Metadata`）。
- **前缀不可变工程（有，体系极完整）**：
  - 纯静态冻结 `systemPrompt` + 仅精确到日的 `date_change`；顶层 `tools` 永久冻结（源码注释明示防破前缀）+ 中途 `system.tools`/`unload_tools`；Append-only `ReminderFold` 增量 diff；粘性 `LlmRecoveryMemory` 防降级抖动。
  - 压缩摘要复用主会话前缀/工具/缓存键（带 `promptCacheProbe = 'compaction'`）。
  - **`/btw` 侧边问答刻意保留全量工具定义**：提醒文案直言 *"they exist only for technical reasons — prompt cache"*（[btw.ts](~/harness-study/repos/kimi-code/packages/agent-core-v2/src/features/btw/btw.ts#L16-L20)）。
- **缓存破损自动归因与 TUI 过期拦截（有，8 家里最完善的可观测闭环之一）**：
  - `trackCacheBreak()`（[requestObservation.ts](~/harness-study/repos/kimi-code/packages/agent-core-v2/src/agent/loop/requestObservation.ts#L536-L581)）对每步 `tools`、`systemPrompt`、`history` 算 SHA-256，同 revision 内缓存读取骤降 >5% 且 >2000 tokens 时自动上报 `cache_break_detected` 并精确归因 `tools_match` / `system_prompt_match` / `history_prefix_match`；`resume`/`fork`/`compaction` 首轮触发 `prompt_cache_probe`。
  - TUI `CacheHintController` 拉取云端 `estimated_cache_duration`，在恢复或空闲超时且上下文达阈值时弹窗建议用户选择先 `compact` / `new` / `continue`。
- **已知破缓存点**：压缩替换历史、Undo 切分支、压缩溢出裁头、`managedPolicy.reload()` 改写 `systemPrompt` 尾部、换模型/换 thinking 档位、切到无多模态或不支持动态工具的模型。

## 没查清的点
- Moonshot / Kimi 服务端对 `prompt_cache_key`、`system.tools`/`unload_tools`、`thinking.keep`、`metadata.user_id` 的真实缓存桶路由与 TTL 属闭源服务端。
- 云端动态下发的 `model_system_prompt`、`business_system_prompt`、`estimated_cache_duration` 线上生产值不在仓库内。
- 外部 ACP 桥接路径（`acpTurnRunnerService.ts`）未展开追踪。

---

# ZCode 上下文与提示词缓存

## 依据
- **版本 / 提交**：`zai-org/ZCode` commit `82a618d43999f50b22115cfba5d602ec2c6b9e8b`（根仓 `4.2.0`，内置自研 CLI/Runtime `0.18.4`）。注：v4.2.0 **已下线 legacy ACP 外部 CLI 包装**，CLI / Desktop / Web 均统一运行自研 TypeScript Runtime（`@zcode/core` + 基于 Vercel AI SDK v6 的 `@zcode/adapters` + SQLite 存储）。
- **主要源码路径与关键符号**：
  - System Prompt 与动态段：[builder.ts](~/harness-study/repos/ZCode/apps/zcode-cli/packages/core/src/context/builder.ts#L75-L277)（`ContextBuilder`, `assembleSystemMessages`）、[dynamic-sections.ts](~/harness-study/repos/ZCode/apps/zcode-cli/packages/core/src/context/dynamic-sections.ts#L24-L113)
  - 快照冻结与增量刷新：[prompt-snapshot.ts](~/harness-study/repos/ZCode/apps/zcode-cli/packages/core/src/runtime/helpers/prompt-snapshot.ts#L1-L95)（`loadPromptSnapshot`, `recordPromptSnapshot`, `clearPromptSnapshot`）、[context-refresh.ts](~/harness-study/repos/ZCode/apps/zcode-cli/packages/core/src/runtime/methods/context-refresh.ts#L75-L571)
  - Provider 投影、MCS 与工具排序：[provider-request-messages.ts](~/harness-study/repos/ZCode/apps/zcode-cli/packages/core/src/runtime/helpers/provider-request-messages.ts#L65-L621)（`buildProviderRequestMessages`, `finalizeLatestNonSystemMessageCacheControl`）、[provider-mid-conversation-system.ts](~/harness-study/repos/ZCode/apps/zcode-cli/packages/core/src/runtime/helpers/provider-mid-conversation-system.ts#L36-L226)、[provider-visible-order.ts](~/harness-study/repos/ZCode/apps/zcode-cli/packages/core/src/tool/provider-visible-order.ts#L3-L67)、[exposure.ts](~/harness-study/repos/ZCode/apps/zcode-cli/packages/core/src/tool/search/exposure.ts#L128-L262)（`buildToolExposure`）
  - 压缩与 Microcompact：[compact-active.ts](~/harness-study/repos/ZCode/apps/zcode-cli/packages/core/src/runtime/methods/compact-active.ts#L285-L680)、[policy.ts](~/harness-study/repos/ZCode/apps/zcode-cli/packages/core/src/compact/policy.ts#L6-L163)、[microcompact.ts](~/harness-study/repos/ZCode/apps/zcode-cli/packages/core/src/runtime/methods/microcompact.ts#L22-L104)
  - Adapter 转换与归因：[transform.ts](~/harness-study/repos/ZCode/apps/zcode-cli/packages/adapters/src/model/transform.ts#L130-L639)（`providerOptionsForCacheControl`）、[reasoning-history-normalization.ts](~/harness-study/repos/ZCode/apps/zcode-cli/packages/adapters/src/model/reasoning-history-normalization.ts#L33-L243)、[runner-attribution.ts](~/harness-study/repos/ZCode/apps/zcode-cli/packages/adapters/src/model/runner-attribution.ts#L42-L73)

## 上下文构成与顺序

1. **`systemMessages`（刻意极简，将全部易变事实移出）**：
   - **Message 1（无 `cacheControl`）**：`cli_prefix`（`"You are ZCode, an interactive agent"`）。
   - **Message 2（带 `cacheControl: ephemeral`）**：`identity`（角色 + `SECURITY_NOTICE` + `# Harness`，其文案随是否启用 MCS 切换）。
   - **Message 3（带 `cacheControl: ephemeral`）**：合并后的动态策略段（`dynamic_behavior` → `session_guidance` → `memory` 写入规范 → `context_management` → `finishing_work` → `memory_notes` → 可选关闭中的 `total_tokens` → `customSections`）。
   - Subagent 合并为 2 条带 `cacheControl` 的 `system` 消息（注释：避免耗尽 4 断点配额）。
   - **外置为持久化运行公告/附件的块**：`context_prefix`（`~/.zcode/AGENTS.md` + 向上至 `.git` 根的首个 `AGENTS.md`[各限 100 KiB] + `{memoryRoot}/MEMORY.md` 索引[限 200 行/25K 字符]；默认未查 `CLAUDE.md`/`ZCODE.md`）、`environment`（含 Desktop Gen UI 上下文）、`model`、`output_style_instructions`、`language`、`session_context`（Git 分支/status 限 2000 字符/近 5 次 commit）、`date`（`YYYY-MM-DD`）、`tool_search_announcement`、`agent_listing_delta`、`skills_listing`（默认 20K 字符预算）。
2. **`tools` Schema 与三段确定性排序**：
   - `orderProviderVisibleToolContracts` 分三段：① 34 个内置工具固定 `en-US` 字典序（注释防进程 locale 如 `da-DK` 漂移）→ ② 其余本地工具按注册序 → ③ `mcp__*` 按 `en-US` 字典序脱离异步连接时序。
   - 支持 `ToolSearch`（`off`/`local`/`native`）：智谱 Coding Plan 默认 `native`（Anthropic `deferLoading: true` + `anthropic-beta: tool-search-tool`），且**已首次交付的常驻 MCP 工具与被引用 deferred 工具定义持久化冻结**。
3. **4 阶段只读消息投影管线**：
   - ① Core 投影：Anthropic 先删空/纯思考 assistant → attachment 冒泡重排 → **MCS 投影**（`zcode-builtin.json` 全局默认关，对部分 Claude 与 DeepSeek / BigModel / `api.z.ai` / `zcode.z.ai` Anthropic 端点开启，把 30+ 种可信提醒源合成锚点合法的 `role: "system"` 消息，不可信源如 `gen_ui_state`/`context_prefix`/`session_context` 保持 `user`）→ 保持 `tool_result` 连续性 → 仅 Anthropic 折叠尾随文本提醒进 `tool_result` 并补 `\n`（OpenAI 兼容刻意跳过补换行防破前缀）→ 标最后非 system 消息断点。
   - ② 媒体投影：降级不支持格式 + **40 MiB** 聚合媒体预算（保护最新真实用户输入，旧媒体按新到旧贪心裁剪为文本占位）。
   - ③ Adapter 推理归一化：跨不兼容 provider 剥离签名/加密 thinking（同智谱/BigModel 账号组视为兼容）；记录 `signedReasoningReset` 持久化清洗锚点。
   - ④ AI SDK v6（4 类 5 种 `api.type`）+ fetch 层 `@zcode/model-option-map` 注入 `max_tokens`/`thinking`/`reasoning`；OpenAI Responses 与 Google Interactions 固定 `store: false`。

## 初始化写入
- `ensureContextInitialized` 在首轮懒初始化：并行采集 Env、首次 Git snapshot（`sessionStartGitPrefetch`）、`AGENTS.md`、Skills、`MEMORY.md` 索引，初始化 `systemMessages` 前缀并运行 `SessionStart("startup")` Hook（落库后、首条 user 前提交）。
- **冻结 vs 增量**：
  - **主会话 `system` 字节落库冻结**：首请求准备后 `recordPromptSnapshot` 将 `system` 字节及 `(providerId, modelId)` 存入 SQLite `session_entry`，之后同模型每轮、冷恢复乃至软件升级均直接复用快照字节，仅切模型或 Compaction 后 `clearPromptSnapshot` 重建。
  - **窗口一次冻结**：Git snapshot 每上下文窗口只注入一次（冷恢复不重读）；Native ToolSearch 已交付 MCP 工具定义冻结。
  - **永不原地修改的尾追加 Delta**：环境、模型、风格、语言、`AGENTS.md`/`MEMORY.md`（SHA-256 比对）、日期、Skills（16 位指纹比对）、Agent/ToolSearch 公告均持久化且只尾追变化量。

## 后续操作如何改上下文
- **用户消息 / 附件 / Steer / 模式**：支持 `<conversation_quote>`、文本附件预览、二进制/长剪贴板落盘 artifact 引用；手动停止将取消工具替换固定提示并追加 `[Request interrupted by user...]`；Steer 分 `guide`（本轮消费）与 `queue`（轮间排队）；Plan 模式不改 system prompt，改为每 5 轮注一次 `runtime_mode` 提醒（每 5 次发完整版、其余 4 次精简版），退出发 `plan_mode_exit`。
- **工具结果截断、落盘与默认关闭的 Microcompact**：
  - 通用默认上限 `100 KB`，`artifact` 策略落盘返回 `<persisted-output>`（前 2000 字符预览）；Bash 默认内联 `30 KB`，成功大输出落盘，**失败/超时命令不落盘而用头尾各 5000 字符中间截断**保错误栈；Read 未变文件返回短桩。
  - **Local Microcompact 默认关闭**（需 `config.microcompact.enabled === true`）：开启时于 Auto Compact 前对 9 个常用工具保留最近 5 批，其余旧文本原地清为 `[Old tool result content cleared]`。
- **Compaction（Auto / Reactive / Manual）**：
  - Auto 阈值：`contextWindow - min(maxOutput, max(21K, 8% window)) - 13,000`（连续失败 3 次熔断 + rapid-refill 熔断）。
  - Auto/Reactive 默认保留最近 1 组 assistant 轮次（清旧 usage 防误锚），Manual 默认 0 组；摘要要求 `<analysis>` + 9 段 `<summary>`，**复原主循环完全一致的工具列表并传 `applyCacheControl: true, skipCacheWrite: true`**。
  - 压缩后精确重建：`新 system` → 可选首部重读 `AGENTS.md`/Git/date → `summaryEntry` → `preservedEntries` → 9 项后置恢复（含重读最近读/写过的最多 5 个文件，单文件 ≤5K/总 ≤50K tokens，+ 后台任务/Plan/ToolSearch/Skills/环境/SessionStart("compact")）。
- **Resume / Fork / Rewind / 提醒**：
  - SQLite 持久化全量消息、parts、隐藏提醒、块顺序、`toolSearchDelivery`、`signedReasoningReset` 与 `PromptSnapshot`；冷恢复按 `revert` 切点与最新 compaction 水合，确保字节一致。
  - Fork 事务复制消息并**继承父 `PromptSnapshot`**；Rewind 为非破坏性分支切点记录，重建派生状态并调用 `setCacheMiss()`。
  - 共登记 32 种持久化 + 10 种单请求提醒源（含 Hooks、`todo_reminder` 每 10 轮、`silent_turn_reminder` 满 60 秒、默认关闭的 `semantic-recall` 记忆召回与后台 `dream` 整合）。

## 提示词缓存相关处理
- **显式 `cache_control` 断点（Anthropic 协议：有；OpenAI / Gemini：无）**：
  - 主会话常规请求固定 **3 个 `{ type: "ephemeral" }` 断点**：稳定 `system`（Message 2）、动态 `system`（Message 3）、最后一条非 system 消息（对 `role: "tool"` 特意挂在具体 `tool-result` part 上而非外层 message，防 AI SDK 合并 tool message 丢断点）。
  - 契约类型虽声明 `ttl?: "5m" | "1h"`，但**运行时代码从未传 `ttl`**，全为默认 5m，未见 extended TTL beta 头。
  - **Compact 请求 `skipCacheWrite: true`（有）**：第 3 断点前移至 compact prompt 之前的最后一条真实消息，吃主缓存且不付一次性压缩 prompt 写费。
  - **跨协议缺口（已查实）**：`providerOptionsForCacheControl`（[transform.ts](~/harness-study/repos/ZCode/apps/zcode-cli/packages/adapters/src/model/transform.ts#L626-L639)）仅映射到 `providerOptions.anthropic.cacheControl`；OpenAI Responses / Chat Completions / Gemini **均未发现 `prompt_cache_key`、`cacheRetention` 或 `cachedContent`**。
- **会话亲和标识（有）**：全协议发 `x-session-id` / `x-zcode-trace-id` / `x-zcode-session-type`（OpenCode Go 加 `x-opencode-session`）；Anthropic 请求体注入 `metadata.user_id`（JSON 含 `device_id` + `session_id`）。
- **前缀稳定性保障（有，极系统化）**：`PromptSnapshot` 跨重启/升级冻结 `system` 字节；全部动态项外置且尾追 delta；全部非可见运行态持久化保证冷恢复与在线字节一致；`en-US` 工具排序 + Native ToolSearch 冻结已交付 MCP 定义；Microcompact 默认关；OpenAI 兼容跳过合并补换行；`signedReasoningReset` 持久化清洗锚点 + 日志捕获 `anthropic-thinking-prefix-mismatch`。
- **缓存命中率观测（有）**：正确适配 AI SDK v6 已含缓存的 `inputTokens` 口径（防重复计入分母），计算单步与会话累计命中率并通过 Protocol V4 与 `debug/server/analyzer.ts` 输出 `prompt_cache_report`。

## 没查清的点
- 官方闭源网关（`open.bigmodel.cn` / `api.z.ai` / `zcode.z.ai`）如何消费 `x-session-id`、`metadata.user_id`、`cache_control` 及 `anthropic-thinking-prefix-mismatch` 的服务端检测逻辑不可见。
- `node_modules` 内 `@ai-sdk/*` 对连续 user/tool message 合并的底层细节（除仓库 `patches/` 的 video 补丁外）未展开。
- 默认关闭分支（`LocalMicrocompact`、`Semantic Recall`、`totalTokensReminder`）是否存在闭源远程灰度配置无法确定。

---

# MiniMax Code 上下文与提示词缓存

## 依据
- **版本 / 提交**：`MiniMax-AI/minimax-code` commit `83d6ef829e74471eef2ab0adfac9fad361c71967`（`2026-12-18 17:00:05 +0800`），包版本 `0.8.5`（注：`docs/open-source-status.md` 文案滞后写 `0.7.2`）。
- **与 `third_party/pi-mono` 的精确边界**：
  - 内嵌 vendored `pi-mono` `v0.79.1`（含大量本地补丁，见 [MINIMAX_CHANGES.md](~/harness-study/repos/minimax-code/third_party/pi-mono/MINIMAX_CHANGES.md#L1-L415)），**仅复用** `@earendil-works/pi-ai`（协议适配与流）、`@earendil-works/pi-agent-core`（单 turn 循环与并发工具调用）及 `read/edit/write/bash` 等原子工具。
  - **完全弃用并自研重写**：`SessionManager`（改 SQLite + 分代 Canonical JSONL）、`buildSystemPrompt`（改 `composeSystemPromptSections`）、Pi Compaction（改自研 v3 全量压缩 + Bunny 分段压缩）、工具目录/MCP 渐进披露/PTC/Skills 窗口/Hooks/Memory。内置 `mavis`（TUI 默认）、`bunny`（协调器）、`explore`、`worker`、`verifier` 5 个 Agent。
- **主要源码路径与关键符号**：
  - System Prompt 与工具目录：[compose-system-prompt.ts](~/harness-study/repos/minimax-code/packages/harness/src/agent-host/preparation/system-prompt/compose-system-prompt.ts#L40-L125)、[local-turn-tool-catalog.ts](~/harness-study/repos/minimax-code/packages/harness/src/agent-host/assembly/local-turn-tool-catalog.ts#L337-L600)、[ptc-turn-catalog.ts](~/harness-study/repos/minimax-code/packages/harness/src/agent-host/assembly/local-turn-tool-ptc/ptc-turn-catalog.ts#L31-L266)
  - 窗口冻结与前缀保护：[prefix-freeze.ts](~/harness-study/repos/minimax-code/packages/harness/src/agent-host/execution/turn-state-layer/prefix-freeze.ts#L1-L248)（`FrozenTurnPrefixes`, `resolvePromptCacheTtlMs`）、[mcp-disclosure/window.ts](~/harness-study/repos/minimax-code/packages/agent-tools/src/mcp-disclosure/window.ts#L17-L458)、[skill-catalog-window/plan.ts](~/harness-study/repos/minimax-code/packages/agent-tools/src/skill-catalog-window/plan.ts#L130-L246)、[window-frozen-reminder.ts](~/harness-study/repos/minimax-code/packages/harness/src/agent-host/runner/reminder/window-frozen-reminder.ts#L28-L120)、[thinking-prefix-binding.ts](~/harness-study/repos/minimax-code/packages/agent-core/src/pi-turn-runner/thinking-prefix-binding.ts#L28-L35)
  - 执行管线与出站归一：[executor.ts](~/harness-study/repos/minimax-code/packages/harness/src/agent-host/execution/executor.ts#L698-L881)、[outbound-message-normalizer.ts](~/harness-study/repos/minimax-code/packages/agent-core/src/pi-turn-runner/outbound-message-normalizer.ts#L50-L447)、[local-turn-payload-transform.ts](~/harness-study/repos/minimax-code/packages/harness/src/agent-host/assembly/payload/local-turn-payload-transform.ts#L53-L470)
  - 压缩与缓存观测：[automatic-context-compactor.ts](~/harness-study/repos/minimax-code/packages/harness/src/compaction/automatic-context-compactor.ts#L178-L209)、[checkpoint-shared-prefix.ts](~/harness-study/repos/minimax-code/packages/harness/src/compaction/execution/checkpoint-shared-prefix.ts#L28-L70)、[compaction-model-selection.ts](~/harness-study/repos/minimax-code/packages/harness/src/agent-host/compaction/model/compaction-model-selection.ts#L60-L133)、[local-model-resolver.ts](~/harness-study/repos/minimax-code/packages/local-runtime-v2/src/service/model-system/resolution/local-model-resolver.ts#L766-L770)、[prefix-comparator.ts](~/harness-study/repos/minimax-code/packages/local-runtime-v2/src/service/llm-context-inspector/prefix-comparator.ts#L62-L320)

## 上下文构成与顺序

MiniMax 官方第一方路由默认走 `anthropic-messages` 协议（亦支持 OpenAI Chat / Responses / Codex / Bedrock / Gemini）。

1. **System Prompt 严格顺序**（`joinPrompt(extensionSystemPromptPrefix, composedBaseSystemPrompt)`）：
   - **前置扩展段**：如 Default 模式下的 `<plan-mode-guidance>`、`wrapUpExtension` 的 `<next-step-box>`。
   - **主体 7 大块（`composeSystemPromptSections`）**：
     1. Identity + Runtime Rules + Instructions：`persona` → `corePrompt`（如 `_v2/tui/SYSTEM.md.hbs` 并在对应标题下精准插桩运行时规则）→ `basePrompt` → `appendSystemPrompt` → `instructionsPreamble` → `globalInstructions`（`~/.minimax/AGENTS.md`，超 32 KiB 忽略）→ `projectInstructions`（从 `projectRoot`/worktree 根到 `workspaceDir` 逐级取 `CLAUDE.md` 优先于 `AGENTS.md`，单文件截断上限 32 KiB；Coordinator `bunny` 不读项目指令）。
     2. `# Environment`：CWD、额外项目目录、是否 git 仓、Platform、Shell、OS、Model、locale、region、dataDir 与规则——**故意不含当前日期/时间**。
     3. `# Session Context`（仅非交互表面如 `task-child`）。
     4. Memory Blocks（仅 Legacy 召回或 `USER.md` 进 System Prompt：`USER.md`、`MEMORY.md` 索引/尾片、topics、`daily_digest` 近 8 天；Memory V2 摘要改走窗口冻结 hidden message）。
     5. Skills Catalog（`<available_skills>`，受 `SkillCatalogWindow` 冻结）。
     6. Subagent Catalog。
     7. Coordinator Memory（仅 `bunny`）。
2. **Tools Schema、MCP 渐进披露与 PTC**：
   - 输入顺：`nativeTools → mcpEntries → inlineHostGateway → threadGoalTools → desktopCapabilities`。
   - **MCP 渐进披露默认开启**：配置型/按需工具超 `64` 个或估算定义 token 超 `min(27,500, 15% window)`（PTC 仅用 `15% window`）即自动延迟加载，对外暴露 `tool_search` + `mcp_invoke`，并以 **request-only `user` 消息**插入 `<deferred-tool-catalog>`（位于最新 `compactionSummary` 之后或历史开头）。窗口内联工具按首次冻结 `inlineOrder` 排序，消失的内联工具甚至原地保留同 schema 的 `unavailableTool` 占位。
   - 开启 PTC（`run_code`）时，顶层 `tools` 收缩为 `[run_code, ...directTools]`，其余工具以 TypeScript SDK 嵌入 `run_code` 描述。
3. **4 阶段消息转换管线**：
   - ① `runBeforeLLM`（`transformContext`）：依次跑 13 层 `beforeLlmCallHook`（含压缩、ToolSearch、Skill Catalog、Memory V2/PTC 提醒、request-only 提醒等），维护 `currentMessages` 与 `canonicalMessages` 双视图。
   - ② `convertToLlm` + `outbound-message-normalizer`（纯请求投影，不动历史）：过滤 `providerVisibility === 'omit'` → 合并同批 `immediateSendBatchId` → 剥离宿主字段与孤立 `toolResult` → 兄弟 Anthropic/Bedrock 模型保留签名 thinking，跨协议非 BYOK 转 `<|prior-thinking|>` 文本，BYOK 丢弃 → 8 步多媒体防御链（文档降级、退化图过滤、Anthropic 错误 tool_result 剥图、非 `thinking_prefix_binding` 模型裁图至上限[MiniMax-M3 为 20]）。
   - ③ `pi-ai` 协议转换与 `streamFn` 重试/超时/内容审核包装。
   - ④ `onPayload` 补丁：视频协议改写、MiniMax File API 自动上传（`mm_file://`）、托管 thinking/`output_config.effort` 覆写、以及客户端请求体字节硬门禁（MiniMax-M3/M4 限 `64 MiB`）。

## 初始化写入
- **全局与项目加载**：默认 `~/.minimax`（自动迁移旧 `~/.mavis`），读 `config.yaml`、全局 `AGENTS.md`、记忆目录、Skills、已安装 Plugins、`hooks.json`；项目级读逐级 `CLAUDE.md > AGENTS.md`、项目 MCP/Hooks/Skills/PTC Scripts。
- **冻结 vs 动态**：
  - **持久化冻结至 SQLite**：Session/Task Agent Definition 快照、Session `toolCallMode`（PTC 开关创建时冻结，仅压缩后重算）、首个真实 Turn 自动 pin 模型。
  - **进程内按上下文窗口冻结**：`SkillCatalogWindow`（`<available_skills>`）、`ToolSearchWindow`（内联工具与延迟目录）、`WindowFrozenReminder`（Memory V2 摘要与 PTC 脚本目录）、以及 Bunny 主会话整块 `FrozenTurnPrefixes`（System Prompt + Tools）。
  - **每轮动态**：普通 `mavis` 会话每轮重读 `AGENTS.md`/Environment/Legacy Memory；每轮动态生成 `<system-reminder>`（含剥离秒数的分钟级时间）前置拼入当轮新 `userMessage`。

## 后续操作如何改上下文
- **用户消息 / Steer / FollowUp / 子代理**：单轮输入先放 `beforeUserMessages`（窗口冻结提醒、Bunny `StateDeltaMessage`）再放带前缀 `<system-reminder>` 的 `userMessage`；快速连续提交通过本地补丁 `Agent.steerBatch` 在单 hop 批量消费；Bunny 主会话支持抢占式中断流式回复重发（不中断已跑工具）；子代理是独立 Child Session，结果经工具返回或 `<resumed-tasks>` 汇入父上下文。
- **工具输出外置落盘与拒绝渐进裁剪**：
  - 入历史前一次性外置：`web_search` 单条超 `4 KiB` 截预览并落盘；通用非 PTC 文本结果超 `64 KiB` 落盘 artifact 仅留回收凭证；MCP `details.mcp` 超 `32 KiB` 外置；PTC 返回超 `64 KiB` 落盘。
  - **刻意不做多轮渐进式 micro-compact**：源码注释明确写明 *“history is never rewritten piecewise, which would break prefix caches and thinking signatures”*（唯一例外是跨模型切换且非 `thinking_prefix_binding` 模型超 65% 触发线时的 request-only 临时裁剪）。
- **两套自研 Compaction 体系**：
  - **标准会话 `AutomaticContextCompactor` v3**：基于进程内实测 usage 锚点，默认 `min(95% window, window - 16384, ...)` 触发；5 级降级候选（`h0` 完整历史优先吃缓存 → `hall` 清工具结果 → `hvideo` 清媒体 → `hmid` 二分从中间向两边删非用户闭包 → `hmin` 仅留最新提问）；输出固定 8 章节摘要并**全量替换活跃历史**（压缩前先归档至 `snapshots/g<n>.jsonl`），摘要中附快照路径、`toolOutputs` 路径、最近 2 条经验证用户原话及 Todo/任务附录。
  - **Bunny `SegmentCompactionCoordinator`**：`softLine` 后台异步生成新 segment 于下轮原子替换、`hardLine` 同步等待；按 `summary 30% / recentTurns 22% / userWords 20% / ledger 10% / spaces 10% / status 8%` 比例分段保留。
- **双存储持久化、Resume / Fork / Rewind**：SQLite（元信息、FTS5、定义快照）+ Canonical JSONL（`messages.jsonl` + 压缩代 `snapshots/g<n>.jsonl` + 递归排序键 SHA-256 并发 CAS）；崩溃恢复支持补跑或结算未知结果工具；Fork/Rewind 支持跨代从 `snapshots/` 捞回旧前缀。

## 提示词缓存相关处理
- **底层 `pi-ai` 显式断点与 Retention（有）**：
  - `anthropic-messages`（含 MiniMax 第一方路由）打 **3 个 `cache_control: { type: "ephemeral", ttl? }` 断点**（`system`、`tools[last]`、最后一条 `user` 消息末块）；`openai-completions`（Anthropic 兼容代理时 3 断点，OpenAI 原生发 `prompt_cache_key` + `24h`）；`openai-responses`/`codex` 发 `prompt_cache_key`（绑 `sessionId`）；Bedrock 打 `cachePoint`。
  - **MiniMax 第一方路由特化（有）**：`local-model-resolver.ts` 对第一方 MiniMax Messages 路由强制设 **`supportsLongCacheRetention: false`**，禁发 `ttl: "1h"`，仅发标准 `{ type: "ephemeral" }`。
- **8 重自研前缀稳定性与缓存感知架构（有，极其彻底）**：
  1. System Prompt 去时间 + 提醒时间剥秒留分钟；`wrapUpExtension` 按 Session 级而非 Turn 级注册；PTC `toolCallMode` 跨轮冻结。
  2. `ToolSearchWindow` 冻结内联序与消失工具 stub + `generationLatch` 防预算临界点抖动。
  3. `SkillCatalogWindow` 冻结 `<available_skills>`，变动改尾部通告。
  4. `WindowFrozenReminder` 冻结 Memory V2 摘要与 PTC 脚本目录；request-only 提醒锚定开轮 user message 不被 steering 拉动。
  5. Bunny `FrozenTurnPrefixes` 整块冻结 System Prompt + Tools，动态态走 `StateDeltaMessage`；托管路由未知 TTL 不凭时间过期盲刷。
  6. **Compaction Shared-Prefix 复用 + 缓存冷热感知换模型**：默认 `requestShape: 'shared_prefix'` 复现主请求的 `systemPrompt`、`tools`、messages 乃至 request-only Tool Search 目录以吃热缓存；配置独立便宜压缩模型且 `modelMode === 'cache_expired'` 时，**缓存尚热坚决留在主模型吃缓存，缓存已冷才切便宜压缩模型**！
  7. **Advisor 显式前移断点**（在 `</transcript>` 前一块复制 `cache_control`）+ **`thinking_prefix_binding` 保护**（Claude 与声明该能力的模型豁免 request-only 裁图/跨模裁剪/字节提前压缩，防破缓存与思考签名）。
  8. **一等公民缓存观测**：`assembly-fingerprint.ts` 监控装配 SHA-256；`llm-context-inspector/prefix-comparator.ts` 按 `tools → system → messages` 精确判定 `IDENTICAL / APPEND_ONLY / DIVERGED (RFC 6901 pointer)`；Segment 压缩命中低时自动定位首次分歧点。
- **已知破缓存点**：进程重启重置内存窗口状态；普通 `mavis` 会话中途编辑 `AGENTS.md`/Legacy Memory/跨午夜 `daily_digest` 或切换 Plan Mode（增删 `<plan-mode-guidance>` 与工具）会改前缀。

## 没查清的点
- 开源边界外内容（据 `LICENSE-STATUS.md` / `docs/open-source-status.md`）：Electron Desktop 源码、Cloud Executor、内部 Apollo 动态配置服务、以及 MiniMax 服务端网关真实缓存实现与实际 TTL（`prefix-freeze.ts` 注释明示托管路由尚无实测 TTL 值）。
- Memory V2 异步抽取合并算法、`mcode-tools` 嵌入式产物内部以及两份技术报告 PDF 未展开。

---

# Step Code 上下文与提示词缓存

## 依据
- **版本 / 提交**：`stepfun-ai/Step-Code` commit `ed1d6c0a8b6323ec6b0053acafe8b02e1b7e7239`（`2026-12-22 19:45:41 +0800`），根 `package.json` `0.1.0`（发行版由编译期 `STEPCODE_BUILD_VERSION` 注入为 `0.3.0`），内部包 `@step-harness/*` 版本 `0.84.4`。
- **上游血缘与自研改造**（依据 [THIRD_PARTY_PROVENANCE.md](~/harness-study/repos/Step-Code/docs/THIRD_PARTY_PROVENANCE.md)、[THIRD_PARTY_NOTICES.md](~/harness-study/repos/Step-Code/THIRD_PARTY_NOTICES.md)）：
  - **核心底座派生自 Pi**（`Agent`/`agentLoop`/`AgentSession`/`SessionManager`/`DefaultResourceLoader`/4 套 provider 适配器）；
  - **Tool Search 与 Creator Skills 移植自 ZCode**（`82a618d4`）；`pi-clm` 帧格式源自 MIT 开源项目；
  - **StepFun 深度自研**：Step 工具 profile（11 工具替换 Pi 默认 4 工具）、`step`/`step-api` 一方 provider、大规模 Prompt Cache 前缀稳定性改造、全量 9 段 Compaction + Warm Prefix Replay（`skipFinalCacheWrite`）、`step-plan` / `step-schedule` (goal) / `step-cron` / `step-tasks` / `prompt-undo` / `clm-v1` / `step.image-offload`。
- **主要源码路径与关键符号**：
  - System Prompt 与日期冻结：[core/system-prompt.ts](~/harness-study/repos/Step-Code/packages/coding-agent/src/core/system-prompt.ts#L83-L261)（`buildSystemPrompt`）、[step/system-prompt.ts](~/harness-study/repos/Step-Code/packages/coding-agent/src/step/system-prompt.ts#L112-L343)（`buildStepSystemPromptAppendix`）、[session-manager.ts](~/harness-study/repos/Step-Code/packages/coding-agent/src/core/session-manager.ts#L41-L71)（`SessionHeader.dateContext`, `resolveSystemPromptDate`）
  - 会话内核与投影：[agent-session.ts](~/harness-study/repos/Step-Code/packages/coding-agent/src/core/agent-session.ts#L1217-L2209)（`_withImageOffload`, `_installContextProjection`, `_liveContextStream`, `_warmSummaryRequest`, `_rebuildSystemPrompt`）
  - Compaction 与 Warm Replay：[compaction.ts](~/harness-study/repos/Step-Code/packages/coding-agent/src/core/compaction/compaction.ts#L502-L1377)（`summarizeWarmPrefix`, `truncateReplayForRetry`, `generateSummaryWithUsage`, `compact`）、[compaction-integrity.md](~/harness-study/repos/Step-Code/docs/compaction-integrity.md)
  - 前缀保稳功能模块：[step-runtime-context.ts](~/harness-study/repos/Step-Code/packages/coding-agent/src/features/step-runtime-context.ts#L1-L287)、[step-plan.ts](~/harness-study/repos/Step-Code/packages/coding-agent/src/features/step-plan.ts#L920-L1150)、[step-tasks-context.ts](~/harness-study/repos/Step-Code/packages/coding-agent/src/features/step-tasks-context.ts#L97-L128)、[image-offload.ts](~/harness-study/repos/Step-Code/packages/coding-agent/src/core/image-offload.ts#L22-L179)、[exposure.ts](~/harness-study/repos/Step-Code/packages/coding-agent/src/core/tool-search/exposure.ts#L162-L282)
  - Provider 缓存与一方头：[simple-options.ts](~/harness-study/repos/Step-Code/packages/providers/src/api/simple-options.ts#L28-L62)（`resolveCacheRetention`, `promptCacheTtlMs`）、[anthropic-messages.ts](~/harness-study/repos/Step-Code/packages/providers/src/api/anthropic-messages.ts#L1030-L1407)、[openai-completions.ts](~/harness-study/repos/Step-Code/packages/providers/src/api/openai-completions.ts#L810-L1199)、[openai-responses.ts](~/harness-study/repos/Step-Code/packages/providers/src/api/openai-responses.ts#L261-L348)、[step-provider/index.ts](~/harness-study/repos/Step-Code/packages/providers/src/step-provider/index.ts#L283-L299)、[trace-headers.ts](~/harness-study/repos/Step-Code/packages/coding-agent/src/step/trace-headers.ts#L59-L116)

## 上下文构成与顺序

1. **System Prompt 严格拼接顺序（`buildSystemPrompt`）**：
   1. 产品身份（`You are StepCode...`）
   2. `Available tools:`（单行摘要；开启 ToolSearch 时跳过 `isDeferredTool`）
   3. `Guidelines:`（按激活工具顺序去重合并 + 两条固定规则；省略 Pi Docs 段）
   4. `APPEND_SYSTEM.md` / `--append-system-prompt`
   5. `<project_context>`（全局 `~/.stepcode/agent` + 从根到 `cwd` 逐级按 `AGENTS.override.md > AGENTS.md > AGENTS.MD > CLAUDE.md > CLAUDE.MD` 择一，含 linked worktree 去重）
   6. `<available_skills>`（仅名称/描述/路径，需 `read`/`read_file` 激活）
   7. `buildStepSystemPromptAppendix`：操作契约 → **`<env>`（含 CWD、Platform、Operating mode；新会话刻意不含日期且不含 git branch/未提交数）** → Priorities/Communication/Security/Workflow 等 → 条件章节（Plan mode 仅 2 句用户控制声明不含方法论、Task、Cron、Goal、Workflow、视觉验证）→ Code/Git/Tool usage & selection
   8. 尾部固定行 `Current working directory: <cwd>`（若启用 `clm-v1`，请求期末尾拼 `live.guidance()`）。
2. **Tools Schema 组装与顺序**：
   - 默认停用 Pi 原生 4 工具（`noTools = "builtin"`），顺序为：扩展注册工具（按固定工厂数组顺序：`Step`/MCP → `clarify_user` → `exit_plan_mode` → `task_*` → `models` → `subagent` → `workflow` → `cron_*`[defer] → `goal_*`）→ 11 个 Step Profile 工具（`list_directory` ~ `bash_kill`）→ 可选 `ToolSearch`/`DeferredToolCall`；迟到 MCP 工具首次注册追加到尾部保前缀稳定。
   - `toolSearchMode` 默认 `"off"`，支持 `"local"` 与 `"native"`（Anthropic `defer_loading: true` 置于 immediate tools 缓存断点之后，常驻 MCP 定义首次交付后冻结）。
3. **5 级请求转换管线**：
   - `beforeModelRequest`（自动维护/压缩 + ToolSearch 公告）→ `transformContext`（可选 `clm-v1` → 8 个按固定顺序执行的扩展 `context` hooks）→ `convertToLlm`（含 `blockImages` + **无条件 `capOversizedAssistantText`** 截非最新超长助手回复为头 20K + 尾 5K + 可选默认关闭的 `lightweight-v1`）→ `_liveContextStream`（替换 toolSearch 工具表 + `_withImageOffload` + 记录 `_lastRequest` 供 Warm Compaction）→ Provider 适配器（**Step 一方模型默认走 `openai-completions` 且 `supportsDeveloperRole: false` 恒用 `role: "system"`**；支持 `anthropic-messages`、`openai-responses`、`google-generative-ai`；每次请求实时按剩余上下文窗口钳制 `max_tokens`）。

## 初始化写入
- `SessionManager.newSession` 创建内存 `SessionHeader`（`version: 3`，**新会话写 `dateContext: "runtime"` 不写 `systemPromptDate`**，fork 继承父 `dateContext`/`systemPromptDate`），追加 `model_change` 和 `thinking_level_change`，延迟至出现真实对话才落盘 `~/.stepcode/agent/sessions/`。
- 全局配置根 `~/.stepcode/`（`config.toml`、`auth.json`、`models.json`、`plugins/`），Agent 目录 `~/.stepcode/agent/`；项目 `.stepcode/` 下的 `SYSTEM.md`/`APPEND_SYSTEM.md`/扩展/MCP 受 `isProjectTrusted()` 门控；启动后拉取 Step 在线模型目录、预装 `steppage`/`extension-creators` 插件。
- **冻结 vs 重算**：基础 `_baseSystemPrompt` 会话期内冻结（仅工具变更/扩展加资源/`/reload` 重算）；新会话 system 不含日期，旧会话永久冻结 `systemPromptDate`；运行时日期与 Git branch 仅在变化时追加 `step-runtime-context`。

## 后续操作如何改上下文
- **用户消息 / Skills / Goal / Plan / Prompt-Undo**：
  - 展开前导连续最多 5 个 `/skill:<name>` 正文直接拼入并持久化在用户消息中（记录 `skills` span，**resume 永不重展开以保字节一致**）；图片迁入内容寻址附件库 `attachments/v1/`。
  - **Goal**：状态存于非上下文 `CustomEntry`，空闲结算后发隐藏 `step-goal` 消息续跑，仅首轮展开 `/skill:`。
  - **Plan**：**绝不隐藏工具、绝不改 system prompt**，靠 `tool_call` hook 拦截计划文件外写操作，模式切换用 append-only `step-plan-mode`（`<collaboration_mode>`），审批走 `stopTurn` 屏障与 SHA-256 文件校验。
  - **Prompt-Undo / Rewrite**：利用树状 JSONL `navigateTree(entryId, { position: "before" })` 非破坏性切叶并写崩溃恢复 journal 还原文件。
- **四层工具输出与历史防膨胀**：
  1. Step 工具级默认 `24,000` 字符（保 70% 头 + 30% 尾，`run_command` 先落盘并保留路径和退出码）；
  2. 全局 `50 KB` / `2000 行` 硬截断落盘 `<sessionDir>/tool-output/`（留 7 天）；
  3. 无条件请求期 `capOversizedAssistantText` + **批量持久化图片卸载 `step.image-offload`**（超 50 张或 20 MB 时一次性把最旧图降到 50% 预算并落库，后续稳定）；
  4. 可选默认关闭的 `lightweight-v1`（5 条请求期裁剪规则）与 `clm-v1`（可编辑上下文镜像）。
- **Compaction（全量 9 段 + Warm Prefix Replay）**：
  - 注意：`packages/coding-agent` 实际产品已用 **全量 9 段压缩（不保留原文尾部 `firstKeptEntryId = undefined`）** 取代了 Pi 原生尾部保留（Pi 原生版仅留在 `agent-core` 给外部 SDK）。
  - 自动触发（v2 策略）：请求前检查 `floor(contextWindow * 0.9)`（不超过 `window - 4096 - min(maxTokens, 8192)`，连续失败 3 次熔断）或 overflow 重试（含对网关无码 `code=30003` 的启发式识别）。
  - **快路径 Warm Prefix Replay**：非 overflow、同 session/model、`contextProjection === "off"` 且距上次请求 `<= promptCacheTtlMs * 0.9` 时，**原样复用 live `systemPrompt` + `tools` + 投影历史 + 上次 `thinkingLevel`/`thinkingBudgets`**，尾部追加压缩指令并传 **`skipFinalCacheWrite: true`**；遇 `length` 走 `thinking-off → tight-target` 降级，遇溢出按轮次丢 20% 最旧轮（固定置顶第 1 轮防丢目标）最多 3 次；失败无缝回退 Cold Standalone（独立 prompt、`cacheRetention: "none"`、省 thinking 块、保 `SKILL.md` 读取全文）。
  - 严格非空且无 `toolCall` 校验后，确定性追加 `<modified-files>` 与 `<active_skill_instructions>`（单 skill 上限 5K、总计 25K tokens）；落盘后历史变为 `[CompactionSummaryMessage]`（附原 transcript 文件路径）。
- **Resume / Fork / 树导航 / 提醒**：Resume 与 Fork 原样继承 `dateContext`/`systemPromptDate`；`navigateTree` 切分支后显式清空 `_lastRequest` 防误触发 Warm Compaction；通过 `StableContextNotices` 将 `step-tasks-state` 锚定在原消息下标防每轮搬移破缓存；自定义 subagent 列表与 `models` 目录均外置不污染 tool schema。

## 提示词缓存相关处理
- **多协议显式缓存与 `skipFinalCacheWrite`（有）**：
  - `resolveCacheRetention` 支持 `"none" | "short" | "long"`（默认 `"short"`）；`promptCacheTtlMs` 建有统一寿命估算模型（Anthropic 5m/1h，其余含 Step 30m/24h）。
  - `anthropic-messages` 打 **3 个 `cache_control` 断点**（`system[0]`、`immediateTools` 末工具、最后 `user` 末块），`skipFinalCacheWrite: true` 时把第 3 断点前移至倒数第 2 条消息。
  - `openai-completions` 对 OpenAI 原生发 `prompt_cache_key` + `24h`，对 Anthropic 兼容代理打 3 断点（亦支持 `skipFinalCacheWrite`）；`openai-responses` 发 `prompt_cache_key` / `24h`，且在 `retention === "none"` 时对 GPT-5.6+ 发 `prompt_cache_options: { mode: "explicit" }`；Google GenAI 无显式缓存参数。
- **Step 一方模型 / 网关的缓存处理（有 header + 依赖服务端 LRU，无显式 body 字段）**：
  - `step`/`step-api` 走 `openai-completions`（`supportsDeveloperRole: false`），默认 `short` 下请求体**不发 `prompt_cache_key` 和 `cache_control`**，源码明示 StepFun 网关为**服务端自动前缀 LRU 缓存**（Warm Compaction 按 `30m × 0.9 = 27m` 估计窗口）。
  - [trace-headers.ts](~/harness-study/repos/Step-Code/packages/coding-agent/src/step/trace-headers.ts#L59-L116) 对 `api.stepfun.{com,ai}` **无条件注入 `x-session-id: <sessionId>`**（及客户端版本头）。
  - *边界注意*：`step-provider` 未覆写 `supportsLongCacheRetention: false`，若用户手动设 `cacheRetention: "long"`，客户端会向 Step 端点发 `prompt_cache_key` 与 `prompt_cache_retention: "24h"`。
- **相对原生 Pi 的系统性前缀稳缓存工程（有，极突出）**：
  - 新会话移出日期/Git branch、Plan Mode 不删工具不改 system、`models` 与 custom subagents 外置出 tool schema、`StableContextNotices` 锚定任务快照、`/ultracode` 仅状态转换追加、`/skill:` 一次展开固化、Warm Compaction 锁 effort + `skipFinalCacheWrite`、冷摘要强设 `cacheRetention: "none"`、Native ToolSearch 冻结常驻 MCP schema、批量 50% `step.image-offload`、`cache-stats.ts` 与 TUI footer 实时展示读写与命中率。
- **已知破缓存场景**：开启 `lightweight-v1` 或 `clm-v1`（系统已自动禁用 Warm Compaction）、MCP 配置动态增删、单次 `step.image-offload` 卸载批次、换模型/换 thinkingLevel/分支导航。

## 没查清的点
- 按 [open-source-status.md](~/harness-study/repos/Step-Code/docs/open-source-status.md)，私有遥测后端与静态模型目录发布产物未开源（`STEP_MODELS = []`，运行期从 `{base}/v1/models` 动态拉取）。
- StepFun 服务端网关对 `x-session-id` 亲和路由、真实 LRU 驱逐/最小前缀长度、以及对手动 `long` 时发出的 `prompt_cache_key`/`24h` 字段的兼容性属服务端黑盒。
- 受浅克隆单提交限制，上游 Pi 与 StepFun 逐行代码归属无法通过 `git blame` 逐条回溯，系综合文档、provenance 与源码结构交叉判定。

---

## 横向观察（本 harness 执行者视角）

### 共性
1. **「静态前缀不可变 + 动态增量尾追加」已成为 2026 年底所有一线 Coding Harness 的第一架构公理**：
   - 8 家无一例外都在把**易变信息（时间、Git 状态、工作目录切换、Plan/权限模式、动态 MCP/Skills/Subagents 变更）驱逐出顶部 `system` prompt**，改为向消息流尾部 append-only 追加增量（`<system-reminder>`、`developer` diff 或 mid-conversation `system`）。
   - 时间精度全部去除了“秒级漂移”：Pi 根本不注时间；Codex / OpenCode / Kimi / ZCode / Step 新会话在顶部只精确到日或彻底移出；dsh 10 分钟节流；MiniMax 剥秒留分钟并放进每轮新 user 前缀。
2. **明确拒绝「常态化每步原地裁剪旧工具结果（Micro-Compact / Prune）」**：
   - 早期（2025–2026 初）流行的“每步顺手把旧 tool output 替换成占位符”几乎全军覆没：OpenCode 直接删掉了旧 `SessionCompaction.prune`；ZCode 将 `LocalMicrocompact` 默认关闭；MiniMax 源码明文写禁止 piecewise 重写历史；dsh 仅在 `context-overflow` 不得不救场时才 prune；Pi / Codex / Kimi / Step 默认路径全部保持历史 append-only，把大输出控制在**首次落历史前截断 + 落盘 artifact 路径指针**。
3. **压缩（Compaction）从“冷起独立会话”全面转向“热前缀复用（Warm / Shared-Prefix Replay）”**：
   - 8 家中已有 **6 家**（Codex Remote V2、dsh、OpenCode、Kimi、ZCode、MiniMax、Step —— 实际是除原生 Pi 外的 **7 家**！）在压缩摘要调用时直接复用主会话的 `systemPrompt`、`tools`、`messages` 乃至 `reasoningEffort`/`cacheKey`，仅在尾部追加总结指令来“白嫖”刚写热的主前缀缓存；其中 ZCode 与 Step 还进一步做了 `skipCacheWrite` / `skipFinalCacheWrite`（断点前移一位，不给一次性压缩指令付写费），MiniMax 更进一步做到“缓存热就留在主模型吃缓存，缓存冷才切便宜压缩模型”，OpenCode 与 Codex 则演化到**后台投机预压缩**。
4. **工具列表的确定性排序 + 延迟按需加载（Tool Search / Code Mode）成为标配**：
   - 几乎所有实现都明确针对 MCP 异步连接顺序与 locale 差异做确定性排序（Unicode code-unit / `en-US` / `IndexMap` / 保序尾追），并通过 `defer_loading` / `ToolSearch` / `select_tools` / `Code Mode (run_code/execute)` 防止庞大易变的 MCP schema 撑爆并污染前缀缓存。
5. **批量量子/滞回淘汰替代滑动窗口淘汰**：
   - 面对历史图片/媒体超限，OpenCode（滞回窗口 25→15 MiB）、dsh（20 张/64 MiB 量子批量）、Step（50 张/20 MB 一次降到 50% 并持久化）不约而同地采用**低频批量淘汰**，将缓存失效从“每新增 1 张图失灵 1 次”降为“每 10–25 张图失灵 1 次”。

### 差异
1. **代码血缘与演进路线分化为两大阵营 + 一条 Pi 衍生系**：
   - **完全独立自研系**：**Codex**（Rust、纯 Responses API + `WorldState` 增量状态机）、**dsh**（TS/Cordis、事件溯源 `Surface` + 原生 DeepSeek Messages API）、**OpenCode**（TS/Effect + 自研 `@opencode/ai` & Rust `ai-rs` + `InstructionState`）、**Kimi Code**（TS v2 四层 DI + 协议编译管线 + `ReminderFold`）、**ZCode**（TS + Vercel AI SDK v6 + SQLite `PromptSnapshot`）。
   - **Pi 原生及其两大差异化派生**：**Pi** 本身走极简核心 + Transcript 内嵌 `SystemMessage` + 协议前沿 beta 全支持；**Step Code** 深度继承 Pi 的 `AgentSession`/`SessionManager` 并在应用层叠加全量 9 段 Warm Compaction、ZCode 移植的 Tool Search 与大量前缀保稳改造；**MiniMax Code** 则只把 `pi-mono` 当作底层的 `pi-ai` 协议层与单 turn 执行核，彻底重写了上层会话、提示词、压缩与多窗口冻结引擎。
2. **系统提示与工具变动如何传递的 3 种机制代差**：
   - **前沿协议原生中途更新（Pi / Codex / dsh / Kimi）**：利用服务端新特性，把中途系统更新（`role: "system"` / `developer`）、中途工具增删（`INLINE_TOOLS_BETA` / `AdditionalTools` / `mid-conversation-tool-changes-2026-07-01` / `system.tools` + `unload_tools`）、甚至中途切换思考强度（Pi `MID_CONVERSATION_OUTPUT_CONFIG_BETA` / Codex `ReasoningEffortPin` + `ConfigurationUpdate`）全部变成**协议级尾部追加项**，连切工具、切 effort 都不破前缀。
   - **Epoch 冻结 + 常规消息流 Delta（OpenCode / ZCode / Step）**：冻结顶部 `system`（ZCode 甚至持久化进 SQLite 跨重启/升级冻结，OpenCode 存于 `instruction_state` 直到压缩推进 epoch），中途变化通过 `InstructionState` / 公告附件追加到对话流。
   - **进程内多粒度窗口冻结（MiniMax）**：对 `SkillCatalogWindow`、`ToolSearchWindow`（含消失工具 stub）、`WindowFrozenReminder` 乃至 Bunny 整块 `FrozenTurnPrefixes` 分别做内存窗口冻结，用局部刷新边界换取零前缀抖动。
3. **显式缓存断点 vs 隐式前缀路由的分工**：
   - **Anthropic 协议系**（Pi、OpenCode、Kimi、ZCode、MiniMax、Step）：围绕 4 个 `cache_control: { type: "ephemeral" }` 断点精打细算（主流落点集中在 `tools[last]`、`system`、`messages[last]` 共 3–4 个，OpenCode 是唯一在 `system[0]` 与 `system[1]` 拆 2 断点凑满 4 槽位的，ZCode 明确区分稳定/动态两段 `system` 并在 `tool-result` part 级挂断点防 AI SDK 合并丢失）。值得注意的是 **ZCode 的缓存断点只接通了 Anthropic，对 OpenAI / Gemini 存在显式参数缺口**。
   - **OpenAI Responses / DeepSeek / Step 一方隐式前缀系**：不打块级断点，重心转向 **`prompt_cache_key` / `session-id` / `x-codex-turn-state` 路由亲和**、**WebSocket `previous_response_id` 增量发送**（Codex、Pi-Codex、OpenCode）、以及**彻底放弃顶层 `instructions` 改放 `input[0]` `developer` 消息**（Codex、Pi、OpenCode 三家源码不约而同证实了 GPT-6.2+ 顶层 `instructions` 不缓存的问题！）。
   - **DeepSeek 原生端点的一个反直觉事实**：dsh 原生适配器走的是 DeepSeek 的 Anthropic `/v1/messages` 协议，但**不发 `cache_control` 也不发 `prompt_cache_key`**，完全依赖服务端自动前缀 KV Cache + `x-deepseek-harness-session-id` 头。
4. **缓存保活与止损哲学**：
   - **主动烧小钱保活**：**Pi**（`CacheWarmer` 用严谨的期望收益公式 $p \cdot \text{missCost} - \text{warmCost} \ge \$0.05$ 发 `maxTokens: 1` 续命）与 **OpenCode**（`WarmingPlugin` 定时发 `OK` 保活，一旦 `cache.read < cache.write` 立即停发止损）；**Codex** 在会话启动/恢复时发 `generate: false` WS prewarm 提前建热连接。
   - **被动提醒交给人决策**：**Kimi Code** 不主动后台花钱预热，而是通过 `trackCacheBreak` 自动归因 + TUI `CacheHintDialog` 在缓存已过期时弹窗问用户“先压缩还是继续”。
   - **开发期前缀 diff 审计**：**MiniMax**（`prefix-comparator.ts` 按 RFC 6901 JSON Pointer 精确报首个分歧节点）与 **Kimi**（按 `tools`/`system`/`history` 三哈希自动归因）把“防无意破缓存”做成了自动化观测防线。

### 对「保缓存」手法的归纳

从这 8 套生产级源码中，可以提炼出一份面向 Coding Harness 设计者的 **12 条「保提示词缓存」工程法则**：

1. **前缀极简且按共享度分层**：顶部只放跨会话最稳定的指令（基础协议 → 共享目录 → 项目说明 → 易变模式放最尾），把时间、CWD、Git 状态、权限/Plan 模式、任务状态、动态目录统统剥离出顶部 `system`。
2. **时间策略三选一：不放、只放到日、或尾部节流追加**：绝不在前缀放精确到秒/分钟的动态时钟。
3. **一切中途变更皆 Append-Only**：配置、目录、权限、`AGENTS.md`、Skills、MCP 状态变化一律与上次基线做哈希/结构 diff，无变化零发送，有变化仅向尾部追加 delta 消息，绝不原地回改前缀或历史消息。
4. **把隐蔽的“系统级状态”持久化进会话快照**：如冻结的 `system` 字节（ZCode `PromptSnapshot`）、初始指令基线（OpenCode `InstructionState` / Codex `WorldState`）、展开后的 `/skill:` 正文（Step）、冻结的已交付工具定义（ZCode/Step/MiniMax）、以及签名重置点（ZCode `signedReasoningReset`），保证冷恢复、重启乃至软件升级后字节级复现原前缀。
5. **工具表绝对确定性 + 绝不轻易删工具**：脱离异步 MCP 连接序与系统 locale 做稳定排序；Plan Mode 等模式切换改用运行时拦截（hook/policy）而非隐藏工具，避免因删工具触发整表失效（dsh/Step 甚至退出 Plan Mode 都不撤回 `exit_plan_mode`）。
6. **善用协议级“保前缀原语”**：支持中途工具增删与 `defer_loading` 时预埋占位工具锁脚手架（Pi `DEFERRED_TOOL_PLACEHOLDER`）；支持中途改 effort 时顶层锁死 effort 尾部发 `ConfigurationUpdate`/`output_config`（Pi/Codex）；OpenAI Responses 新模型放弃顶层 `instructions` 改放 `input[0]` `developer` 项；合成 ID 必须用确定性 UUIDv5。
7. **工具输出“入口即终态”，拒绝常态化原地 Micro-Compact**：在写入历史前一次完成截断与大输出落盘（保留路径指针），之后保持只追加；不得已清理历史媒体时用**滞回/量子批量淘汰**，换取 N 轮中 N−1 轮满命中。
8. **主循环、压缩、侧边问答、Fork、Subagent 共用同一前缀与缓存键**：压缩摘要与 `/btw` 保留完整 `system` + `tools` + `reasoningEffort` + `cacheKey` 复用热缓存；Anthropic 协议压缩时把尾部断点前移一位（`skipFinalCacheWrite`）省掉一次性压缩提示词的写缓存费；只有在缓存已冷时才切去更便宜的专用摘要模型。
9. **路由亲和与传输级增量并进**：同会话树（含子代理、ephemeral fork、审查代理）继承父级 `prompt_cache_key` / `session-id`；同 turn 透传粘性路由令牌（如 `x-codex-turn-state`）；能用 WebSocket `previous_response_id` 或服务端 thread 续传时严格校验非 input 属性一致性。
10. **小心隐形破缓存陷阱**：跨模型切换时规范处理 thinking 签名与 `toolCallId`；不要让通用 Hook（如 Pi `context` hook 改动数组触发折叠）或 OpenAI 兼容合并补换行偷偷改写历史字节；Anthropic 断点挂在 `tool-result` part 级并排除 `thinking` 块；Gemini 隐式缓存路径切勿盲加尾部断点。
11. **按经济模型决定是否主动保活**：只有当 `期望续聊概率 × 缓存未命中额外成本 - 预热读取成本 > 阈值` 时才发预热 ping，且必须跳过会改变 `budget_tokens` 的旧思考模式，一旦探测到 miss 重建立刻停发止损。
12. **把缓存命中做成自动化回归指标**：对每次请求的 `tools`、`system`、`history` 算前缀哈希或结构 diff，一旦在非压缩/非换模型轮次出现 `cacheRead` 断崖下跌，立刻按 `tools / system / messages[i]` 定位首个分歧点——否则一次不起眼的文案改动或对象键序漂移就足以悄悄烧掉数倍账单。
