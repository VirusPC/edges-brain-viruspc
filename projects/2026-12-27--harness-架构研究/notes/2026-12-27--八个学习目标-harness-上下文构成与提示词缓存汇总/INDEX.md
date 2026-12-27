# 八个学习目标-Harness-上下文构成与提示词缓存汇总

> 调研日期：2026-12-27（北京时间）
> 调研方法：按照 `viruspc-research-multi-harness` 规范，在 Mac mini 上以各执行者支持的最高思考强度，基于 `~/harness-study/repos` 下 8 个学习目标的官方本地源码并行完成深挖，先完整保留各执行者原文，再交叉比对汇总。
> 研究范围说明：按最新确认的 `viruspc-setup-new-machine-harness` 优先级，研究对象聚焦于**第一档学习重点**（Pi、Codex、dsh）与**第二档学习**（OpenCode、Kimi Code、ZCode、MiniMax Code、Step Code）共 8 个 Harness；第三档（Amp、Droid、Antigravity CLI、Cursor、Orca、Claude、Gemini CLI）与 Grok CLI 不作为研究对象主体。

## 一、执行者与原文索引

### 1. 成功产出最高档完整原文的执行者（3 份）

| 执行者 | CLI / 模型 | 思考强度 | 原文链接 |
| --- | --- | --- | --- |
| **Codex** | `codex-cli 0.180.0` / `gpt-6.3-astra` | `--effort max` | [Codex 调研原文（max）](../2026-12-27--八个学习目标-harness-上下文与提示词缓存调研原文-codex-max/INDEX.md) |
| **Antigravity CLI (`agy`)** | `agy 1.6.4` / `gemini-4-neon` | `--effort xhigh`（该模型最高档） | [Antigravity CLI 调研原文（xhigh）](../2026-12-27--八个学习目标-harness-上下文与提示词缓存调研原文-antigravity-cli-xhigh/INDEX.md) |
| **Factory Droid** | `droid exec` / `claude-opus-5-5` | `-r max` | [Droid 调研原文（max）](../2026-12-27--八个学习目标-harness-上下文与提示词缓存调研原文-droid-max/INDEX.md) |

> 3 份原文分别来自 OpenAI、Google、Anthropic 三条不同模型与 Harness 生态，均完整覆盖全部 8 个学习目标并给出源码路径与符号级依据。

### 2. 未产出原文的执行者与原因记录

| Harness | 分类 | 跳过 / 失败原因 |
| --- | --- | --- |
| **Pi** | 已登录，最高档运行失败 | `--thinking max`（MiniMax-M4）触发 HTTP 429 `已达到 Token Plan 用量上限 (2056)`，未改用付费 OpenRouter。 |
| **MiniMax Code (`mcode`)** | 已登录，运行失败 | 默认模型 `minimax/MiniMax-M3` 不支持 `--effort`；运行时同样触发 MiniMax Token Plan 用量上限（error 2056，exit 4）。 |
| **dsh** | 已登录，最高档运行失败 | 使用 Kimi 订阅（`k3.2-flash`，`reasoningEffort: high`），并行深挖期间触发 HTTP 429 `You've reached your 5-hour usage limit`。 |
| **OpenCode** | 已登录，最高档运行失败 | 使用 Kimi 订阅（`kimi-code-plan-cn/k3.2-flash#max`），并行深挖期间触发 Kimi 5 小时窗口额度上限。 |
| **Kimi Code** | 已登录，最高档运行失败 | 使用 Kimi 订阅（`k3.2-flash`，`thinking.effort = high` + `always_thinking`），深挖后期触发 Kimi 5 小时窗口额度上限。 |
| **Amp** | 已登录，最高档运行失败 | `amp -x --mode ultra`（及 `--mode high`）均返回 `Error: Out of Credits`（需至少 $1 可用余额）。 |
| **ZCode** | 已登录，跳过 | BigModel OAuth 已配置，但 `zcode -p` 报错 `Select a model before sending a message`；CLI 无一次性 `--model` 覆盖参数，按约束不修改用户默认模型配置。 |
| **Step Code** | 已登录，跳过 | 请求返回 HTTP 403 `real_name_required`（需实名认证，且已知账号无有效套餐/额度），不改用付费 OpenRouter。 |
| **Claude Code / Claude** | 禁止登录，跳过 | 账号已封禁，按硬约束只保留安装不登录。 |
| **Cursor** | 无可用 CLI，跳过 | `/Applications/Cursor.app/Contents/Resources/app/bin/cursor agent` 提示 `cursor-agent not found` 并尝试联网安装，Mac mini 当前未装 `cursor-agent`，未擅自安装。 |
| **Grok Bot** | 无非交互 CLI，跳过 | `/Applications/Grok Bot.app` 为桌面 GUI 应用，无非交互 CLI 研究入口；严格按约束不伪造原文。 |

---

## 二、八个学习目标横向总览

| 梯队 | Harness | 核心协议与消息模型 | 动态信息如何注入 | 压缩（Compact）策略 | 提示词缓存核心手法 |
| --- | --- | --- | --- | --- | --- |
| **一** | **Pi** | 分段 `SystemMessage` + 树状会话分支；支持多协议（Anthropic / Responses / Completions / Bedrock） | 仅在 section 变化时通过 `diffSystemPromptSections` 追加中段增量，而非每轮覆写头部 | 独立摘要请求强制 `cacheRetention: "none"`；压缩成为新 epoch 并将最新系统状态折叠进 `CompactionEntry` | `cacheRetention` 三档（`none/short/long`）；Anthropic 3–4 断点；中段增量协议；`cache-warming.ts` 主动续期 |
| **一** | **Codex** | Responses API（HTTP SSE / WebSocket v2），强类型 `ResponseItem` 序列 | `WorldState::render_full` + `render_history_diff`，动态环境变化只追加 `developer`/`user` 增量项 | 本地摘要压缩 + 远端原生压缩（`compact_remote`）共用会话 `prompt_cache_key` | 严格 append-only 前缀（有 `prompt_caching.rs` 回归测试）；内容派生 ID；增量工具 `AdditionalTools`；会话级 `prompt_cache_key` 与粘性头 `x-codex-turn-state` |
| **一** | **dsh** | 全插件化事件流（`Model-visible ⟺ logged`），原生默认对接 DeepSeek Anthropic Messages 端点，亦经 `llm-pi-ai` 适配多模型 | 静态 `SECTION_ORDERS` 与动态 `CONTEXT_ORDERS` 彻底分离；动态上下文外置为持久化 `user` 快照消息，系统变化走 `assembleSystemAdmission` 追加 | 压缩触发 `needsRebuild`，将累计增量重新折叠成干净前缀；支持原会话前缀复用与 `x-deepseek-harness-compact` 标记 | 原生 DeepSeek 端点不发显式 `cache_control`，靠确定性排序（section 与 `orderTools`）+ 不可变前缀吃自动 KV Cache，并有 `request-cache.e2e.ts` 实测断言 `cacheReadTokens > 0`；`llm-pi-ai` 路由透传显式断点 |
| **二** | **OpenCode** | 统一多 Provider 适配（TS 与 Rust `ai-rs` 1:1 对齐），消息与指令分 epoch 管理 | 显式声明「静态前置、动态后置」；`InstructionState` 维护指令基线哈希，变更时在历史追加增量通知 | 压缩调用 `InstructionState.advanceEpoch` 重置基线 epoch，把分散变更折叠回新头部 | `applyCachePolicy` 统一 4 断点策略（末工具 + `system[0]` + `system[last]` + 末条真实消息，总预算 `MAX_BREAKPOINTS = 4`）；按模型家族区分开关（如避开 Gemini 尾部断点限制） |
| **二** | **Kimi Code** | 多协议管线（Anthropic / OpenAI / Responses / Gemini），会话状态 + 动态工具披露 | 基础工具集在循环初始化时锁定；AGENTS.md、skills、日期与环境以 `user` reminder 进入历史；动态工具通过 `<deferred-tool-catalog>` 披露 | 压缩后重算窗口，清理旧历史并重建紧凑前缀 | 锁定初始顶层工具集防 MCP 异步就绪抖动；工具名确定性排序；Anthropic 固定 3 个 `ephemeral` 断点（显式跳过 `thinking`/`redacted_thinking`）；会话级 `prompt_cache_key`（Anthropic 映射至 `metadata.user_id`） |
| **二** | **ZCode** | 基于 Vercel AI SDK 封装多模型（Coding Plan 走 Anthropic Messages，普通 API 走 Chat Completions） | `prompt-snapshot.ts` 直接冻结主会话已发出的 system 字节；动态提示与提醒注入消息流，`microcompact` 默认关闭 | 压缩分 auto/reactive（默认保留最近 1 轮）与 manual（默认 0 轮）；压缩后清除旧 system 快照并可按需补回最近文件正文 | 冻结已发 system 字节保冷恢复一致；三段式 system + 尾部非 system 共 3 个 `ephemeral` 断点；对 `role: "tool"` 精确挂在 `tool-result` part 上防合并丢断点；compact 请求 `skipCacheWrite: true` 将第 3 断点前移；`provider-visible-order.ts` 三段式确定性工具排序 |
| **二** | **MiniMax Code** | 内置 `third_party/pi-mono` 深度二次开发（`agent-core` + `agent-tools` + `harness`） | 引入「窗口冻结」机制：`prepareWindowFrozenReminder`、`ToolSearchWindow`、`skill-catalog-window` 在缓存窗口内冻结目录与摘要，偏离时用 `<tool-availability-update>` 等轻量通知 | 默认 `requestShape = 'shared_prefix'`（`checkpoint-shared-prefix`）：压缩请求复用主会话完全一致的 `sessionId + system + tools + 历史前缀`，末尾附压缩指令 | TTL 感知的前缀冻结（`prefix-freeze.ts`，Messages 5m / `long` 60m）；`<deferred-tool-catalog>` 固定锚定在最新 `compactionSummary` 之后（而非每轮漂移）；Anthropic 3 断点 + `X-Mavis-Session-Id` 等请求头；`request-fingerprint.ts` 忽略 `cache_control` 做内容指纹 |
| **二** | **Step Code** | 明确衍生自 Pi（`agent-core` + `coding-agent` + `providers`），扩展日期稳定与 Live Context 管理 | 用 `promptDate` / `runtimeDateContext` 与 `StableContext` 隔离易变时间与运行态，避免每轮抖动 system 头部 | 压缩支持独立摘要与共享前缀控制；通过 `skipFinalCacheWrite: true` 避免一次性压缩指令污染缓存写入 | 继承 Pi `resolveCacheRetention`（`none/short/long`）与统一 TTL 估算模型（Anthropic 5m/1h，Step 等 30m/24h）；Anthropic 3 断点（`system[0]`、末 `immediateTools`、末 `user` 块）且 `skipFinalCacheWrite` 自动前移第 3 断点 |

---

## 三、八个学习目标逐项深度汇总

### 1. Pi（第一档）

- **上下文构成与顺序**：
  - System Prompt 拆分为结构化分段（`core/system-prompt.ts:buildSystemPromptSections`）：默认依次为 `preamble` → `tools` → `rules` → `docs` → `addendum` → `project_context`（AGENTS.md/CLAUDE.md 等）→ `skills` → 环境/cwd 等。
  - 请求级包含 `system`、`tools` schema、以及从树状会话当前分支投影出的 `messages`（user / assistant / toolResult / compaction / 中段 system 增量）。
- **初始化写入**：
  - 入口 `core/sdk.ts:createAgentSession` 初始化配置、模型表、`DefaultResourceLoader` 与 `SessionManager`。
  - 采用延迟落盘：仅有模型/思考等级/系统初始化条目时可留在内存，直到出现真实用户或助手消息才创建会话文件。
- **后续操作如何改上下文**：
  - 新用户输入经技能与模板展开、扩展钩子（`before_agent_start`）后，调用 `_preparePromptAndToolLoadout` 与 `diffSystemPromptSections` 对比已发送状态：仅当 section 变化时，在历史尾部追加中段增量 `SystemMessage`（不支持中段 system 的协议则经 `collapseSystemMessages` 折叠回头部）。
  - 工具调用与结果按序追加；压缩生成 `CompactionEntry`（携带折叠后的最新系统状态）并开启新分支/epoch；resume 通过 `buildSessionContext()` 从分支重放。
- **提示词缓存处理（依据充分）**：
  - **分段增量更新 + 中段协议**：把变化留在历史尾部，保护已缓存前缀。
  - **多协议显式断点**：`cacheRetention` 支持 `"none" | "short" | "long"`（默认 `"short"`）。Anthropic Messages 打 3–4 个 `cache_control: { type: "ephemeral", ttl? }` 断点（system、末工具、末 user/system 消息）；OpenAI Responses/Completions 透传 `prompt_cache_key`；Bedrock 打 `cachePoint`。
  - **摘要隔离与主动续期**：独立压缩摘要请求显式设 `cacheRetention: "none"` 防止白交缓存写入费；另内置 `packages/ai/src/cache-warming.ts` 探索缓存预热/续期机制。

### 2. Codex（第一档）

- **上下文构成与顺序**：
  - 仅保留 OpenAI **Responses API**（HTTP SSE 与 WebSocket v2），已彻底移除旧 Chat Completions（`wire_api = "chat"`）。
  - 请求体包含模型/推理配置、工具声明（常规顶层 `tools` 或历史内增量 `AdditionalTools`）以及有序的 `input: Vec<ResponseItem>`（基础指令 `developer` item、初始 `WorldState::render_full` 环境上下文、项目/用户指令、历史对话与工具结果）。
- **初始化写入**：
  - 启动时构造基础指令（带内容派生 ID，避免随机 ID 破坏字节一致性）、调用 `WorldState::render_full` 生成初始环境/权限/cwd 描述，并加载 AGENTS.md、skills、MCP 工具定义。
- **后续操作如何改上下文**：
  - 后续每轮通过 `WorldState::render_history_diff` 计算与已发送状态的差值，只在 `input` 尾部追加增量 item，绝不回头修改早期历史。
  - 支持本地压缩与远端原生压缩（`compact_remote` / `compact_remote_v2`）；WebSocket v2 支持基于 `previous_response_id` 的增量续接。
- **提示词缓存处理（依据充分）**：
  - **严格的 Append-only 前缀不变量**：仓库内有专门的 `codex-rs/core/tests/suite/prompt_caching.rs` 回归测试，断言跨轮次、环境/配置变更及增量工具场景下的前缀字节稳定。
  - **内容派生 ID 与增量工具**：初始基础指令用内容派生标识；增量工具窗口通过 `AdditionalTools` 把新增工具放进历史，避免改写顶层 `tools` 导致全前缀失效。
  - **路由亲和与粘性头**：默认 `PromptCacheKey::SessionDerived` 将会话级稳定键写入 `prompt_cache_key` 与 `session-id` HTTP 头（Ephemeral Fork / Guardian / 子代理按规则继承或派生）；透传 `prompt_cache_options`（TTL）与单轮粘性头 `x-codex-turn-state`。

### 3. dsh / DeepSeek Harness（第一档）

- **上下文构成与顺序**：
  - 核心架构不变量：**`Model-visible ⟺ logged`**——发给模型的一切内容都由 append-only `SessionEvent` 经纯函数 `Surface` 确定性折叠生成，并在 `buildRequest()` 对 `GenerateOptions` 做 `deepFreeze`。
  - 原生适配器默认对接 DeepSeek 的 **Anthropic Messages 端点**（`https://api.deepseek.com/anthropic/v1/messages`），同时通过 `llm-pi-ai` 适配外部多模型。
  - **静态 System 段（`SECTION_ORDERS`）**按 `(order, Unicode code-unit name)` 严格升序拼接（如 `-1000 HARNESS_IDENTITY` 在最前，本地部署特有指令靠后）；**动态运行上下文（`CONTEXT_ORDERS`）**彻底移出 system，外置为持久化 `user` 消息。
- **初始化写入**：
  - 读取 `$DSH_HOME`（默认 `~/.dsh`）下的 profile 与补丁层（如 `cordis.patch.yml`），经 Cordis 插件容器收集各插件注册的 system section、context section 与工具定义，做确定性排序后写入首轮会话事件。
- **后续操作如何改上下文**：
  - 动态信息（cwd、策略、AGENTS.md、skill catalog、时间等）变化时作为新快照 `user` 消息追加；系统指令变化通过 `assembleSystemAdmission` 对比已发送状态，在历史后部追加（支持 `systemPromptUpdate: 'in-history'`）。
  - 压缩时置位 `needsRebuild`，将段内积累的增量补丁重新折叠为干净新头部，并可复用原会话前缀发送压缩请求（带 `x-deepseek-harness-compact: 1` 头）。
- **提示词缓存处理（依据充分）**：
  - **确定性排序防插件抖动**：不仅 system section 严格排序，`orderTools` 也强制确定性排序工具列表，消除异步插件加载顺序对前缀的影响。
  - **原生隐式缓存 + 实测门禁**：原生 `dsh-llm-deepseek/src/serialize.ts` 不发 `cache_control` / `prompt_cache_key`，完全依赖 DeepSeek 服务端自动前缀 KV Cache，但用 `packages/core/agent-loop/tests/request-cache.e2e.ts` 在真实 API 上断言连续请求 `cacheReadTokens > 0`；走 `llm-pi-ai` 路由时则透传显式断点。

### 4. OpenCode（第二档）

- **上下文构成与顺序**：
  - 在 `core/session/context.ts` 中显式按**静态内容前置、动态内容后置**排布：`system[0]` 为跨会话稳定的 agent/harness base prompt，`system[1]`（或末段）为冻结的项目/会话指令基线，其后是按稳定顺序排列的 `tools` 与对话 `messages`。
- **初始化写入**：
  - 加载用户配置（`~/.config/opencode/opencode.json`）、项目指令文件（AGENTS.md 等）、skills、MCP 工具与插件，计算指令基线摘要并记录初始 `InstructionState`。
- **后续操作如何改上下文**：
  - 每轮通过 `InstructionState` 比对内容摘要：未变化时不重复注入；变化时在对话历史中追加增量通知，避免改写已缓存的初始 `system`。
  - 压缩时调用 `InstructionState.advanceEpoch` 推进 epoch，将旧段内零散变更重新折叠进新一轮指令基线。
- **提示词缓存处理（依据充分）**：
  - **统一 4 断点策略 `applyCachePolicy`**（TS 与 Rust `ai-rs` 1:1 对齐）：对声明 `capabilities.cache.explicit` 的模型，默认 `AUTO = { tools: true, system: true, messages: { tail: 1 } }`，预算 `MAX_BREAKPOINTS = 4`，精准落在：① 最后一个叶子工具；② `system[0]`；③ `system[last]`（若与 `system[0]` 不同）；④ 跳过内部 marker 后的最后 1 条真实消息末尾。
  - **模型家族差异化**：`gatewayCache` 针对 Anthropic / Qwen 开启，并主动避开 Gemini 对尾部断点的限制。

### 5. Kimi Code（第二档）

- **上下文构成与顺序**：
  - 包含基础 `system` prompt、循环启动时锁定的基础 `tools` 列表，以及对话 `messages`（动态环境、AGENTS.md、skills、日期、`<deferred-tool-catalog>` 均以 `user` reminder 或消息快照形式进入历史）。
- **初始化写入**：
  - 读取 `~/.kimi-code/config.toml`、内置/自定义 agent profile、项目上下文与 MCP 配置；在 agent 循环开始时固定基础顶层 `requestTools` 集合。
- **后续操作如何改上下文**：
  - 后续异步就绪或按需发现的 MCP/扩展工具不直接改动顶层 `tools` 数组，而是通过 `shapeHistoryForDisclosure` 生成确定性排序的 `<deferred-tool-catalog>` 用户级快照并按需披露。
  - 环境/指令变化经 user reminder 进入历史并做变化去重；压缩后重置历史窗口。
- **提示词缓存处理（依据充分）**：
  - **锁定顶层工具集 + 名称排序**：防止 MCP 连接时序波动击穿整个请求最前端缓存。
  - **协议层 3 断点与缓存键**：`anthropic/lower.ts` 固定在 `system`、末 `tool`、以及最后一条消息的最后一个可缓存块打 `cache_control: { type: 'ephemeral' }`（**显式排除 `thinking` / `redacted_thinking` 块**）；会话级 `prompt_cache_key` 绑定会话 ID（Anthropic 管线映射为 `metadata.user_id`）。未见 `ttl: "1h"` 设置。

### 6. ZCode（第二档）

- **上下文构成与顺序**：
  - 基于 Vercel AI SDK 抽象，`ContextBuilder.assembleSystemMessages` 构造三段式 system：CLI 身份前缀（Message 1）、稳定 system 主体（Message 2）、动态 system 段（Message 3）；随后是三段排序后的 `tools`（`provider-visible-order.ts`：白名单内置工具按 `en-US` 排序 → 非 MCP 自定义工具按注册序 → MCP 工具按 `en-US` 排序）与对话 `messages`。
- **初始化写入**：
  - 读取 `~/.zcode/v2/` 配置与内置 provider 列表（如 Coding Plan 走 Anthropic Messages 协议，普通 GLM/Kimi API 走 OpenAI Chat Completions），加载项目指令、skills、plugins 与 MCP。
  - 主会话首次构造并发送 system 后，通过 `core/runtime/helpers/prompt-snapshot.ts` 直接把**实际发出的 system 字节**落盘冻结。
- **后续操作如何改上下文**：
  - 后续轮次与冷恢复优先按冻结快照重放 system 字节，连升级版本后也尽量保持旧会话前缀不漂移（仅在模型/供应商变更或压缩成功后清除旧快照）。
  - `microcompact` 默认关闭；全量 compact 区分 auto/reactive（默认保留最近 1 轮）与 manual（默认保留 0 轮），压缩后可按需补回最近文件正文。
- **提示词缓存处理（依据充分）**：
  - **字节级 system 快照冻结**（`prompt-snapshot.ts`）：比重新渲染再 diff 更彻底地防止冷恢复/升级导致的缓存失效。
  - **精细化 3 断点 + Tool Message 适配**：Message 2、Message 3 与最后一条非 system 消息各打 `ephemeral` 断点；当尾部是 `role: "tool"` 时刻意挂在具体 `tool-result` part 上，防止 Vercel AI SDK 合并 tool 消息导致断点丢失。
  - **Compact 前移断点**：`skipCacheWrite: true` 时把第 3 断点前移到 compact prompt 之前的真实历史末尾，避免为一次性压缩指令付费写入缓存。

### 7. MiniMax Code（第二档）

- **上下文构成与顺序**：
  - 底层内置 `third_party/pi-mono` 并在其上扩展 `agent-core` / `agent-tools` / `harness`。
  - 由 `composeSystemPrompt` 组装系统提示、`tools` 列表与会话消息；特殊之处在于动态目录（`<deferred-tool-catalog>`、memory 摘要、脚本目录、skill catalog）按**压缩代际（generation）与时间窗口**固定锚定，例如 `<deferred-tool-catalog>` 固定插在最新 `compactionSummary` 之后（无压缩则在 `messages[0]`），并带固定时间戳。
- **初始化写入**：
  - 读取 `~/.minimax` 配置与 profile，初始化 `ToolSearchWindow`、`skill-catalog-window` 与 `window-frozen-reminder`，锁定本窗口内直接公开与延迟披露的工具集合。
- **后续操作如何改上下文**：
  - 在 TTL 缓存有效窗口内，非紧急变化不触发重渲染，仅通过 `<tool-availability-update>` 或 `skill-catalog-window/notice.ts` 追加轻量偏离通知；只有已直接公开的工具定义发生实质变化时才允许重建窗口。
  - 压缩默认采用 `requestShape = 'shared_prefix'`（`checkpoint-shared-prefix`）：复用主会话完全相同的 `sessionId + system + tools + 历史前缀` 并在末尾追加压缩指令；默认替换形状为 `[compactionSummary, ...markers]`。
- **提示词缓存处理（依据充分）**：
  - **TTL 感知的前缀冻结（`prefix-freeze.ts`）**：`resolvePromptCacheTtlMs` 区分 Messages 协议 5 分钟（`short`）与 60 分钟（`long`），在缓存有效期内坚决锁死前缀。
  - **共享前缀压缩**：让压缩请求直接命中主会话已有前缀缓存，极大降低压缩瞬间的 prefill 成本。
  - **多协议断点与指纹**：Anthropic/第一方 MiniMax Messages 路由打 3 个断点（`system`、末工具、末 `user` 块），透传 `X-Mavis-Session-Id` 等会话头；`request-fingerprint.ts` 在计算内容摘要时忽略 `cache_control` 字段以便纯内容比对。

### 8. Step Code（第二档）

- **上下文构成与顺序**：
  - 明确衍生自 Pi（`agent-core` + `coding-agent` + `providers`），默认 `buildSystemPrompt` 按产品开场 `introduction` → `Available tools:` → `Guidelines` → 项目上下文/skills 顺序拼装，并把易变日期通过 `promptDate` / `runtimeDateContext` 与 `StableContext` 隔离。
- **初始化写入**：
  - 读取 `~/.stepcode/config.toml`、`models.json` 与受信任项目下的 `.stepcode/config.toml`；因开源仓库不含私有静态模型目录产物（`STEP_MODELS = []`），运行期从 `{base}/v1/models` 动态拉取。
- **后续操作如何改上下文**：
  - 延续 Pi 的会话分支与消息追加流，运行时日期与动态上下文尽量不回头修改已发送头部；支持单轮 `ultracode` 多代理工作流。
- **提示词缓存处理（依据充分）**：
  - **多协议 `cacheRetention` 与统一寿命模型**：支持 `"none" | "short" | "long"`（默认 `"short"`），`promptCacheTtlMs` 统一估算缓存寿命（Anthropic 5m/1h，Step 等 30m/24h）。
  - **Anthropic 3 断点 + `skipFinalCacheWrite`**：在 `system[0]`、末 `immediateTools`、末 `user` 块打 `ephemeral` 断点（`long` 且模型支持时加 `ttl: "1h"`）；压缩摘要等请求开启 `skipFinalCacheWrite: true` 时，自动将第 3 断点前移至倒数第二条共享消息，既复用主会话前缀缓存又不为末尾一次性指令付写入费。

---

## 四、三份原文之间结论不一致或存在分歧的地方

1. **Codex 的 `ResponsesApiRequest` 是否还有顶层 `instructions` 字段**：
   - **Antigravity CLI (`agy`)** 明确指出：本地 `codex` 源码中 `ResponsesApiRequest` **已移除顶层 `instructions` 字段**，基础指令统一作为 `developer` item 放入 `input` 前部。
   - **Droid** 描述 Codex 支持两种布局，并称「标准 Responses API 布局包含顶层 `instructions`（`BaseInstructions`）」。
   - **Codex 自身原文**则强调：基础指令使用 `developer` item 放在稳定的 `input` 前部并带内容派生 ID，而 `core/session/mod.rs:top_level_instructions` 在增量工具窗口中会避免重复。
   - **综合判断**：本地 `codex 0.180.0` 源码正在向「基础指令全部收敛进 `input` 前部 `developer` item + 增量工具入历史」演进，Droid 对标准布局的描述偏概括，实际应以 `core/client.rs` 与 `core/context/base_instructions.rs` 的最新结构体定义为准。
2. **Anthropic 断点总数与 `system` 断点放置方式**：
   - **OpenCode** 在三份报告中高度一致：明确采用 **1 + 2 + 1 = 4 断点**（末工具 + `system[0]` + `system[last]` + 末条真实消息）。
   - **Pi** 中，`agy` 细化指出普通模式最多 3 个断点、OAuth 模式（2 块 system 各打 1 个）最多 4 个；`codex` 与 `droid` 则按「system + 末工具 + 末 user/system」概括。
   - **ZCode** 中，`agy` 指出代码契约虽声明了 `ttl?: "5m" | "1h"`，但运行时实际从未传 `ttl`（全部默认 5m）；`droid` 侧重三段式 system + 尾部非 system 断点逻辑，未展开 TTL 实传情况。
3. **压缩请求如何兼顾缓存（两派路线对照）**：
   - **隔离不写派**：Pi（独立摘要请求设 `cacheRetention: "none"`）避免为一次性压缩上下文交缓存写入费。
   - **共享前缀 + 前移断点派**：MiniMax Code（`shared_prefix`）、ZCode（`skipCacheWrite: true`）、Step Code（`skipFinalCacheWrite: true`）、dsh（复用原前缀 + compact 头）则刻意让压缩请求与主会话共享前缀以直接命中缓存读，同时通过前移第 3 断点跳过末尾压缩指令的缓存写。
   - 注：三份原文对 Pi/Step/MiniMax/ZCode 的描述本身互补无实质冲突，合在一起正好拼出「压缩与缓存协同」的完整设计光谱。
4. **MiniMax Code `openai-completions` 适配器对 `role: "tool"` 的处理**：
   - 仅从代码血缘细节上看，MiniMax Code 内置的 `third_party/pi-mono` 版本与独立 `pi 1.12.0` 存在分叉（例如部分消息角色断点覆盖范围略有差异），阅读源码时不能把两者当作完全同版本代码。

---

## 五、共性设计原则（架构提炼）

1. **静态前缀 + 尾部增量已成为 8 个 Harness 的共同底线**：无一例外避免在 `system` 头部塞入秒级时间戳或每轮覆写的动态状态；日期要么不进 system，要么只精确到天或外置为历史增量。
2. **工具集合与排序是极易被忽视的缓存杀手**：`dsh`（`orderTools`）、`ZCode`（`provider-visible-order.ts`）、`Kimi Code`（锁定顶层 `requestTools` + `<deferred-tool-catalog>`）、`MiniMax Code`（`ToolSearchWindow`）、`Codex`（`AdditionalTools`）都围绕「不让 MCP 异步注册或工具动态增删抖动顶层 `tools`」做了专门架构设计。
3. **协议层显式断点与服务端路由亲和双管齐下**：Anthropic 协议系普遍围绕 3–4 个 `ephemeral` 断点精打细算（并注意跳过 `thinking` 块、防止 SDK 合并 `tool` 消息、压缩时前移末断点）；OpenAI Responses 系核心在会话级 `prompt_cache_key` 与粘性路由头；DeepSeek 原生端点则完全靠字节级前缀稳定吃自动 KV Cache 并用 E2E 测试锁死不回退。
4. **Compaction 是天然的缓存 Epoch 边界**：压缩不只是为了省窗口，更是把段内累积的 system diff、工具目录偏离、指令变更重新折叠成一个干净新前缀的唯一合适时机。

---

## 六、目前仍未查清的点

1. **模型服务端闭源黑盒**：OpenAI（`prompt_cache_key` / `x-codex-turn-state` / `previous_response_id` / 远端原生压缩）、Anthropic、DeepSeek、MiniMax、Kimi、Step 等服务端真实的 KV Cache 路由算法、分片策略与淘汰机制，无法仅凭客户端源码确认。
2. **真实工作负载下的缓存命中率与经济性**：例如 Pi 的 `cache-warming.ts` 主动续期、MiniMax 的 60 分钟 TTL 前缀冻结、以及「共享前缀压缩 vs 独立摘要 `cacheRetention: none`」在真实多轮编码会话中的成本收益，需要抓包与真实账单/usage 统计验证。
3. **部分非核心/未开源模块**：
   - Pi 的 `packages/durable` 独立持久化 harness 与 `pi-messages` 服务端网关细节；
   - Step Code 未开源的私有遥测后端与静态模型目录产物（`docs/open-source-status.md` 已声明）；
   - ZCode 与 Step Code 中第三方扩展钩子（extension hooks）在边界条件下动态改写 `systemPrompt` 对缓存的破坏面；
   - Pi / OpenCode 在 Google Vertex / Gemini 显式 `cachedContent` 资源创建路径上的完整覆盖情况。
4. **受额度/入口限制未能产出原文的执行者**：Pi、MiniMax Code、dsh、OpenCode、Kimi Code、Amp 因订阅额度或余额不足未能跑完最高档原文；Cursor 未装 `cursor-agent`；Grok Bot 无非交互 CLI 入口。后续若额度恢复或补充入口，可再追加对应执行者原文。
