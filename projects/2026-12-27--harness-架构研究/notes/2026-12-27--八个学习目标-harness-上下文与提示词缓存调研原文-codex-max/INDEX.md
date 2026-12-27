# 八个学习目标-Harness-上下文与提示词缓存调研原文-Codex-max

> 执行者：Codex CLI (codex-cli 0.180.0，模型 gpt-6.3-astra，--effort max)
> 执行日期：2026-12-27（北京时间）
> 说明：本篇保留执行者完整研究原文，仅对本机绝对路径做了脱敏（替换为 ~/）。

# Pi 上下文与提示词缓存

## 依据

- 本地仓库 `~/harness-study/repos/pi`
- 提交 `8af3093bee63`，2026-12-26
- `packages/coding-agent`、`packages/ai` 版本均为 `1.12.0`

主要阅读路径如下。后文以 `core/` 简写 `packages/coding-agent/src/core/`。

| 源码路径 | 关键符号及用途 |
|---|---|
| `core/sdk.ts` | `createAgentSession`，创建及恢复会话 |
| `core/resource-loader.ts` | `DefaultResourceLoader`、`loadProjectContextFiles`，加载项目指令和资源 |
| `core/system-prompt.ts` | `buildSystemPromptSections`、`diffSystemPromptSections`，构建及比较系统提示词 |
| `core/agent-session.ts` | `AgentSession`、`_preparePromptAndToolLoadout`、`_applyToolLoadout`、`_restoreToolsFromTranscript` |
| `core/session-manager.ts` | `buildContextEntries`、`buildSessionProjection`、`sessionEntryToContextMessages` |
| `core/messages.ts` | `convertToLlm`，内部消息转换 |
| `core/compaction/compaction.ts` | `shouldCompact`、`prepareCompaction`、`completeSummarization` |
| `packages/agent/src/agent-loop.ts` | `declareToolChanges`，模型调用与工具循环 |
| `packages/ai/src/utils/transcript.ts` | `resolveTranscript`、`resolveTranscriptTools`、`getToolStateChanges` |
| `packages/ai/src/api/anthropic-messages.ts` | Messages 协议转换及显式缓存控制 |
| `packages/ai/src/api/openai-responses.ts` | Responses 协议缓存参数 |
| `core/cache-warmer.ts` | `CacheWarmer`，主动维持提示词缓存 |
| `packages/ai/src/cache-warming.ts` | `evaluateCacheWarming`，缓存续期的成本决策 |

**全文研究口径**

研究日期为北京时间 2026-12-27。以下八节以本地浅克隆仓库的当前提交为准，主要通过源码、源码注释、配置默认值和回归测试代码进行静态分析。没有启动真实模型请求，也没有修改仓库代码、默认模型、登录状态或全局配置。

全文区分三个层次。

1. **会话记录**，即 harness 持久化的消息、事件、状态及检查点。
2. **模型可见上下文**，即从会话记录中选择、转换、补充出来的请求内容。
3. **供应商协议请求**，即经过具体模型适配器转换后的 system、messages、input、tools 等字段。

这三层经常具有不同的结构。下面的顺序描述主要指客户端能够确定的逻辑顺序。独立的 `tools`、`system` 等字段在模型服务端最终如何序列化，部分实现不可见。

缓存结论中的「有」代表源码中存在明确处理。「有条件」代表依赖模型能力、配置、运行模式或协议。「未发现」代表此次检查的公开实现中没有找到对应机制。所有实际缓存命中率、服务端缓存寿命和底层计算复用情况均未实测。

## 上下文构成与顺序

Pi 当前版本最值得关注的设计是，**system prompt 已经成为可以分段更新、写入会话历史、随分支恢复的结构化状态**。

它支持在对话中间更新某些系统指令和工具声明。这一点与早期常见的每次重新拼接一个完整 system 字符串的实现有明显区别。

### 1. 系统提示词内部顺序

依据 `core/system-prompt.ts:146–217` 的 `buildSystemPromptSections`，默认顺序如下。

| 顺序 | Section | 内容 |
|---|---|---|
| 1 | `preamble` | Pi 身份、编码助手定位、基本职责 |
| 2 | `tools` | 当前向模型直接公开的工具及简短说明 |
| 3 | `rules` | 通用行为规范、工具使用规则、扩展提供的指导 |
| 4 | `docs` | Pi 自身文档路径及使用这些文档的条件 |
| 5 | `addendum` | 用户或项目指定的附加系统提示词 |
| 6 | `project_context` | 按路径排列的项目指令文件内容 |
| 7 | `skills` | 可用技能目录及加载方法 |
| 8 | `model` | 当前模型信息 |
| 9 | `cwd` | 当前工作目录 |
| 10 | 自定义 section | 扩展注册的其他系统指令 |

除 `preamble` 之外，各 section 会被独立标签包裹。

这里有几个容易忽略的细节。

- `tools` section 是给模型阅读的工具说明。
- 真正的工具参数 JSON Schema 另有独立的数据结构。
- `customPrompt` 会替代默认的身份、工具介绍、规则及文档部分，后续项目上下文、附加提示和技能等仍有机会加入。
- 当前默认模板中没有每次请求都变化的实时时钟。
- skills 目录只有在具备读取技能文件的能力时才会加入。读取能力可以来自直接工具，也可以来自间接工具。
- `model` 和 `cwd` 放在系统提示词靠后的位置。

### 2. 会话中的消息结构

简化后的首次输入可以表示为：

```text
SystemMessage
  sections
  toolsAdded
UserMessage
  文本、图片等输入
可能存在的扩展注入消息
AssistantMessage
  文本、推理内容、工具调用
ToolResultMessage
AssistantMessage
……
```

后续请求可能出现这样的历史：

```text
SystemMessage              初始系统指令和工具声明
UserMessage                第一轮问题
AssistantMessage
ToolResultMessage
AssistantMessage

SystemMessage              只包含变化的 section、工具增减
UserMessage                第二轮问题
AssistantMessage
……
```

其中，中间的 `SystemMessage` 是否能够原样交给模型，取决于适配器能力。

依据 `packages/ai/src/utils/transcript.ts`，Pi 可以：

- 保留中途 system 更新。
- 把多条 system 消息折叠为最新的完整 system。
- 把工具声明放在请求级工具列表。
- 把工具变更放在历史中的特定位置。
- 在协议无法表达某些变化时重新建立工具基线。

因此，同一份 Pi session 在不同模型上可能生成不同请求。

### 3. 特殊内部消息

`core/messages.ts:convertToLlm` 和 `core/session-manager.ts:sessionEntryToContextMessages` 负责决定哪些内部记录真正进入模型上下文。

| 内部记录 | 模型可见形式 |
|---|---|
| `user` | 用户消息 |
| `assistant` | 助手消息 |
| `toolResult` | 工具结果 |
| `system` | 系统消息或系统状态更新 |
| `bashExecution` | 通常转换为包含命令和结果的用户消息，可排除 |
| `custom_message` | 可见的自定义上下文，通常转为用户消息 |
| `branch_summary` | 分支摘要，转为用户消息 |
| `compaction` | 压缩摘要及相应系统状态 |
| 普通 `custom` entry | 用于扩展状态或展示，通常不进入模型上下文 |
| 模型切换、思考等级记录 | 用于恢复运行状态，按协议决定如何体现在请求中 |

特别值得注意的是，UI 中能看见的内容、session 文件中存在的内容、模型实际接收到的内容，并不完全相同。

## 初始化写入

### 1. 创建 AgentSession

入口为 `core/sdk.ts:createAgentSession`，主要逻辑集中在 192、211、325、397–445 行附近。

大体流程如下。

1. 初始化设置、模型注册表和资源加载器。
2. 创建或打开 `SessionManager`。
3. 执行 `buildSessionContext()`，从当前分支恢复已有消息、模型、思考等级。
4. 创建底层 Agent。
5. 注册内置工具、扩展工具和资源。
6. 创建 `AgentSession`。
7. 根据新会话或已有会话决定是否写入模型及思考等级变更记录。

一个值得学习的细节是，底层 Agent 初始化时可以收到空的 `systemPrompt`。完整系统指令通过后续结构化消息构建和会话投影进入请求。

这意味着创建一个 session、打开交互界面、向模型发出第一次请求，属于三个可以分开的动作。

`core/session-manager.ts:1192` 附近还有明确的持久化策略。仅有模型、思考等级、系统提示词等初始化条目时，记录可以停留在内存中。出现真实用户或助手消息之后才创建相应会话文件。

### 2. 加载系统提示词文件

`core/resource-loader.ts` 中的 `discoverSystemPromptFile` 和相关附加提示词发现逻辑负责加载：

- 项目级 `.pi/SYSTEM.md`
- 全局 agent 目录中的 `SYSTEM.md`
- 项目级 `.pi/APPEND_SYSTEM.md`
- 全局 agent 目录中的 `APPEND_SYSTEM.md`

系统提示词和附加提示词分别进行发现，项目级文件优先，缺失时回退到全局文件。调用方也可以显式提供覆盖值。

### 3. 加载 AGENTS.md

`core/resource-loader.ts:215、266` 附近的 `loadProjectContextFiles` 实现了一条相对明确的指令链。

```text
全局 agent 目录中的指令
→ 文件系统祖先目录中的指令
→ 更靠近项目的目录指令
→ 当前工作目录中的指令
```

每个目录按如下候选顺序寻找文件。

```text
AGENTS.override.md
AGENTS.md
AGENTS.MD
CLAUDE.md
CLAUDE.MD
```

同一目录主要采用首个符合条件的文件。

实现还处理了：

- 真实路径去重。
- 大小写平台差异。
- 符号链接。
- Git worktree 中可能重复出现的指令文件。

这一层直接影响请求前缀的稳定性。同一文件通过两个路径被重复注入，会增加上下文成本，也会使不同启动路径产生不同前缀。

### 4. 加载 Skills

相关实现位于 `core/skills.ts` 和 `core/resource-loader.ts`。

启动时扫描技能资源，构建技能目录。`formatSkillsForPrompt` 将名称、描述、路径及使用方式组织为可供模型阅读的内容。

默认情况下不会将全部技能的完整 `SKILL.md` 正文无条件放入系统提示词。

模型实际需要某项技能时，可以通过读取文件或显式技能命令获取正文。具有禁止模型自行调用等属性的技能，还会受到目录过滤规则影响。

### 5. 加载 MCP 和其他工具

相关实现包括：

- `packages/coding-agent/src/extensions/mcp/config.ts`
- `packages/coding-agent/src/extensions/mcp/tools.ts`
- `core/agent-session.ts:_applyToolLoadout`

MCP 配置可以来自全局 `mcp.json`，以及满足项目信任条件的 `.pi/mcp.json`。

工具具有不同的暴露方式，例如：

- 直接声明。
- 延迟发现。
- 经由 Code Mode 等其他工具调用。

因此，工具已注册不必然意味着它的完整 schema 已经出现在第一条模型请求里。

当前源码的 `core/settings-defaults.ts` 中还可以看到 Code Mode 和缓存续期的默认设置。具体运行时暴露范围会受到用户配置、插件和工具选择影响。

## 后续操作如何改上下文

### 1. 用户新消息

相关代码位于 `core/agent-session.ts:1874、1914、2098–2141、2337` 附近。

新输入经过的主要阶段包括：

1. 展开技能命令。
2. 展开 prompt template。
3. 调用扩展的 `before_agent_start` 等钩子。
4. 重新计算当前工具集合和系统提示词 section。
5. 与会话已经记录的状态比较。
6. 必要时，在本轮输入之前加入系统状态更新。
7. 加入真实用户消息和图片。
8. 加入等待下一轮的消息及相关扩展注入内容。

其中最重要的函数是 `_preparePromptAndToolLoadout`。

它会取得当前历史中的系统状态，并调用 `diffSystemPromptSections` 比较新旧 section。

例如，已有：

```text
preamble = A
rules = B
skills = C
cwd = D
```

下一轮只有 skills 变为 E，逻辑上只需要记录：

```text
SystemMessage
  skills = E
```

如果某个 section 被删除，差异结构可以通过空值表示删除。

所有 section 不变时，不必重复产生新的系统消息。

### 2. 工具调用与工具结果

`packages/agent/src/agent-loop.ts` 中的循环大致为：

```text
准备模型请求
→ 接收 assistant 响应
→ 提取工具调用
→ 执行工具
→ 追加工具结果
→ 处理可能到来的 steering 消息
→ 再次请求模型
```

工具执行完成后，结果成为正式历史的一部分。

用户可以在循环运行时提供 steering 消息，影响接下来的步骤。另一些 follow-up 消息会在当前循环结束后进入下一轮。

MCP 工具还具有结果大小控制。`extensions/mcp/tools.ts` 中可见针对较大结果保留首尾、将完整结果放到临时文件的处理，相关阈值为 20 KB。

这降低了超长工具结果对后续请求的持续占用。

### 3. 工具集合发生变化

`packages/agent/src/agent-loop.ts:342` 附近的 `declareToolChanges` 与 `packages/ai/src/utils/transcript.ts:getToolStateChanges` 一起处理工具状态变化。

Pi 将变化表示为：

```text
toolsAdded
toolsRemoved
```

同名工具的定义发生变化时，可表达为旧定义移除、新定义加入。

如果已有一条待发送的 system 更新，工具变化可以合并进去。否则在适当的非 system 消息前创建相应系统记录。

`_applyToolLoadout` 还会尽可能保留既有工具顺序，只追加新增工具。

### 4. 请求前的临时转换与扩展注入

实际发出请求之前，还可能经历：

```text
Agent 内部消息
→ transformContext
→ 扩展 context 钩子
→ convertToLlm
→ provider 请求构建
→ before_provider_request
```

有些扩展可以提供强制 system prompt。

`_installAgentForcedPromptProjection` 会在请求投影阶段构造一个临时完整系统消息，并移除该请求中原有的 system 更新。

原始 session 历史仍然能够保留。

这里存在明确的缓存风险。扩展即使没有改动 session 文件，只要它每次修改请求开头的文本，也可能使缓存失效。

### 5. Compact

主要入口为 `core/compaction/compaction.ts`。

默认参数包括：

| 参数 | 默认值 |
|---|---:|
| `reserveTokens` | 16,384 |
| `keepRecentTokens` | 20,000 |

`shouldCompact` 根据上下文窗口、已用量及预留空间判断是否需要压缩。

主要触发方式包括：

- 自动达到阈值。
- 请求发生上下文溢出后的恢复。
- 用户手工 compact。
- 扩展干预压缩过程。

`prepareCompaction` 会依据当前分支和上一次压缩后的有效上下文选择切割位置，尽量处理好工具调用与结果的边界。

当切割点落在一个未结束的长 turn 中时，实现允许分别处理：

1. 较早的完整对话历史。
2. 当前 turn 被切掉的前半部分。

再将两部分摘要结合。

压缩内容还会考虑上一份摘要、读取过的文件、修改过的文件等信息。

压缩成功后，`SessionManager.appendCompaction` 记录新的检查点。它可以包含：

- 摘要。
- 首个保留条目的位置。
- 压缩前上下文用量。
- 当前完整系统状态和工具声明。
- 其他扩展详情。

随后的有效上下文大致变为：

```text
当前完整 SystemMessage
压缩摘要（user）
保留下来的最近消息
压缩之后新增的消息
```

旧历史仍然可以存在于会话树中。`buildContextEntries` 和 `buildSessionProjection` 决定当前真正送入模型的部分。

### 6. Session resume 与分支切换

`core/session-manager.ts:436–579` 根据当前 leaf 到根节点的路径恢复上下文。

需要恢复的内容包括：

- 当前有效消息。
- 最近的压缩检查点。
- 检查点之后的保留消息。
- 模型和思考等级。
- 分支摘要。
- 工具声明状态。

`AgentSession._restoreToolsFromTranscript` 会检查分支上的历史系统消息，包括压缩之前产生的工具声明，恢复工具集合及待恢复的工具名称。

这样可以避免 resume 之后直接使用一个与原会话完全不同的默认工具列表。

## 提示词缓存相关处理

Pi 是本次八个对象中，缓存相关处理覆盖面非常广的一个。它同时处理提示词组成、工具声明、适配器差异、压缩请求和主动续期。

### 1. 系统提示词按 section 增量更新

**有，明确实现。**

依据：

- `core/system-prompt.ts:diffSystemPromptSections`
- `core/agent-session.ts:_preparePromptAndToolLoadout`
- `packages/ai/src/utils/transcript.ts:resolveTranscript`

在支持中途 system 消息的模型上，变化可以出现在会话后部。

```text
第一轮
[A B C D] [历史]

第二轮
[A B C D] [历史] [C 更新为 E] [新输入]
```

这样原来的前缀有机会完整保留。

对于不支持中途 system 的协议，`collapseSystemMessages` 会计算当前完整系统状态。

```text
[A B E D] [历史] [新输入]
```

在这种情况下，从 C 发生变化的位置开始，旧前缀可能无法继续复用。

这是 Pi 缓存设计中最重要的能力边界之一。

### 2. 工具顺序与增量声明

**有，明确实现。**

`toToolDeclaration` 提取模型真正需要的工具声明，去掉只属于执行层、展示层的字段。

`declarationsEqual` 比较序列化声明。源码明确考虑了声明字段顺序的一致性。

`resolveTranscriptTools` 定义了三类能力。

| 能力 | 处理方式 |
|---|---|
| `none` | 使用当前完整工具集合 |
| `additions` | 允许在历史中追加工具，遇到删除或重新定义时重新建立基线 |
| `changes` | 在历史中表达更完整的工具变化 |

对于只支持新增工具的协议，Pi 会定位最后一次无法原样表达的移除或重新定义，然后重新建立相应工具基线，后续新增工具仍然可以继续留在历史中。

源码注释明确说明了这一设计的目标，即让一次删除造成一次必要的缓存变化，减少后续每次工具增加都重复破坏前缀的情况。

### 3. Anthropic Messages 显式缓存断点

**有，明确实现。**

依据 `packages/ai/src/api/anthropic-messages.ts:84–106、1396–1491、1733、1876`。

默认缓存保留策略为 `short`，也可以调整为 `long` 或 `none`。

支持的情况下，适配器会在以下位置加入 `cache_control`。

- system 内容块。
- 工具列表最后一个适合放置标记的工具定义。
- 当前对话末尾符合条件的 user 或 system 内容块。

末尾内容可以是文本、图片、工具结果、工具增加或移除等。

长缓存模式在兼容情况下可指定一小时有效期。

一个非常细致的设计出现在 218–228 行及 1460 行附近。

当模型支持原生的中途工具更新，且拥有可用的初始工具列表时，适配器会提前声明一个不可供实际调用的延迟工具占位符。

源码解释了原因。相关协议第一次发生中途工具变化时，可能引入额外的隐藏提示词结构。预先放置占位符可以让这个结构从首次请求开始便存在。

后续工具通过原生 `tool_addition`、`tool_removal` 等方式更新，初始工具列表可以保持稳定。

这是一个深入到协议行为的保缓存优化。

### 4. OpenAI Responses 和兼容协议

**有条件。**

`packages/ai/src/api/openai-responses.ts:120–136、356–366` 中可见：

- 根据会话标识构建 `prompt_cache_key`。
- 对缓存标识进行长度处理。
- 根据模型能力决定是否允许发送。
- 某些长缓存兼容路线使用 `prompt_cache_retention`。
- 某些支持显式缓存模式的路线使用 `prompt_cache_options`。
- 不兼容的请求字段会被省略。

当前代码中可以看到 `24h` 和 `30m` 等不同设置，分别属于不同兼容路径，不能将其视为所有模型的统一有效期。

`openai-completions.ts` 同样根据模型和接口兼容性决定是否发送缓存标识或显式内容块标记。

`openai-codex-responses.ts:574` 附近还有一个非常值得研究的适配。

实现选择将系统指令放在 input 开头的 developer item 中。源码注释指出，某些模型对顶层 instructions 的实际排列方式会使它出现在 input 后面，影响跨轮复用。

因此，Pi 在这里主动调整了系统指令的协议位置。

### 5. 推理等级变化

**有条件。**

`openai-responses-shared.ts:prepareResponsesPrompt` 和 `anthropic-messages.ts` 中可以看到针对思考等级变化的特殊处理。

对于支持历史中配置更新的模型，可以固定请求级别的初始配置，将后续变化表示为配置更新或历史标记。

这样，用户在会话中调整推理强度时，能够减少重新构造请求最前端配置的需要。

不支持相应协议能力时，仍要使用普通顶层参数。

### 6. Compact 请求

**有，明确采用一次性摘要请求策略。**

`core/compaction/compaction.ts:614–632` 的 `completeSummarization` 明确设置：

```ts
cacheRetention: "none"
```

源码注释直接解释了意图，避免为一次性摘要请求创建不必要的缓存。

如果调用方提供了原会话的路由信息，可以继续使用相应路由。缺少路由信息的特殊摘要请求可以获得新的路由标识。

这里应区分两件事。

- Pi 有意限制一次性摘要请求的显式缓存写入。
- 服务端是否仍能隐式复用某些既有前缀，取决于具体协议和供应商。

压缩本身会改变主会话的历史开头。压缩检查点中保存完整系统状态，有助于使新窗口重新获得确定的前缀。

### 7. 主动维持缓存

**有，而且具备成本决策机制。**

依据：

- `core/cache-warmer.ts`
- `core/settings-defaults.ts:66`
- `packages/ai/src/cache-warming.ts`

当前源码默认设置包含：

```ts
cacheWarming: "idle"
```

`CacheWarmer` 保留最近一次真实请求的上下文和请求选项。

只有满足相应条件时才会继续，例如：

- 模型提供了可用的缓存寿命信息。
- 请求能够安全复现。
- 会话及模型仍与原请求对应。
- 当前缓存续期模式允许。
- 没有超过续期安全时限。
- 成本评估值得发送续期请求。

调度时间大致为：

```text
min(缓存寿命 × 90%, 缓存寿命 − 10 秒)
```

核心经济判断为：

```text
预期节省 = 用户继续使用的概率 × 缓存失效成本 − 本次续期成本
```

源码中的默认策略还包括：

| 项目 | 取值 |
|---|---:|
| 空闲阶段继续使用的估计概率 | 0.15 |
| 最低预期节省 | 0.05 美元 |
| 空闲续期安全时限 | 30 分钟 |
| 总续期安全时限 | 1 小时 |
| 续期请求的最大输出量 | 1 token |

续期请求禁用不必要的重试及 continuation，扩展也可以修改续期决策。

某些无法可靠重放的模型设置会被排除。

这说明 Pi 已经把 prompt cache 当成一个需要计算经济收益、维护生命周期的运行时资源。

### 8. 汇总

| 操作 | 缓存处理 |
|---|---|
| 新会话 | 稳定 section 顺序，按路径去重加载指令 |
| 用户新输入 | 追加历史，系统内容无变化时不重复写入 |
| 工具结果 | 追加消息，更新适配器支持的末尾缓存断点 |
| 新增工具 | 保留工具顺序，支持时使用历史增量声明 |
| 删除或修改工具 | 按协议能力重新建立必要范围内的工具基线 |
| Skills 变化 | 可以形成独立 section 更新 |
| 系统指令变化 | 可以形成 section 差异消息 |
| Compact | 保存当前系统状态，一次性摘要关闭显式缓存保留 |
| Resume | 恢复分支系统状态、工具集合和已有消息 |
| 空闲 | 在条件允许时主动重放请求维持缓存 |

## 没查清的点

- 不同模型提供商对中途 system 和工具声明到底如何参与内部序列化，无法从 Pi 客户端独立确认。
- 部分扩展能够修改最终请求，通用缓存策略无法约束所有第三方扩展。
- 缓存续期的实际经济收益、用户继续使用概率是否适合个人工作负载，需要真实调用数据验证。
- 没有实测工具占位符在各个具体模型版本上的实际命中收益。
- `cacheRetention: "none"` 在不同兼容服务中对隐式缓存读取的影响存在差异。

建议重点继续阅读 `packages/coding-agent/test/system-prompt-updates.test.ts` 和 `cache-warmer.test.ts`。这两组测试能够帮助理解 Pi 认为哪些行为必须保持稳定。

---

# Codex 上下文与提示词缓存

## 依据

- 本地仓库 `~/harness-study/repos/codex`
- 提交 `2c3aa99b28a4`，2026-12-26
- `codex-rs/Cargo.toml` 中工作区版本为占位版本 `0.0.0`，以下以提交标识为准。

后文以 `core/` 简写 `codex-rs/core/src/`。

| 源码路径 | 关键符号及用途 |
|---|---|
| `core/session/mod.rs` | `prepare_initial_context`、`record_step_context`、`top_level_instructions` |
| `core/session/world_state.rs` | `build_world_state_for_step`、`current_window_uses_incremental_tools` |
| `core/session/turn.rs` | `build_prompt`、`built_tools` |
| `core/session/turn_recording.rs` | `run_hooks_and_record_input_entries` |
| `core/context_manager/history.rs` | `ContextManager`、`for_prompt`、`for_prompt_annotated` |
| `core/context_manager/updates.rs` | `merge_world_state_updates` |
| `core/context_manager/normalize.rs` | 工具调用配对、媒体处理、确定性合成消息 |
| `core/agents_md.rs` | `load_project_instructions`、`agents_md_paths` |
| `core/context/world_state/` | 模型、环境、权限、工具、项目指令等状态 |
| `core/client.rs` | `build_responses_request_base`、`get_incremental_items` |
| `core/compact.rs` | `build_compacted_history`、`assemble_compaction_history` |
| `core/compact_remote_v2.rs` | `build_v2_compacted_history` |
| `core/session/rollout_reconstruction.rs` | `reconstruct_history_from_rollout` |
| `core/session/startup_prewarm.rs` | `schedule_startup_prewarm` |
| `codex-rs/ext/skills/src/` | 技能目录、技能加载、目录变化 |
| `codex-rs/ext/memories/src/` | 记忆系统的提示词接入 |

Codex 的上下文构建在八个对象中属于较复杂的一类。其核心思想是维护一个有历史、有检查点、可以计算差异的运行状态，再选择适当的时机把这些状态变化告诉模型。

## 上下文构成与顺序

### 1. 最终请求的基本组成

从 `core/session/turn.rs:build_prompt` 和 `core/client.rs:build_responses_request_base` 向下追踪，主要组成包括：

```text
模型、推理配置、输出格式等请求参数

工具声明
  常规请求级 tools
  或历史中的 AdditionalTools 等声明

input
  基础模型指令
  开始窗口时的上下文
  developer 指令
  用户级项目指令
  环境上下文
  用户真实输入
  assistant 输出及推理记录
  工具调用和结果
  后续系统状态更新
  后续用户消息
  压缩检查点或摘要
```

这些部分会根据所使用的 Responses 路径、模型能力、功能开关发生变化。

### 2. 基础模型指令

`core/session/mod.rs:1150` 附近确定基础指令的优先级。

```text
配置明确指定的 base_instructions
→ 恢复或继承的会话已有基础指令
→ 当前模型对应的内置指令模板
```

内置模板渲染入口为：

`codex-rs/prompts/src/model_instructions.rs:render_model_instructions`

这里非常重要的是基础指令在最终请求中的位置。

`core/client.rs:1411–1490` 对基础指令进行如下操作：

1. 创建 `BaseInstructionsFragment`。
2. 使用内容派生的稳定标识。
3. 插入请求 `input` 的最前部。

`core/context/base_instructions.rs` 中的 role 明确为 `developer`。

因此，这条 Codex 主路径中，基础指令可以直接成为第一条 developer 输入。

在启用 Responses Lite 等特殊请求形式时，还可能先加入一个携带工具定义的 developer `AdditionalTools` 项目，然后才加入基础指令。

常规 `tools` 字段、历史增量工具模式、Responses Lite 的工具声明路径需要分别理解。

### 3. 初始 WorldState

`core/session/world_state.rs:build_world_state_for_step` 从会话和当前 step 收集状态。

覆盖范围包括：

- 会话及相关执行状态。
- 顶层工具声明状态。
- 当前模型及模型变化。
- 预算和上下文窗口提示。
- 实时交互相关状态。
- AGENTS.md 及用户指令。
- 权限、沙箱、审批设置。
- 协作模式和持续性模式。
- 当前执行环境。
- 应用、插件及延迟发现工具。
- skills 等扩展提供的状态。
- 多代理角色和管理型指令。

这些状态的注册顺序并不完全等于最终消息顺序。

实际组装由 `core/session/mod.rs:prepare_initial_context`，约 5997–6278 行，以及 `core/context_manager/updates.rs` 完成。

### 4. 初始消息排列

将具体功能开关省略后，可得到如下逻辑结构。

```text
前缀型状态更新
  可能包含增量工具模式下的声明或基础指令

developer 消息
  模型切换说明
  developer instructions
  权限和审批策略
  协作模式
  Skills 目录
  记忆使用说明
  其他扩展提供的 developer 内容

可选的上下文窗口提示

具有独立消息边界的内容
  多代理角色等

user 上下文消息
  AGENTS.md
  用户级指令
  环境信息

其他独立的管理型 developer 指令

真实用户输入
```

并非这些内容每次都存在，也并非全部合并为一条大消息。

`split_prefix_updates` 会分离必须靠前的内容，其他更新根据 role、placement、独立消息要求进行排列。

当本次真实输入还携带额外提交上下文时，`record_step_context` 可以延迟写入 AGENTS.md、环境等用户级上下文，使其出现在相应提交内容之后、真实用户输入之前。

### 5. 工具声明有独立的上下文管理

`core/session/turn.rs:2528` 附近的 `built_tools` 结合：

- 内置工具。
- 当前权限允许的能力。
- MCP 工具。
- 动态工具。
- 插件工具。
- Code Mode 工具。
- 模型支持的原生工具。

最终可以形成不同的提供方式。

| 方式 | 模型看到的内容 |
|---|---|
| 常规请求级工具 | 独立的工具定义列表 |
| 延迟发现工具 | 工具发现接口、可发现工具信息及后续加载结果 |
| 增量工具 | 历史中的工具声明与更新 |
| Code Mode | 执行入口和可在代码环境中使用的工具信息 |

`codex-rs/tools/src/code_mode.rs` 中还可以看到对工具名称的排序处理。

工具集合的稳定性是 Codex 中独立于对话文本的一项重要工作。

## 初始化写入

### 1. 建立会话元数据

Codex 首先区分：

- 新会话。
- Resume。
- Fork。
- 清空后重新开始的历史。

`core/session/mod.rs` 会结合这些状态确定基础指令、动态工具、禁用插件、已有会话设置等。

基础指令还具有来源信息，例如来自模型模板还是配置覆盖。这些信息可以随会话保存，为恢复和后续迁移提供依据。

### 2. 加载 AGENTS.md

全局指令加载入口为：

`codex-rs/codex-home/src/instructions/mod.rs:load_from_codex_home`

主要优先级为：

```text
全局 AGENTS.override.md
→ 全局 AGENTS.md
```

项目级加载由 `core/agents_md.rs` 完成。

主要函数包括：

- `load_project_instructions`
- `agents_md_paths`
- `candidate_filenames`

项目级大体顺序为：

```text
项目根目录
→ 根目录下的相关子目录
→ 当前工作目录
```

每个目录优先采用：

```text
AGENTS.override.md
AGENTS.md
配置指定的备用文件名
```

源码还明确处理了：

- 未受信任项目。
- `project_doc_max_bytes` 总预算。
- 多执行环境共享剩余预算。
- 禁用项目文档加载。
- 文件过大时的提示。

特别值得注意的是角色。

`core/context/user_instructions.rs` 将用户指令组织为 user 上下文。

因此，项目文件提供的内容与 developer 基础指令处于不同的消息角色中。

### 3. Skills

主要路径：

- `codex-rs/ext/skills/src/prompt_catalog/world_state.rs`
- `codex-rs/ext/skills/src/fragments.rs`
- `codex-rs/ext/skills/src/invocation.rs`
- `codex-rs/ext/skills/src/preparation.rs`

Skills 有两类不同内容。

第一类是 `AvailableSkillsInstructions`，构建可用技能目录，使用 developer 角色。

第二类是 `SkillInstructions`，当实际调用技能时，把具体技能指令引入上下文，使用 user 角色。

Skills 目录本身能够作为 WorldState 的组成部分，具有初始渲染、变化判断和更新逻辑。

这样可以减少每轮把全部技能正文重复放入请求开头的需要。

### 4. Memory

相关代码位于：

- `codex-rs/ext/memories/src/extension.rs`
- `codex-rs/ext/memories/src/prompts.rs`

例如 `build_memory_tool_developer_instructions` 可以向模型提供记忆使用方式、读取规则及受限制的摘要信息。

具体内容取决于相关功能是否启用、当前会话是否允许相应操作、是否存在可用记忆资源。

不能将整个记忆数据库等同于每轮都会发送的上下文。

### 5. 工具、MCP 与权限

工具状态主要由当前真实执行能力生成。

`core/context/world_state/tools.rs` 管理可发现工具状态，`core/context/world_state/top_level_tools.rs` 管理增量顶层工具声明。

不同能力路径会使用工具名称、命名空间、描述、参数 schema、摘要以及预算等信息。

沙箱、审批和协作模式等则通过相应 WorldState 内容进入 developer 上下文。

### 6. 初始化是否立刻写入所有消息

Codex 的初始化也具有延迟组装特征。

创建线程时，可以先确定会话元数据和基础配置。真正准备 step 时，才结合当前模型、工具、权限、环境、提交内容生成初始上下文。

此外，启动预热功能可能提前准备部分请求内容。

因此，读取 rollout 文件时，需要分清线程创建记录、TurnContext、模型可见输入和预热请求。

## 后续操作如何改上下文

### 1. 用户消息进入会话

`core/session/turn_recording.rs:run_hooks_and_record_input_entries` 负责输入相关钩子及记录工作。

可以涉及：

- 用户实际输入。
- 图片等附件。
- 显式技能调用。
- 提交钩子的额外上下文。
- 当前环境及项目指令更新。
- 在执行过程中到来的后续用户输入。

其中一些内容会被转换为独立的上下文消息，然后再加入真实用户输入。

Codex 会保留这些消息的来源和语义信息，供后续压缩、撤销、恢复与统计使用。

### 2. 每轮重新观察环境并计算差异

Codex 一个很重要的特点是，每个 step 都可以构造当前的 WorldState，再与此前已经告诉模型的状态比较。

例如：

| 状态 | 没有变化 | 发生变化 |
|---|---|---|
| AGENTS.md | 不需要重新注入 | 追加新的说明、替换或失效提示 |
| 当前目录 | 沿用已有上下文 | 注入环境变化 |
| 权限 | 沿用已知权限 | 注入权限更新 |
| 工具目录 | 沿用先前声明 | 注入增加、变化或撤销信息 |
| Skills 目录 | 沿用已有目录 | 更新目录相关内容 |
| 模型 | 沿用已有状态 | 必要时加入切换说明 |

`core/context/world_state/agents_md.rs:AgentsMdState::render_diff` 是研究这套设计的一个好入口。

系统维护了模型已经见过什么的参考状态。`reference_context_item`、`TurnContext` 和 WorldState 快照参与这个过程。

这些参考数据主要用于计算未来差异，不能简单理解为每次都将所有内部状态序列化给模型。

### 3. Assistant、工具调用和工具结果

`core/context_manager/history.rs` 在记录和请求投影过程中管理不同类型的 `ResponseItem`。

包括：

- 普通 assistant 消息。
- 推理相关项目。
- Function call。
- Function call output。
- 自定义工具调用及输出。
- 模型协议支持的其他项目。

工具结果会受到当前模型相关的截断和可见性规则影响。

Codex 可以在更完整的会话记录中保存信息，同时在模型请求历史中使用受限版本。

`core/context_manager/normalize.rs` 会在发出请求前检查：

- 缺少结果的工具调用。
- 缺少对应调用的孤立结果。
- 当前模型不支持的媒体。
- 必须合成的工具结果。
- 历史格式兼容性。

这一层非常影响缓存稳定性。相同的历史如果每次得到不同的修复结果，后续请求的公共前缀就会缩短。

### 4. 系统提醒和中途注入

`core/session/time_reminder.rs:maybe_record_current_time_reminder` 处理条件性的当前时间提醒。

在相应功能启用时，时间、预算或运行状态可以通过独立 developer 内容进入历史。

设计重点在于：

- 按条件决定是否需要提醒。
- 记录此前已经发送过的提醒。
- 避免每次模型请求都重复加入相同信息。
- 将变化放在对话运行到当前位置时表达。

类似方法也用于协作模式、权限、模型状态和部分扩展上下文。

### 5. 推理等级调整

`core/session/reasoning_effort.rs` 的几个关键函数：

- `active_reasoning_effort_pin`
- `record_reasoning_effort_override`
- `reasoning_effort_for_request`

对于支持相关功能的模型，Codex 可以固定请求级推理配置，并借助可信的 `ConfigurationUpdate` 项目表达中途变化。

成功压缩、开始新的上下文窗口等动作可以结束此前的固定状态。

对于不支持这种机制的模型，则使用普通推理参数更新。

### 6. Compact

Codex 当前至少需要区分本地摘要、远程压缩和异步压缩三类路径。

#### 6.1 本地压缩

依据 `core/compact.rs`。

简化过程：

```text
取得当前模型可见历史
→ 构造摘要请求
→ 生成摘要
→ 保留符合预算的用户原始内容和固定项目
→ 加入 CompactionSummary
→ 重新创建当前窗口的初始上下文
→ 安装替代历史
```

`build_compacted_history_with_limit` 从历史中选取需要保留的内容，并处理用户消息预算、已固定的项目、媒体或其他需要转换的内容。

一个比较特别的部分是 `insert_initial_context_before_last_real_user_or_summary`。

它会将重建后的初始上下文插入最后一条真实用户输入之前。如果找不到合适的真实用户输入，就考虑摘要的位置。

而必须处于开头的 prefix 项目则单独放在最前。

因此，压缩之后可能呈现：

```text
新的固定前缀
保留的早期用户内容
重新计算的初始上下文
保留的最后真实用户内容
摘要
后续消息
```

实际排列取决于保留项目和摘要的位置。

#### 6.2 远程压缩

`core/compact_remote_v2.rs:build_v2_compacted_history` 及 `core/compact_remote_v2_attempt.rs` 处理另一类压缩路径。

可能保留或处理：

- 受预算控制的客户端项目。
- 必须继续存在的活动上下文。
- 最近的媒体内容。
- 未消费的相关消息。
- 服务端提供的原生压缩结果。
- 重建后的系统和工具状态。

原生检查点可能包含客户端无法直接展开的表示。

这里不能假定远程压缩只会得到一段普通自然语言摘要。

#### 6.3 异步压缩

`core/session/async_compaction.rs` 与 `core/session/compaction_replacement.rs` 中可以看到针对运行中历史的压缩处理。

大致逻辑是：

```text
历史前段 A
→ 后台开始压缩 A

与此同时
→ 主会话继续追加 B

压缩完成
→ 检查 A 是否仍然有效
→ 安装压缩后的 A'
→ 保留兼容的新增后缀 B
```

安装前需要验证会话及历史的相关状态，避免后台压缩结果覆盖已经发生变化的上下文。

### 7. Resume、Fork 和回滚

主要实现位于：

`core/session/rollout_reconstruction.rs:reconstruct_history_from_rollout`

Codex 根据 rollout 中保留下来的有效片段重建会话，处理：

- 历史消息。
- 最近仍然有效的压缩检查点。
- 回滚操作。
- 后续追加的消息。
- 状态参考点。
- 已保存的会话设置。
- 工具及相关运行基线。

如果原有状态参考点已经不存在，可能需要在下一次 step 中重新建立相应上下文。

## 提示词缓存相关处理

### 1. 将基础指令放在稳定的 input 前部

**有，明确实现。**

依据：

- `core/client.rs:1440–1490`
- `core/context/base_instructions.rs`
- `core/session/mod.rs:top_level_instructions`

基础指令使用 developer item，并具有基于内容生成的标识。

如果每次请求都为完全相同的基础指令创建随机、可见的消息标识，可能影响请求结构一致性。当前代码对这些初始项目采用内容派生标识。

在增量工具窗口中，基础指令和工具声明可以已经存在于历史中，`top_level_instructions` 会避免再次生成重复的基础指令。

### 2. WorldState 的增量更新

**有，核心设计。**

每次请求都会面临一个问题。

假设第一轮已经告诉模型当前目录、权限、AGENTS.md 和技能目录。第二轮需要让模型知道最新状态，但这些信息绝大部分没有变化。

Codex 的处理可以抽象为：

```text
第一次请求
[基础指令] [项目指令 A] [环境 B] [用户输入]

第二次请求
[基础指令] [项目指令 A] [环境 B] [已有历史] [用户输入]

目录变更后
[基础指令] [项目指令 A] [环境 B] [已有历史] [环境更新 C] [用户输入]
```

优点是此前已经处理过的内容能够继续构成公共前缀。

需要强调，具体 WorldState 类型各自有变化判断和放置策略，一些必须重新建立的状态仍可能影响前部内容。

### 3. 增量工具声明

**有条件，源码中的专门机制。**

`core/session/world_state.rs:124` 的 `current_window_uses_incremental_tools` 体现了一个关键设计。

- 功能没有启用时，使用普通工具路径。
- 新窗口没有现有历史时，根据当前功能配置决定。
- 已存在的窗口根据历史中是否已经包含工具声明来决定。

它尽量让同一个上下文窗口持续采用既有的工具表示方式。

在 `core/context/world_state/top_level_tools.rs` 中可以看到：

- 对单个工具定义计算摘要。
- 对命名空间及其成员进行独立比较。
- 记录已经撤销的工具或命名空间。
- 比较此前声明和当前定义。
- 只为变化的声明构建更新。
- 在定义符合条件时处理重新启用。
- 针对部分 Code Mode 目录进行更细粒度的更新。

这使增加或删除 MCP 工具时，有可能避免重发完全不同的顶层工具集合。

对于普通 `tools` 路径，工具集合发生变化仍然会产生相应缓存风险。

### 4. 确定性的历史修复

**有，源码直接说明缓存动机。**

`core/context_manager/normalize.rs` 中的 `synthetic_output_id` 是一个很有学习价值的小函数。

有些会话在工具尚未返回结果时中断。恢复会话后，为了保证模型请求合法，需要合成工具结果。

如果每次 resume 都给该结果生成一个新的随机标识，即使人类可见的文本完全一样，重新投影的历史也可能发生变化。

Codex 为这类合成项目使用确定性标识。源码注释明确提到了跨 resume 保存缓存的需求。

### 5. Prompt cache key

**有，明确实现。**

相关位置：

- `core/thread_manager.rs:PromptCacheKey`
- `core/client.rs:884–914`
- `core/client.rs:1564`
- `codex-rs/core/tests/suite/prompt_cache_key.rs`

策略包括：

| 策略 | 含义 |
|---|---|
| `SessionDerived` | 根据会话及相应运行来源派生缓存标识 |
| `Custom` | 由调用方提供自定义缓存标识 |
| `Omit` | 不提供该标识 |

默认使用会话派生策略。

具体派生还考虑：

- 显式会话覆盖。
- 内部子任务的来源。
- 父线程。
- 当前会话标识。

代码还区分了真实会话身份和请求缓存路由使用的会话相关信息。

这对内部任务、分支及父子线程的缓存亲和性具有意义。

### 6. 缓存有效期

**有条件。**

`codex-rs/protocol/src/turn_input.rs:333` 定义的 `PromptCacheTtl` 包含 `30m` 和 `12h` 等枚举值。

`core/client.rs` 在相应参数存在时构建 `prompt_cache_options.ttl`。

这里发现的是客户端具有设置这些参数的能力。当前源码没有证明所有普通交互请求都会启用同一个有效期。

未发现其主 Responses 路径普遍使用 Anthropic 风格的内容块 `cache_control` 断点。

### 7. WebSocket 增量请求

**有，但需要单独理解。**

`core/client.rs:2030` 附近的 `get_incremental_items` 负责判断能否仅发送新增加的输入。

它会检查：

- 模型。
- 工具。
- 推理配置。
- 输出格式。
- 服务等级。
- 缓存标识与缓存选项。
- 其他可能影响请求语义的参数。
- 前一次输入和已返回项目是否与当前历史前缀兼容。

兼容时可使用：

```text
previous_response_id
+
新增的 input 项目
```

不兼容时发送完整请求。

这个机制首先减少网络传输和请求重复表达。服务端是否同时复用了具体模型计算缓存，还需要结合供应商协议和使用量数据确认。

### 8. 启动与恢复预热

**有条件。**

`core/session/startup_prewarm.rs` 支持启动及空闲线程恢复时的后台预热流程。

可以涉及：

- 提前建立 WebSocket 连接。
- 提前完成相关请求准备。
- 准备基础提示词。
- 在相应条件下准备包含历史的请求。
- 使用 `generate=false` 等模式进行预热。

代码考虑了用户真实请求很快到来时，如何接管或结束预热工作。

这个机制与 Pi 定期复制原请求维持缓存的实现具有不同的生命周期。

Codex 此处主要关注启动、恢复、连接及请求准备过程。未发现主循环中一个和 Pi 成本决策续期机制完全对应的统一定时器。

### 9. 推理配置变化

**有条件。**

固定原始 reasoning effort，再以历史中的 `ConfigurationUpdate` 表达后续改变，可以避免修改已经缓存的请求级配置。

配置更新还存在合并和兼容性处理。压缩之后可以开始新的固定周期。

### 10. 压缩时复用前缀

**有条件。**

`core/compact_remote_v2_attempt.rs:220–244` 中可见针对工具、输出格式和缓存参数的处理。

源码注释明确提及保留已经缓存的输出格式前缀，并针对已知旧式压缩模型使用例外。

本地压缩也会依据当前历史和基础指令构造摘要请求，并传递相应缓存寿命设置。

但不能由此推断每一种本地摘要都完整复用了主请求的全部 tools、参数和历史。

### 11. 汇总

| 操作 | 缓存处理 |
|---|---|
| 新会话 | 固定基础指令，建立初始状态和声明基线 |
| 新用户输入 | 追加真实输入，按需添加状态差异 |
| 工具结果 | 追加并规范化，确定性修复历史 |
| MCP 变化 | 支持增量工具定义、命名空间差异及撤销 |
| 项目指令变化 | WorldState 生成增量内容 |
| 系统提醒 | 独立注入，按已发送状态决定是否重复 |
| 推理强度变化 | 支持时采用配置更新项目 |
| Compact | 重建确定的新窗口，部分压缩请求保留原请求参数 |
| Resume | 恢复历史、检查点和状态参考点 |
| 请求路由 | 会话派生缓存标识、可选有效期 |
| 网络发送 | 兼容时使用增量请求 |
| 启动 | 可进行连接及请求预热 |

## 没查清的点

- 部分功能受服务端模型目录、功能开关和运行模式控制，本地源码不能证明所有用户都已经启用增量工具或推理更新。
- 远程原生压缩结果内部的具体信息组织不可见。
- WebSocket 续接、服务端会话状态、实际模型 KV cache 三者之间的精确对应关系无法单靠客户端确定。
- 缓存标识和 TTL 的实际路由效果需要真实请求统计。
- Codex 扩展体系较大，个别管理型环境可能加入额外 developer 指令，最终请求需要结合相应部署观察。

---

# dsh / DeepSeek Harness 上下文与提示词缓存

## 依据

- 本地仓库 `~/harness-study/repos/deepseek-harness`
- 提交 `a27af8b2726e`，2026-12-26
- 本地对应标签 `dsh-v0.4.0-rc.1`

以下路径相对于仓库的 `packages/` 目录。

| 源码路径 | 关键符号及用途 |
|---|---|
| `bundle/base/cordis.patch.yml` | 基本插件组合与默认配置 |
| `core/agent-loop/src/agent.ts` | `ReactLoopAgent.preStep`、`step`、`buildRequest` |
| `core/agent-loop/src/runtime-context.ts` | `RuntimeContextProjection.project` |
| `core/system-prompt/src/index.ts` | `SystemPrompt.assemble`、`SECTION_ORDERS`、`CONTEXT_ORDERS` |
| `core/system-prompt/src/admission.ts` | `assembleSystemAdmission` |
| `core/system-prompt/src/projection.ts` | 已发送系统指令状态及重建 |
| `core/session-store/src/surface.ts` | `foldSurface`，生成有效上下文 |
| `core/session-store/src/index.ts` | `deriveMessages` |
| `core/session/src/surface.ts` | `deriveEventMessage` |
| `context/agent-instructions/src/` | AGENTS.md 发现、作用域和动态注入 |
| `skill/tool-skill/src/index.ts` | 技能目录、技能调用 |
| `llm/llm/src/content.ts` | `projectToolUpdates`、`rebaseAdditionOnlyHistory` |
| `llm/llm-deepseek/src/serialize.ts` | `serialize`，DeepSeek 模型请求转换 |
| `compaction/compaction-basic/src/` | 压缩配置、选区、摘要请求和检查点 |

dsh 最突出的设计是将**系统指令、动态运行上下文、会话事件、模型可见消息、协议转换**分别交给不同模块处理。

不少功能由 Cordis 插件组合决定，因此下面将基础 bundle 和具体模型适配器分别说明。

## 上下文构成与顺序

### 1. 系统提示词使用可排序的 section

`core/system-prompt/src/index.ts:192` 定义了 `SECTION_ORDERS`。

从这里可以直接看出设计者希望哪些内容靠前、哪些内容靠后。

| 顺序值 | 类型 |
|---:|---|
| -1000 | Harness 身份 |
| 0 | 部署场景的人格和身份前缀 |
| 100 | 进度更新等行为规范 |
| 500 | 计划模式规则 |
| 600 | 团队协作规则 |
| 800 | PTC 相关指令 |
| 900 | 文件引用规则 |
| 1000–1700 | Shell、读取、写入、编辑、搜索、后台任务等工具指南 |
| 2000–2500 | 网络、LSP、会话查询、目标、调度等能力 |
| 2800–3000 | 子代理、报告、计算机操作等指南 |
| 3100 | MCP 服务说明 |
| 5000 | 工具 SDK 说明 |
| 9000 | 交付文件相关指令 |
| 10000–10200 | Harness 源码、Web 表面及部署场景后缀 |

`SystemPrompt.assemble`，约 727 行附近，负责：

- 合并全局和作用域变量。
- 计算哪些 section 当前有效。
- 应用插件与组装钩子。
- 渲染系统指令。
- 生成运行上下文。
- 整理最终工具声明。

相同顺序值下还会采用确定性的名称比较，避免随机的插件注册时序改变最终提示排列。

### 2. 动态运行上下文单独组织

`CONTEXT_ORDERS` 定义了另一条顺序。

| 顺序值 | 动态上下文 |
|---:|---|
| 100 | 当前工作目录 |
| 101 | 执行主机信息 |
| 105 | 其他工作目录 |
| 110 | 沙箱策略 |
| 115 | 审批策略 |
| 120 | 子代理委派信息 |
| 200 | 特定进程相关源码路径 |
| 210 | Web 服务相关位置 |
| 220 | 插件 CLI 等运行信息 |

这里的源码注释非常明确。进程相关的本地路径和服务端点需要放在缓存的系统提示词之外。

因此，dsh 将相对稳定的行为规范与变化较多的运行信息分开管理。

### 3. 典型首次请求中的消息顺序

结合 `ReactLoopAgent.preStep`、`step` 以及 `agent-instructions` 插件，可得到一个典型的基础流程。

```text
system
  当前系统提示词

user
  真实用户输入

user
  项目指令、AGENTS.md 等上下文

user
  运行环境 system-reminder

user
  条件性的技能目录、时间、其他插件上下文

assistant
  输出及工具调用

tool
  工具结果
```

技能目录、时间等插件上下文的相对位置还受插件组合和 waterfall 钩子的影响。

这里有一个非常值得注意的顺序。

`context/agent-instructions/src/index.ts:491–516` 中专门规定了项目指令插入的位置。

它位于本次已经收取的输入之后、驱动层追加的运行上下文之前。

因此，dsh 的项目指令不必全部进入请求最开头的 system。

### 4. 会话事件与模型可见消息分离

dsh 在这一层采用了明显的事件记录设计。

可能出现的事件包括：

```text
turn/start
step/start
system/message
user/message
request/header
request/context
assistant/message
assistant/attempt
tool/result
step/end
turn/end
```

还有压缩、模型选择、工具变化等其他相关事件。

`core/session-store/src/surface.ts:foldSurface` 根据事件对当前有效上下文的操作生成可见范围。

常见操作包括：

- 在末尾追加内容。
- 替换某段已经存在的有效历史。
- 保留原始事件记录，同时改变模型可见的消息范围。

`deriveMessages()` 负责将当前有效范围转换成请求消息。

例如，失败的模型请求尝试可以被记录为事件，供调试或恢复使用，但不会自动全部变成下一次模型调用的正式 assistant 历史。

### 5. DeepSeek 原生协议转换顺序

`llm/llm-deepseek/src/serialize.ts:58–167` 中的 `serialize` 进一步转换上述消息。

主要包括：

- 将请求级 system 与历史开头的系统指令合并。
- 将工具结果转换为 user 消息中的 `tool_result` 块。
- 按协议要求组织相邻同角色内容。
- 将工具变更对应的 developer 内容转为 system 中的工具引用。
- 对图片及文件引用做协议转换。
- 在适当的位置发送中途系统更新。

比较特殊的是中途 system 更新。

harness 内部可能记录为：

```text
system 更新
user 本轮输入
```

原生 Messages 适配器会根据协议要求将更新放到对应的 user 或 tool-result turn 之后、下一条 assistant 之前。

实际协议可能呈现：

```text
user 本轮输入
system 更新
assistant
```

如果模型不支持历史中的 system 更新，适配器则需要将相应内容折回请求开头的系统指令。

这一层直接决定了 dsh 的增量系统指令是否能真正保住模型请求前缀。

## 初始化写入

### 1. 由插件组合确定能力

`bundle/base/cordis.patch.yml` 中可以看到基础部署启用的模块。

包括：

- agent instructions。
- Skills 及文件系统技能服务。
- Skill 工具。
- 基础压缩插件。
- 手工 compact 命令。
- 子代理及团队功能。
- 基础工具。
- 原生工具注册。
- 系统提示词服务。
- Agent 循环和相关执行能力。

基础配置中原生工具注册已经启用，PTC 工具注册插件处于禁用状态。

其他应用 bundle 和 preset 可以覆盖这些选择，例如：

- `bundle/headless/`
- `bundle/web-app/`
- `bundle/sdk-preset/`

因此，不能仅凭一个插件存在于仓库中，就认定所有 dsh 部署都会发送它的指令。

### 2. 建立系统指令及会话状态

首次进入 step 前，`ReactLoopAgent.preStep` 执行如下工作。

```text
从 inbox 领取本轮输入
→ 取得当前模型选择
→ 捕获当前工具状态
→ SystemPrompt.assemble
→ 运行 agent/pre-step 插件链
→ 形成进入本 step 的消息及系统状态
```

系统提示词层会维护已发送 section 的状态，并为完整系统指令预留头部位置。

`step` 进行真正请求准备后，才把需要加入会话的 system 更新、用户输入和运行上下文正式记录到 session 中。

### 3. 加载项目指令

主要阅读：

- `context/agent-instructions/src/config.ts`
- `context/agent-instructions/src/files.ts`
- `context/agent-instructions/src/index.ts`

全局指令来源包括：

```text
.dsh/AGENTS.md
.agents/AGENTS.md
```

在具有多个执行主机的环境中，还可能涉及相应主机的 home 目录和共享 agent 目录。

项目级指令按作用域从根目录向当前目录逐层查找。

默认候选文件包含：

```text
AGENTS.md
CLAUDE.md
```

还有本地扩展候选：

```text
AGENTS.local.md
CLAUDE.local.md
```

具体是否启用对应本地路径由配置决定。

基础 bundle 的 `maxBytes` 为 65,536。

相关插件还会维护用户已经看见哪些指令、当前访问文件涉及哪些目录、哪些说明仍然适用。

### 4. Skills

`skill/skill-filesystem/src/index.ts` 负责发现技能资源，可以涉及：

- Harness home。
- 共享 skills 目录。
- 项目技能。
- 内置技能。
- 配置额外指定的技能来源。

`skill/tool-skill/src/index.ts:218、250–285` 负责向会话暴露技能目录及调用能力。

目录与具体技能正文分开处理，并可通过目录摘要判断是否需要再次通知模型。

### 5. 时间和运行环境

`core/agent-loop/src/runtime-context.ts` 投影运行时上下文。

其中 `RuntimeContextProjection.project` 接收已经渲染好的各个运行 section，再决定是否需要形成新的用户级上下文消息。

`context/time-context/src/index.ts` 另有时间上下文插件，其配置中可以看到默认的 600,000 毫秒间隔等逻辑。

时间插件的存在及配置取决于实际 bundle，不能将它当作所有 dsh 请求的固定组成部分。

### 6. 初次请求的工具及请求头快照

`core/agent-loop/src/agent.ts:661` 的 `buildRequest` 构建 `canonicalHeader`。

其中包含：

- 生效的模型调用配置。
- 适配器默认参数。
- 本次工具声明。
- 用于比较后续请求的相关数据。

首次请求会记录 `request/header`，并标记初始或恢复等原因。

`request/context` 还保存供应商、模型、上下文长度及系统更新能力等相关信息。

这些记录用于之后恢复、比较、调试。模型最终收到的是从中提取的请求配置与可见消息。

## 后续操作如何改上下文

### 1. 用户新消息

每次新用户输入先进入 inbox。

`preStep` 根据当前 turn 和 step 领取需要处理的输入，执行系统指令组装和插件链。

真正的 `step` 再加入：

- 有变化的 system 更新。
- 当前领取的用户消息。
- 插件产生的附加用户上下文。
- 必要的运行上下文更新。

这一设计允许一个 step 同时处理真实用户输入和多个上下文提供者的消息。

### 2. System section 的增量变化

`core/system-prompt/src/admission.ts:87` 的 `assembleSystemAdmission` 是整个 dsh 很值得精读的函数。

它将当前 section 与已经记录的 section 进行比较。

| 情况 | 处理 |
|---|---|
| section 没有变化 | 不产生新的 system 消息 |
| 新增 section | 追加相应指令 |
| 现有 section 文本变化 | 追加替换说明及新内容 |
| section 不再适用 | 追加失效或撤销说明 |
| 仅顺序变化 | 按对应策略重新加入相关 section |
| 完整指令模式发生变化 | 追加整体替代声明 |
| 进入需要重建的状态 | 重新构造系统指令头部 |

其中替换和撤销使用明确的语义说明，告知模型此前指令已失效或已被替代。

这是 dsh 与简单追加新 system 文本之间的关键区别。它需要处理模型仍然能够看见旧指令这一事实。

### 3. 运行环境发生变化

`RuntimeContextProjection.project` 会比较当前运行上下文与已经存在的快照。

如果内容相同，可以省略本次上下文消息。

如果工作目录、执行主机、权限或其他 section 发生变化，则产生新的上下文说明。运行信息被清空时，也有相应的清除或替代语义。

在 resume 后，投影器可以从仍然有效的历史中寻找最近一次运行上下文状态。

### 4. 工具调用和工具结果

当模型成功返回 assistant 内容时，系统记录 `assistant/message`。

遇到工具调用后，工具执行服务生成 `tool/result`。

工具执行还可以产生额外上下文，在接下来的 step 中进入模型请求。

例如，访问一个此前没有涉及的子目录后，可以发现该目录下新的 AGENTS.md，并为之后的模型步骤补充说明。

`context/agent-instructions/src/index.ts` 中的 `stepTouches` 和相关 inbox 同步机制就用于处理这一类情况。

它会观察当前步骤访问过的路径，并决定是否需要在下一步通知模型。

### 5. 请求参数和工具目录变化

`buildRequest` 每次重新构造规范化请求头，并与 session 之前的请求头比较。

发生以下情况时可能产生新的 `request/header`：

- 初次请求。
- Resume。
- 模型或请求配置变化。
- 工具定义变化。
- 压缩后开始新的请求序列。
- 显式要求建立新序列。

工具名称发生增加或移除时，还可以创建包含工具更新块的 developer 消息。

需要区分两个层次。

- 完整请求头比较可以发现工具 schema 等内容变化。
- 工具名称层面的增减消息只能表达相应的名称集合变化。

同名工具定义的变化是否能增量表达，还需要看具体工具历史和最终适配器能力。

### 6. 请求重试

`ReactLoopAgent.step` 的实现专门避免每次重试都重复提交同一批用户输入。

第一次尝试时接纳用户消息及相应上下文。

重试时主要重新准备请求，并处理重试过程中压缩导致的系统状态重建。

失败响应可作为 `assistant/attempt` 等事件保留，正常模型历史使用成功接纳的消息。

这对于缓存也有价值。连续失败重试不会自然导致历史中堆满完全重复的用户输入。

### 7. Compact

这是 dsh 中另一个非常值得研究的子系统。

主要源码：

- `compaction/compaction-basic/src/config.ts`
- `compaction/compaction-basic/src/index.ts`
- `compaction/compaction-basic/src/region.ts`
- `compaction/compaction-basic/src/summarizer.ts`
- `compaction/compaction-basic/README.zh.md`

默认配置包含：

| 参数 | 默认值 |
|---|---:|
| 触发比例 | 0.9 |
| 预留空间 | 32,768 |
| `retainTail` | `false` |
| 可选尾部保留比例 | 0.16 |
| 近期内容引用比例 | 0.16 |
| 近期内容引用上限 | 32,768 |

假设模型上下文窗口为 W，默认压力触发点大致为：

```text
floor(min(W × 0.9, W − 32768))
```

实际还会受到模型路由、输出预算及自定义配置影响。

dsh 对保留近期内容提供了两种不同方式。

**第一种，保留原始消息。**

启用 `retainTail` 时，可以按比例或预算保留原始尾部消息，并将边界尽量调整到合适的完整步骤。

**第二种，将近期内容作为引用附在摘要旁边。**

可以把近期用户输入、助手消息、工具调用等整理为文本，放入检查点的近期消息区域。

默认 `retainTail` 为关闭状态，因此不能直接将源码中的 0.16 理解为每次都原样保留 16% 的会话消息。

压缩还需要处理尚未被模型消费的工具结果。相关选区逻辑会尽可能保护这些仍然有用的消息及对应调用。

压缩成功后，检查点通常成为一条用户级消息，内容包括摘要以及条件性的近期引用。

```text
系统指令头部
用户级压缩检查点
可选的原始保留尾部
尚未消费的工具结果及对应调用
后续新增消息
```

原始事件可以继续保留。当前有效 surface 中被选中的历史范围则由检查点取代。

压缩还会触发系统指令重新建立，使此前历史中分散的系统更新可以重新汇总到当前窗口开头。

### 8. Session resume

`session/session-persistence/src/index.ts`、`core/session-store/src/` 和各个上下文投影器共同恢复会话。

恢复时需要处理：

- 已经保存的事件。
- 消息及有效范围。
- 被压缩替换过的历史。
- 最近的系统指令状态。
- 工具声明历史。
- 请求头基线。
- 最近仍然有效的运行上下文。
- 当前实际的插件、模型和工具状态。

恢复后的第一次请求会明确记录 `resume` 类型的请求头原因，并重新比较当前状态。

## 提示词缓存相关处理

### 1. 按稳定程度安排系统指令

**有，明确源码设计。**

`SECTION_ORDERS` 将复用性高的身份、基本行为、工具说明安排在系统指令较前位置。

本地部署特有的内容位于靠后位置。

变化更频繁的进程路径和端点则通过 `CONTEXT_ORDERS` 放到独立的运行上下文。

这是一种非常直接的提示词布局优化。

### 2. 确定性排序

**有。**

系统 section 根据固定顺序值和确定性名称比较进行排序。

工具也具有明确的排序接口。`orderTools` 支持预设排列顺序及未显式列出工具的处理，默认可以按确定性名称顺序排列。

这样可以减少插件注册完成时间、异步初始化顺序等因素带来的前缀变化。

### 3. 持续追加系统指令更新

**有，核心设计。**

`assembleSystemAdmission` 通过比较已发送状态，尽量只在历史后部加入变化。

示例：

```text
请求一
[系统指令 A B C] [用户输入] [历史]

请求二
[系统指令 A B C] [用户输入] [历史]
[原 B 失效，现在采用 D]
[新输入]
```

旧前缀可以继续使用。

当系统选择重建、完整替代模式变化、压缩后重新开始窗口时，则需要接受相应的前缀变化。

### 4. 动态运行上下文差异判断

**有。**

`RuntimeContextProjection.project` 对运行 section 进行结构比较。

- 内容相同，无需重复加入。
- 内容变化，在当前历史位置加入新的快照。
- 旧快照已经被压缩消除时，允许重新建立。
- Resume 时尽量找回仍然有效的历史快照。

项目指令和技能目录也分别具有内容比较、摘要或已发送状态管理。

这减少了完全相同的 system-reminder 在每次推理之前反复出现的情况。

### 5. 工具变化的协议级处理

**有条件。**

主要入口为 `llm/llm/src/content.ts:371` 的 `projectToolUpdates`。

| 模型能力 | 投影策略 |
|---|---|
| 不支持工具更新 | 移除相关 developer 更新，使用请求级当前工具定义 |
| 支持历史工具变化 | 使用工具历史和原生工具变化能力 |
| 只支持新增 | `rebaseAdditionOnlyHistory` 重新处理不能表达的删除等变化 |
| 工具历史不完整 | 回退为当前工具集合，避免无法解释的历史更新 |

当前提交的 `llm/llm-deepseek/src/models.ts:DEFAULT_MODELS` 中可以看到具体差异。

| 模型 | 历史 system 更新 | 工具更新 |
|---|---|---|
| `deepseek-flash` | `in-history` | `addition-only` |
| `deepseek-v4-pro` | 该默认条目未声明 | 该默认条目未声明 |

模型列表服务及其他配置可以覆盖这些默认能力。

因此，对于默认能力描述下的 `deepseek-flash`，dsh 有明确的历史增量利用路径。对另一个默认条目不能直接作同样推断。

另外，原生工具更新可能仍需要在请求工具定义中提供延迟工具 schema，并通过 `tool_reference` 激活。仅仅看到历史中存在增量工具消息，尚不足以证明请求头部所有工具字节始终不变。

### 6. 原生 DeepSeek 请求是否显式设置缓存

**此次未发现统一的显式 `cache_control` 或 `prompt_cache_key` 写入。**

检查的主要位置包括：

- `llm/llm-deepseek/src/serialize.ts`
- `llm/llm-deepseek/src/translate.ts`
- 原生模型能力及请求构建逻辑。

可以找到缓存使用量的读取及上报处理。

读取缓存命中用量说明运行时可以观察供应商返回的信息。它本身不能证明客户端主动设置了缓存断点。

在 `llm/llm-pi-ai/src/adapter.ts` 等其他适配路径中，则可以看到 `cacheRetention` 等选项的传递。

dsh 的缓存行为需要按实际适配器分别判断。

### 7. Compact 主动复用原有提示词前缀

**有，明确实现，是 dsh 最值得借鉴的部分之一。**

`compaction/compaction-basic/src/summarizer.ts:71–74、124–136、164–233` 有直接说明缓存目标的注释。

摘要请求的设计是重放原会话请求的前部，然后在最后增加摘要指令。

```text
普通请求

[原 system]
[原 tools]
[原用户及助手历史]
[工具调用和结果]
```

```text
摘要请求

[原 system]
[原 tools]
[原用户及助手历史]
[工具调用和结果]
[请总结以上内容的用户级指令]
```

实现会尽量维持：

- 已经生效的系统提示词。
- 最近请求的工具 schema。
- 原始历史前缀。
- 原始工具声明历史。
- 当前 session 的路由身份。
- 兼容条件下相同的推理强度。

这样摘要请求有机会直接读取刚刚生成的会话缓存。

若上下文已经溢出，摘要输入必须缩减，则可能：

- 缩短长工具结果。
- 移除部分附件。
- 省略最旧的部分输入。
- 重试更短的摘要来源。

这些路径会牺牲部分完全一致的前缀，以保证压缩可以完成。

### 8. 压缩成功后重新建立系统基线

**有。**

`core/system-prompt/src/projection.ts` 和 `admission.ts` 中存在 `needsRebuild` 等状态。

在历史已经被压缩或需要兼容旧状态时，系统可以：

1. 清理不再适合继续作为独立更新的旧系统内容。
2. 将当前有效指令重新整理为完整系统状态。
3. 重新建立首部。
4. 在新的会话窗口内继续增量更新。

这是一个清晰的缓存生命周期划分。每个窗口内部尽量追加，窗口切换时集中处理必要的重建。

### 9. 汇总

| 操作 | 缓存处理 |
|---|---|
| 新会话 | 固定 section 顺序，分离动态运行环境 |
| 用户输入 | 追加 inbox 中的消息 |
| 工具结果 | 追加结果及下一步必要上下文 |
| 项目目录变化 | 根据已发送指令和访问路径补充说明 |
| 系统变化 | section 级追加、替换、失效声明 |
| 运行环境变化 | 快照比较，相同内容省略 |
| Skills 变化 | 目录摘要与已发送状态判断 |
| 工具变化 | 按模型能力进行工具历史投影 |
| Compact | 主动重放原请求前缀，末尾追加摘要要求 |
| Resume | 恢复事件、有效历史及上下文基线 |
| 主动定时续期 | 在此次检查的基础主路径中未发现统一实现 |

## 没查清的点

- 不同 Cordis bundle 实际激活的插件不完全相同，运行时提示词最终内容需要结合具体部署。
- 原生 DeepSeek 服务对历史 system 及延迟工具声明的底层缓存实现不可见。
- 默认模型目录与服务端动态模型目录的能力可能存在差异。
- 部分插件可以通过 pre-step 钩子改写消息，无法将某一种插件排列视为全部部署的固定顺序。
- 尚未实测保留原请求前缀的摘要调用能够节省多少输入费用。
- 未确认 DeepSeek 原生服务在不同模型、不同路由上的真实缓存有效期。

仓库中的 `compaction/compaction-basic/README.zh.md` 和 `tests/compaction-basic.spec.ts` 对理解压缩选区、近期引用、摘要前缀复用非常有帮助。

---

# OpenCode 上下文与提示词缓存

## 依据

- 本地仓库 `~/harness-study/repos/opencode`
- 提交 `af5bda3928d4`，2026-12-26
- 版本 `2.6.7`

以下以 `core/` 简写 `packages/core/src/`，`ai/` 简写 `packages/ai/src/`。

| 源码路径 | 关键符号 |
|---|---|
| `core/session/context.ts` | `select`、`Instructions.combine` |
| `core/session/model-request.ts` | `baseTranscript`、`boundMedia` |
| `core/session/runner/llm.ts` | `prepareContext` |
| `core/session/instruction-state.ts` | `observe`、`prepare`、`commit`、`advanceEpoch` |
| `core/instruction-discovery.ts` | 项目指令发现、渲染、差异 |
| `core/session/history.ts` | `entriesForRunner` |
| `core/session/compaction.ts` | `summarize`、压缩窗口和后台摘要 |
| `core/session/affinity.ts` | `SessionAffinity.get` |
| `core/plugin/warming.ts` | 缓存续期 |
| `ai/cache-policy.ts` | `applyCachePolicy` |
| `ai/tool-updates.ts` | 工具增量及兼容投影 |
| `ai/protocols/` | 各模型协议的缓存转换 |

本节主要沿 TypeScript 的 `packages/core` 和 `packages/ai` 主路径分析。仓库还存在其他实现路径，未将其全部视为行为完全一致。

## 上下文构成与顺序

### 1. 两段式基础 system

`core/session/model-request.ts:144` 的 `baseTranscript` 建立两个主要系统部分。

第一部分来自：

```text
agent.system
或
SessionSystemPrompt.make(当前工具名称)
```

第二部分来自：

```text
Instructions.join(initial)
```

因此，一个典型请求可以抽象为：

```text
system[0]
  Agent 基础提示词及工具使用指导

system[1]
  当前指令窗口建立时的完整 Instructions

messages
  会话历史
  指令变化通知
  用户输入
  工具调用与结果

tools
  当前工具声明
```

其中初始 Instructions 有独立的元数据，用于记录其来源和后续状态更新。

### 2. Instructions 的内部顺序

`core/session/context.ts:266–281` 是 OpenCode 非常值得精读的一段代码。

`Instructions.combine` 明确采用以下顺序。

1. Code Mode 工具目录。
2. Code Mode Agent 相关说明。
3. MCP 相关指令。
4. 引用资源。
5. Skills。
6. Machines 相关上下文。
7. 项目指令发现结果。
8. 内置动态指令，包括日期和环境等。
9. 当前工作目录。
10. 当前会话的额外指令条目。
11. `AgentInstructions.make(agent.info)`。

源码注释直接说明，希望先排列用户级目录及共享指导，再排列项目指令，之后才加入会随日期和目录变化的内容。

Agent 专属说明被放在这一组的最后，因为用户切换 Agent 时，该部分容易变化。

这是非常明确的按变化频率安排提示词的设计。

需要注意，第一段 `agent.system` 如果发生变化，仍可能影响更早的前缀。第二段内部的排序优化不能消除全部 Agent 切换成本。

### 3. 用户、工具与其他历史

`core/session/prompt.ts:materialize` 与 `core/session/runner/to-llm-message.ts` 负责将用户输入、技能相关内容、合成消息和历史记录转换为模型可见格式。

里面包括：

- 用户文本和附件。
- 通过技能调用产生的内容。
- 系统通知。
- 助手消息及工具调用。
- 工具结果。
- 压缩检查点。
- REPL 等运行模式需要的状态提示。

## 初始化写入

### 1. 加载并选择本次执行上下文

`core/session/context.ts` 负责取得：

- 当前 Agent。
- 当前模型。
- 会话权限。
- 工具注册表快照。
- MCP 当前可用能力。
- Code Mode 及 Agent 能力。
- Instructions 各个来源。

工具快照和指令发现可以受到同一份会话权限的限制。

### 2. 加载项目指令

`core/instruction-discovery.ts` 中 30 行附近的注释说明，Map 的插入顺序就是渲染顺序。

默认配置处理顺序大致为：

```text
全局指令
→ 离当前工作目录最近的项目指令
→ 更远的祖先目录指令
```

这一点与 Pi、Codex 常见的根到叶排列不同。

文件候选通常包含 `AGENTS.md`。开启对应兼容设置后，可以在目录中没有该文件时使用 `CLAUDE.md`。

额外的 transform 或配置来源可以调整发现结果。

### 3. 建立初始指令基线

`core/session/instruction-state.ts` 中：

- `observe` 读取当前指令。
- `prepare` 准备模型本次需要的内容。
- `commit` 记录已接纳的状态。
- `initialize` 建立新的指令窗口。

初次同步会建立基线，并存储内容摘要和对应文本。

源码注释明确指出，初始同步建立基线，后续差异才作为按时间排列的历史变化。

初始指令因此可以作为系统提示词的一部分，后续变化可以进入会话历史。

## 后续操作如何改上下文

### 1. 用户新输入

新输入先进入会话处理流程，由 prompt 和 runner 将其具体化。

每个模型步骤会重新检查当前模型、Agent、工具及指令状态。`core/session/runner/llm.ts:prepareContext` 在请求准备过程中负责这一部分工作。

新用户输入以及相应渲染内容追加到已有会话历史。

### 2. 指令变化

`InstructionState` 保存初始值、当前值及变更信息。

整个过程可以表示为：

```text
窗口开始
  初始值 A
  写入 system

下一次请求
  当前值仍然是 A
  无须额外通知

再下一次请求
  当前值变为 B
  构建 A → B 的更新
  将更新作为历史通知
```

实际文本可以通过内容摘要索引到已经保存的 blob。

新增、删除、替换指令都具有相应处理。

`rewind` 还会在撤销会话历史时尝试保留仍然有效的初始基线，并重新折叠存活的更新。

### 3. 工具调用与结果

工具调用和结果被记录为会话项目，再转换为对应协议消息。

工具集合由快照和权限决定。

`ai/tool-updates.ts` 处理允许增量声明的协议。支持时可以保留原有声明和中途更新，能力不足时则需要将变化转换为兼容的工具集合。

媒体输入还有独立的上限管理。

`core/session/model-request.ts:boundMedia` 使用具有一定滞后的限制策略，避免上下文略微变化就反复改变此前已经选择保留的媒体范围。

### 4. Compact

`core/session/compaction.ts` 中默认配置包含：

```text
auto = true
keep = 15000
background = true
```

其中 `keep` 代表近期上下文的目标预算。

本地摘要路径有一个非常明确的请求结构。

```text
完整原始 system
完整原有对话
包括将来准备保留的最近部分
最后追加摘要要求
```

生成后，将摘要和约定保留的近期上下文组织为一个用户消息式的 conversation checkpoint。

```text
system
user
  conversation-checkpoint
    summary
    recent-context
之后新增的消息
```

近期内容可以通过原始消息位置引用，并在模型请求中转换为文本。

若完整内容无法用于摘要，可以尝试缩短可重放的前缀，或者回退成文本式摘要输入。

此外还有支持原生压缩结果的模型路径。

### 5. 后台摘要

`core/session/compaction.ts:350、399` 附近实现了一个很有意思的优化。

当会话接近压缩阈值时，可以在后台提前生成摘要。

生成完成后，先保存摘要候选，等到实际需要压缩时再替换会话历史。

原因由源码直接说明。

提前将摘要安装到当前会话，会重写模型请求的前缀，使接下来原本仍然可以使用旧缓存的步骤失去复用机会。

因此，提前计算摘要与正式改变上下文是两个独立动作。

### 6. Resume 与 Fork

`core/session/history.ts:entriesForRunner` 会寻找最新仍可重放的上下文窗口。

它需要处理：

- 原生模型检查点是否仍然兼容。
- 本地压缩摘要。
- 最近保留内容的位置。
- 后续完整消息。
- 当前指令窗口的初始值和变化。
- 分支及撤销造成的历史差异。

不兼容的原生窗口可能需要退回到更早的可重放状态。

## 提示词缓存相关处理

### 1. 静态内容前置、动态内容后置

**有，源码直接声明优化意图。**

证据为 `core/session/context.ts:266–281`。

这是本次研究中最直观、最容易直接借鉴的提示词排列代码之一。

### 2. 指令基线与增量更新

**有。**

`InstructionState` 通过内容摘要、初始值和历史变化维护指令状态。

指令未变时无需反复加入内容。发生变化后，尽量在历史中加入通知，维持初始 system 的一致性。

### 3. 显式缓存断点统一策略

**有，设计非常完整。**

`ai/cache-policy.ts:applyCachePolicy` 是这一部分的核心。

默认自动策略如下。

| 位置 | 自动断点 |
|---|---|
| 工具 | 最后一个符合条件的工具定义 |
| system | 第一个及最后一个不同的 system 内容部分 |
| messages | 最近一条符合条件的消息 |

默认断点预算为 4，模型能力可以规定不同上限。

已有的手工断点会计入总预算，自动策略补足剩余空间。

默认情况下，纯工具配置更新、推理配置更新等特殊标记不会被简单选为对话末尾的缓存断点。

策略还支持手工调整，例如选择最近的用户消息、最近的助手消息或多条尾部消息。

当模型没有声明显式缓存能力时，整个自动放置断点的步骤可以跳过。

### 4. 协议转换

**有条件。**

| 协议路径 | 处理 |
|---|---|
| `ai/protocols/anthropic-messages.ts` | 将缓存提示转换为 `cache_control` |
| Bedrock Converse 相关实现 | 将相应缓存位置转换为协议支持的 `cachePoint` |
| `open-responses.ts` | 支持相应路由的缓存标识或缓存参数 |
| `openai-chat.ts` | 依据兼容能力决定缓存标识、有效期以及内容块标记 |

OpenCode 把缓存策略的定义和具体协议的编码分开，方便不同模型复用同一套决策。

### 5. 会话缓存亲和性

**有。**

`core/session/affinity.ts` 中的实现非常直接。

```text
存在 parentID
  使用父会话

否则存在 fork 来源
  使用被 fork 的会话

否则
  使用当前会话
```

`core/session/model-request.ts:550–560` 将相应信息传递到请求头及模型请求的 affinity 属性。

部分协议可以将这个信息用于缓存路由。

源码还保留一个待处理事项，希望更深层级的 fork 能够持续复用根会话的缓存来源。这说明目前嵌套分支的共享仍有边界。

### 6. 工具 schema 与媒体稳定性

**有。**

`core/tool/runtime.ts:flattenAllOf` 附近对工具 schema 进行规范化，包括处理某些自动生成的结构及无必要的安全整数边界。

`boundMedia` 通过较稳定的媒体选择，降低缓存前缀因媒体预算临界变化而反复改变的风险。

### 7. 后台压缩与缓存寿命

**有，明确设计。**

后台摘要考虑最近一次响应是否仍在可复用时间内。

源码默认假设缓存寿命为 5 分钟，当模型提供 `cache.ttl` 时使用模型设置，并预留 30 秒安全余量。

发生模型切换时，也会等待新模型产生相应真实请求，再考虑后台摘要复用。

压缩时尽量使用原有完整输入并在末尾追加摘要要求，从而读取原来的缓存。

### 8. 主动缓存续期

**有条件。**

`core/plugin/warming.ts` 与 `core/session/generate.ts` 存在专门的续期实现。

在配置启用时：

- 可以根据模型缓存寿命自动安排下一次请求。
- 自动间隔可以使用缓存寿命的 90%。
- 具有约 30 分钟等持续时间控制。
- 可以在缓存寿命已经超过续期窗口时跳过。
- 真实请求可以取代此前的续期调度。
- 如果一次续期写入的缓存多于读取的缓存，会考虑停止后续续期。

最后一条特别合理。它说明续期已经可能变成一次重新构建缓存的昂贵操作。

## 没查清的点

- TypeScript 客户端、其他实现及不同编译路径是否具有完全相同的策略，未全部验证。
- 部分供应商只支持隐式缓存，统一缓存策略中的断点不会在这些路径生效。
- 后台摘要与主动续期的实际开启情况受到用户配置和模型配置影响。
- 嵌套 fork 的完整缓存继承关系仍存在源码中的待处理事项。
- 没有运行 `packages/ai/test/cache-policy.test.ts` 和 `packages/core/test/instructions/cache/prompt-cache.tear.ts`，本次仅阅读了相关测试设计。

---

# Kimi Code 上下文与提示词缓存

## 依据

- 本地仓库 `~/harness-study/repos/kimi-code`
- 提交 `2cbcdfaebed7`，2026-12-26
- `apps/kimi-code` 版本 `2.11.0`

主要分析两个包：

- `packages/agent-core-v2/src/`，下文简写为 `agent/`
- `packages/core/src/`，下文简写为 `core/`

| 源码路径 | 关键符号 |
|---|---|
| `agent/session/agentLifecycle/profile/profiles.ts` | 默认 Agent Profile |
| `agent/app/agentProfileCatalog/profile-shared.ts` | `renderSystemPromptResult` |
| `agent/agent/profile/profileService.ts` | Profile、模型及提示词绑定 |
| `agent/agent/profile/context.ts` | `loadAgentsMdForRoots` |
| `agent/agent/agentsMdReminder/agentsMdContextReminder.ts` | `computeAgentsMdContext` |
| `agent/features/reminder/reminderService.ts` | `appendResult`、step 提醒 |
| `agent/features/skill/skillsCatalogReminder.ts` | 技能目录的增量通知 |
| `agent/features/toolSelect/toolSelectService.ts` | `requestTools`、`shapeHistoryForDisclosure` |
| `agent/features/compaction/fullCompactionService.ts` | `compactionRound`、`planCompactionCut` |
| `agent/agent/contextMemory/compactionHandoff.ts` | `buildContextCompactionShape` |
| `agent/agent/loop/requestObservation.ts` | `trackCacheBreak` |
| `core/llm/protocol/pipeline.ts` | 协议请求、缓存标识和转换管线 |

## 上下文构成与顺序

### 1. Agent Profile 中的基础 system

`profile-shared.ts:125–199` 使用模板渲染基础系统提示词。

相关模板包括：

- `system.md`
- `coding.md`
- `delivering-work.md`
- `delivering-work-read-only.md`

主要内容包括：

- 产品和 Agent 身份。
- 角色补充。
- 用户沟通及回答方式。
- 编程工作要求。
- 工具使用和执行风险相关规则。
- 工作交付要求。
- 上下文管理指导。
- 组织级或管理类指令。

当模型本身具有适用的内置指令时，也可以使用相应模型指令替代默认模板的某些生成过程。

Profile 可区分只读角色和普通编码角色。

### 2. 动态上下文通过 Reminder 系统注入

Kimi Code 的重要特点是大量使用用户级 system reminder。

典型结构如下：

```text
system
  已经绑定的 Agent Profile 指令

tools
  当前循环建立的基础工具集合

可选的 user 工具目录快照
  可动态加载的工具信息

user
  用户输入

user
  system-reminder
  项目指令

user
  system-reminder
  工作目录、日期、技能、其他状态

assistant
  输出及工具调用

tool
  工具结果
```

具体排列受 reminder 类型、触发时机、优先级和工具披露模式影响。

`features/reminder/reminderService.ts:155` 的 `appendResult` 明确说明了普通提醒的形式。

字符串类型提醒会由 `wrapSystemReminder` 包装，再以 user 角色进入上下文。

系统还允许更底层的原始消息注入，以便附带特殊角色或工具信息。

因此，看到 `system-reminder` 文本标签时，不能据此判断协议角色一定为 system。

## 初始化写入

### 1. Profile 绑定

`agent/agent/profile/profileService.ts` 建立会话绑定，确定：

- 当前 Profile。
- 当前模型。
- 思考层级。
- 已渲染的系统提示词。
- 工具允许和禁止范围。
- 初始环境及其他相关快照。

`agent/agent/loop/loopService.ts` 会根据已有 journal snapshot 恢复 Profile 及执行循环状态。

模型请求配置中还可以看到将当前会话标识作为 `cacheKey` 的处理。

### 2. 加载 AGENTS.md

`agent/agent/profile/context.ts:166` 的 `loadAgentsMdForRoots` 给出了相对完整的文件发现逻辑。

个人级别首先读取：

```text
~/.kimi-code/AGENTS.md
```

然后寻找共享 agent 目录下的候选指令：

```text
~/.agents/AGENTS.md
以及相应的小写候选
```

品牌目录可被其他配置覆盖。

对于每一个工作目录，寻找其 Git 工作树根目录，按照根到当前工作目录的顺序遍历。

每层可以读取：

```text
.kimi-code/AGENTS.md
AGENTS.md 或相应小写候选
```

不同文件系统和规范化路径参与去重。

源码中存在 32 KiB 的项目指令推荐大小及超出后的警告逻辑。此处需要注意，这是推荐预算的警告机制，不能直接理解为无条件截断至 32 KiB。

### 3. 初始化工具

默认 Profile 可以包含 MCP 工具匹配范围。

实际工具由工具策略、当前注册情况、模型动态加载能力等共同决定。

初始工具集合会形成后续模型循环使用的基线。迟到的 MCP 工具具有专门的处理策略。

### 4. Skills 及其他动态提醒

`features/skill/skillsCatalogReminder.ts` 维护技能目录相关的渲染和摘要状态。

AGENTS.md、skills、日期、当前目录等不同上下文提供者可以分别向 reminder 服务注册。

初始情况下提供当前完整状态，后续通过变化判断决定是否继续发送。

## 后续操作如何改上下文

### 1. 用户输入与步骤执行

底层执行链可从以下路径追踪：

- `core/loop/loop-actor.ts:promptTurn`
- `core/loop/turn/create-turn.ts:executeStep`
- `core/loop/request.ts:runLoopRequest`
- `core/loop/request.ts:pairedRequestMessages`

用户输入进入当前循环，提醒服务可以在步骤开始时补充相应消息。

模型返回的 assistant 消息和工具结果形成接下来的历史。

发出请求时还要处理工具调用配对等问题。

### 2. AGENTS.md 更新

`computeAgentsMdContext` 及 `agentsMdReminderService.ts` 维护目录、文件路径和内容状态。

初次需要时，模型收到完整项目指令。

之后可以根据文件路径、摘要和内容变化，选择是否发送新的项目说明。

对于运行中访问的新目录，还可以发现额外的指令作用域。

### 3. Skills 变化

`skillsCatalogReminder.ts` 使用技能目录条目及内容摘要来判断变化。

这允许新增或改变技能时，通过提醒方式补充模型所需信息，降低每轮重建完整基础 system 的必要性。

### 4. 新 MCP 工具

`features/toolSelect/toolSelectService.ts:175–182` 有一段非常明确的产品决策说明。

模型请求的顶层工具只能来自已经冻结的循环基线。

在会话开始后才连接的 MCP 服务，或者中途 `list_changed` 增加的工具，可以通过提醒通知模型。

具备动态加载能力的模型可以使用 `select_tools` 等手段获得它们。

不具备这一能力的模型，可能在当前会话中无法调用新增工具。

源码明确指出，如果直接把这些工具追加到顶层工具列表，会使供应商提示词缓存前缀失效。

这是本次研究中最明确地为缓存稳定性接受能力限制的实现之一。

### 5. 提醒的重复与压缩后恢复

`reminderService.ts` 维护提醒的触发状态、来源、变体、披露状态及所属输入。

不同提醒可以：

- 仅在新 turn 开始时触发。
- 在每个 step 满足条件时触发。
- 状态发生变化时触发。
- 在压缩后重新进入可触发状态。
- 如果提醒已经在压缩后的历史中幸存，则避免重复注入。

日期和工作目录等提醒还有相应优先级。

### 6. Compact

`fullCompactionService.ts:1430` 中的 `planCompactionCut` 是关键。

它会寻找最近一个带有有效用量数据、且已经完成的 assistant 消息。

假设历史为：

```text
U1
A1
U2
A2，发起工具调用
T2，工具真实结果
U3
```

如果 A2 是最近的有效用量锚点，摘要请求可以采用：

```text
U1
A1
U2
A2
与 A2 工具调用匹配的结果占位
摘要指令
```

工具结果占位的作用包括保证调用和结果配对，并使摘要请求尽量保留进度锚点之前已经形成的前缀。

当没有合适的 assistant 用量锚点时，可以使用完整历史作为摘要来源。

摘要输入过长时还可以缩减历史后重新尝试。

压缩完成后，由以下模块决定新的上下文结构：

- `agent/contextMemory/compactionHandoff.ts`
- `agent/contextMemory/compactionRetention.ts`

默认保留策略为 `retainHeadTail`。

新的历史可以包含：

```text
按预算选择的用户原始输入
必要的省略说明
用户级摘要
保留的历史后缀
压缩过程中需要保护的新消息
继续工作的提醒
```

部分情况下还可以包含用于恢复更多历史信息的上下文提示。

### 7. Resume

Kimi Code 会恢复 journal 中记录的 Profile、模型上下文、工具基线及待处理执行状态。

恢复过程还要检查：

- 是否存在压缩检查点。
- 哪些提醒已经发送。
- 哪些工具已经披露。
- 是否存在尚未完成的工具调用。
- 是否需要重新准备模型请求。

## 提示词缓存相关处理

### 1. 固定基础工具集合

**有，具有明确的强约束。**

`requestTools` 将顶层工具集合限定为循环初始基线允许的内容。

这一策略避免后续 MCP 连接完成或工具目录刷新时频繁改变请求最前端。

### 2. 动态工具目录快照

**有条件。**

`shapeHistoryForDisclosure` 在动态工具披露启用时，可以将初始可加载工具目录组织为一条确定的用户级快照，放在对应消息历史的前部。

后续发现的工具通过相应工具调用和披露机制加入。

代码还对工具名称做确定性排序。

### 3. 动态状态使用历史提醒

**有。**

AGENTS.md、skills、日期及环境可以通过 user reminder 进入历史。

其主要缓存收益在于降低基础 system 被修改的频率，并且通过变化判断减少冗余上下文。

### 4. 缓存标识与显式断点

**有条件。**

`agent/agent/profile/profileService.ts:624` 为模型调用绑定会话级 `cacheKey`。

`core/llm/protocol/pipeline.ts` 按目标协议的支持情况写入请求。

| 协议 | 相关处理 |
|---|---|
| OpenAI Chat | `prompt_cache_key` |
| OpenAI Responses | `prompt_cache_key` |
| Anthropic | 使用相应 metadata 字段传递关联信息，并具有独立缓存断点实现 |

`core/llm/builtin/protocol/anthropic/lower.ts:226、380` 的 `annotateCache` 对以下位置进行显式缓存处理。

- 系统提示词。
- 最后一个工具。
- 最后一条消息中符合缓存条件的最后一个内容块。

不同协议的关联字段并不具有完全相同的缓存语义。

### 5. Compact 与缓存锚点

**有。**

压缩时寻找最近的有效使用量锚点、保留历史前缀、为工具调用补上占位结果、在末尾加入摘要要求，均有利于复用已经发送过的对话部分。

压缩过程还有单独的缓存探测及用量观测标记。

### 6. 缓存失效检测

**有，而且是 Kimi Code 特别值得学习的部分。**

`agent/agent/loop/requestObservation.ts:535` 的 `trackCacheBreak` 会比较相邻的模型请求。

主要检查：

- 是否仍然属于相同上下文 revision。
- 供应商是否返回有效的缓存读用量。
- 当前缓存读取量是否显著低于上一次。
- 当前缓存读取量是否显著低于上一次总处理量。
- 下降的绝对量是否达到相应阈值。

当前实现中可以看到 0.95 的相对比例和 2,000 的绝对下降门槛。

满足条件后可以记录 `cache_break_detected` 观测事件，并关联比较：

- 前后请求的缓存读写量。
- 历史前缀是否匹配。
- 请求类型。
- 各部分的内容指纹及相关诊断信息。

这是一个非常实用的设计。

前面的那些 harness 大多有强烈的保缓存意图。Kimi Code 在这里进一步尝试判断缓存是否真的出现了异常下降。

## 没查清的点

- 某些模型原生的动态工具加载能力及其对服务端缓存的真实影响仍不可见。
- 组织管理指令和不同 Profile 覆盖可能改变基础系统提示词，无法由默认模板推断所有部署。
- 缓存下降检测提供异常信号，无法仅凭该事件确定下降原因一定来自客户端提示词变化。
- 未找到与 Pi 同等完整的、基于预期经济收益进行定时续期的公共主路径。
- 未运行 `tests/scenarios/prompt-cache.test.ts` 的模拟场景，相关结论来自对测试代码和运行实现的阅读。

---

# ZCode 上下文与提示词缓存

## 依据

- 本地仓库 `~/harness-study/repos/ZCode`
- 提交 `82a618d43999`，2026-12-07
- 根项目版本 `4.2.0`
- `apps/zcode-cli` 版本 `0.18.4`

本节聚焦公开的 CLI 实现。以下以 `core/` 简写 `apps/zcode-cli/packages/core/src/`，以 `adapters/` 简写同目录下的 `adapters/src/`。

| 源码路径 | 关键符号 |
|---|---|
| `core/context/builder.ts` | `ContextBuilder.build`、`assembleSystemMessages` |
| `core/runtime/methods/context-history-entries.ts` | 系统上下文记录 |
| `core/runtime/methods/context-refresh.ts` | `appendRequestAnnouncements`、`buildRuntimeContextAnnouncements` |
| `core/runtime/methods/turn-loop.ts` | `runRegularTurnLoop`、`collectInputAttachments` |
| `core/runtime/helpers/prompt-snapshot.ts` | `recordPromptSnapshot`、`clearPromptSnapshot` |
| `core/runtime/helpers/provider-request-messages.ts` | `buildProviderRequestMessages`、`finalizeLatestNonSystemMessageCacheControl` |
| `core/tool/search/exposure.ts` | `buildToolExposure` |
| `core/runtime/methods/compact-active.ts` | 主动压缩及摘要请求 |
| `core/compact/microcompact.ts` | 工具结果微压缩 |
| `core/runtime/methods/resume.ts` | `resumeFromStore` |
| `adapters/context/index.ts` | `resolveUserInstructions` |

## 上下文构成与顺序

### 1. 三段式 system

`core/context/builder.ts:100–271` 使用 section 属性区分：

- 注入目标。
- 稳定性。
- 内容来源。
- 显式缓存提示。

普通主会话的系统提示可以组织成三组。

```text
System 1
  CLI / 产品身份前缀

System 2
  稳定的 Agent 行为和身份
  或自定义提示词主体
  ephemeral 缓存标记

System 3
  动态行为指导
  Session Guidance
  Memory 使用规则
  Context Management
  Finishing Work
  Memory Notes
  上下文预算等
  ephemeral 缓存标记
```

第三组会明确处理与前文连接的换行边界。

用户提供完整自定义系统提示词时，会跳过默认的动态 system 指令部分，以免继续混入原本属于默认产品行为的说明。

环境和其他用户级上下文仍可以通过另外的机制发送。

### 2. Meta user 与运行公告

ZCode 将大量会话特有的信息放在用户级上下文中。

可能包括：

- 当前执行环境。
- 当前模型说明。
- 输出风格。
- 回复语言。
- 工具搜索能力变化。
- Agent 目录。
- Skills 目录。
- 项目指令。
- 项目记忆索引。
- Git 会话信息。
- 当前日期。

这些内容并非全部由 `ContextBuilder` 一次性写入 system。

它们可以由运行时在输入到来、工具执行结束、压缩完成及正式请求发送前分别收集。

### 3. 请求逻辑顺序

典型主会话可以抽象为：

```text
三段 system
已经存在的有效历史
本次真实输入或工具结果
当前输入触发的运行环境及能力公告
必要的项目指令和项目记忆公告
Git 会话上下文
日期或日期变化提醒
```

工具声明单独通过当前请求的工具暴露逻辑生成。

支持不同协议时，中途系统提醒可以转换为独立消息，也可能合并到相邻用户内容或工具结果中。

## 初始化写入

### 1. 基础系统提示词

`ContextBuilder.build` 结合：

- 当前产品模式。
- Agent 类型。
- 输出风格。
- 自定义系统提示词。
- Memory 配置。
- 运行能力。
- 上下文管理设置。

生成可排序的 section，再交由 `assembleSystemMessages` 形成真正的 system 消息。

初始化阶段还会区分普通主会话和工作流子代理。两者的身份及面向用户的规则存在差异。

### 2. 项目指令

`adapters/context/index.ts:resolveUserInstructions` 可加载：

```text
~/.zcode/AGENTS.md
以及工作区相关的 AGENTS.md
```

工作区指令的发现涉及从当前目录向项目根目录寻找适用文件，相关实现存在约 100 KiB 的内容限制。

最终客户指令、项目指令和相关记忆内容可被组织成模型可见的 meta user 附件。

### 3. Skills、工具及运行环境

Skills 目录由运行时收集器负责，相关实现位于 `core/skills/listing.ts`。

这使模型能够在运行期间得到新的技能目录变化。

工具搜索、Agent 目录、当前工作环境、模型等信息分别由对应的运行时逻辑生成。

### 4. 记录已发送的 system 快照

`core/runtime/helpers/prompt-snapshot.ts` 是 ZCode 中非常关键的文件。

主会话第一次实际发送请求时，`recordPromptSnapshot` 可以保存：

- 供应商及模型身份。
- 实际用于请求的 system 消息。
- 相应内容及缓存提示。

快照写入会话存储，同时在内存中保留副本。

其目标是使后续请求、冷恢复以及应用升级后的既有会话，能够继续使用此前实际发送过的 system 内容。

工具没有被整体包含在这份 system 快照中，它们具有独立的运行时更新机制。

## 后续操作如何改上下文

### 1. 输入附件与正式请求分阶段进行

`core/runtime/methods/turn-loop.ts:130–220` 展示了一个有价值的顺序。

```text
收集本次输入或上一批工具结果产生的附件
→ 检查 microcompact
→ 检查自动压缩
→ 必要时完成压缩
→ 添加正式请求前的公告
→ 准备最终模型请求
→ 记录实际 system 快照
```

这意味着一些提醒会成为压缩的输入，而另外一些在压缩之后重新计算。

例如，日期公告更适合在正式发送前根据最新实际时间生成。

### 2. 项目指令、Git 和日期更新

`core/runtime/methods/context-refresh.ts` 中：

- `buildRuntimeContextAnnouncements` 处理环境、模型、语言和输出风格。
- `buildInstructionAnnouncement` 处理项目指令。
- `resolveSessionContextAnnouncement` 处理 Git 等会话事实。
- `buildSessionContextAndDate` 处理正式请求前的会话上下文和日期。

日期直接使用运行时时钟，不会无条件采用会话启动时的日期。

当历史中已有相同日期公告时，可以不重新加入。日期变化后，再追加日期变化提醒。

项目指令也有已经通知过哪些路径及其内容状态的判断。

### 3. Skills 与工具目录更新

`core/skills/listing.ts` 使用技能指纹和已公告状态，形成新增或更新的技能列表。

此次检查中，没有发现它对所有技能删除情况都采用完全对称的撤销消息。

工具方面，`core/tool/search/exposure.ts:buildToolExposure` 管理：

- 常驻工具。
- 延迟工具。
- 模型已发现的工具。
- 曾经发送过的 MCP 定义。
- 当前工具注册表。

它对已经交付过的常驻 MCP 工具采用特别的稳定性处理。

### 4. 工具结果和系统提醒的合并

`buildProviderRequestMessages` 会从内部运行记录生成适配器能够接收的消息。

可能涉及：

- 识别真实用户消息和系统提醒。
- 转换中途 system 内容。
- 将提醒放入协议允许的用户消息或工具结果位置。
- 根据协议需求合并消息。
- 处理消息连接处的换行。
- 最后统一选择对话历史缓存位置。

这些细节会直接影响最终请求的文本边界。

### 5. Microcompact

`core/compact/microcompact.ts` 实现比完整摘要更轻量的历史缩减。

在空闲时间或上下文压力满足条件时，可以清理部分已不再需要的大型工具结果。

这样能够减少上下文占用。

代价是此前工具结果如果被改写，模型请求从对应位置开始可能失去完全相同的前缀。

### 6. 完整 Compact

`core/runtime/methods/compact-active.ts` 中的完整压缩请求，尽量使用与主循环相同的工具目录和请求准备入口。

摘要请求会考虑：

- 当前压缩模型。
- 当前允许的工具。
- 已选中的摘要历史。
- 已经发现的工具定义。
- 摘要提示词。
- 媒体预算和超长输入恢复。
- 历史保留范围。

压缩完成后，`buildPostCompactRuntimeEntries` 将有效上下文重新组织为：

```text
系统前缀
需要在摘要之前恢复的指令或上下文公告
用户级摘要
保留的历史内容
压缩后需要重述的环境、工具及其他提醒
```

在需要保留尾部时，还会避免重复恢复尾部中已经存在的公告来源。

### 7. Resume

`resumeFromStore` 恢复消息历史、会话状态及提示词快照。

`promptSnapshotFor` 会检查当前供应商和模型是否与快照匹配。

符合条件时，可以继续使用存储的实际 system 内容。

Fork 也存在复制原会话快照的专门路径。

## 提示词缓存相关处理

### 1. 直接冻结已发出的 system 字节

**有，非常明确。**

`core/runtime/helpers/prompt-snapshot.ts` 文件开头就解释了设计目标。

主会话保存真正发送出去的 system，后续尽量按记录重放，使冷恢复和升级后仍能维持 system 字节稳定。

这比每次重新渲染后尝试比较文本更加直接。

但存在明确边界：

- 只覆盖适用的会话类型。
- 模型或供应商变化后需要重新判断。
- 临时请求存在例外。
- 工具具有独立处理。
- 压缩成功后需要清除旧快照。

### 2. System 的显式缓存断点

**有。**

`core/context/builder.ts:230–271` 中：

- CLI 前缀独立存在。
- 稳定 system 主体带 `ephemeral` 缓存标记。
- 动态 system 内容也可以带独立的 `ephemeral` 标记。

这样适配器可以根据协议分别利用两个系统提示词边界。

### 3. 历史末尾的缓存断点

**有。**

`core/runtime/helpers/provider-request-messages.ts:580` 的 `finalizeLatestNonSystemMessageCacheControl` 会清除此前非 system 消息上的相关标记，再为当前需要缓存的最后一条非 system 消息建立标记。

缓存边界随对话进度向前移动。

`adapters/model/transform.ts:providerOptionsForCacheControl` 再将内部标记转换为供应商支持的具体选项。

部分 OpenAI 兼容路径还会通过 `system-message-compat.ts` 合并连续的首部系统消息。

### 4. 常驻 MCP 工具定义冻结

**有条件。**

`core/tool/search/exposure.ts:152–227` 对原生模式下的常驻 MCP 工具保存首次交付的定义。

即使实时注册表中的工具定义发生变化，模型请求也可以继续使用此前交付的 schema。

对于暂时离开的常驻工具，还存在根据首次记录的位置恢复工具排列的处理。

源码注释明确指出，直接采用发生变化的 live schema 会改变已经发送过的工具字节。

### 5. Compact 请求的缓存复用

**有，明确实现。**

`compact-active.ts:286–350` 中的注释解释了一个过去的缓存问题。

当摘要请求只携带 Tool Search 相关工具，或者工具过多时直接发送空工具列表，会造成请求前部的工具部分不同，整个摘要请求可能无法利用主循环已生成的前缀缓存。

当前实现改为使用主循环对应的工具目录及同一套请求投影入口。

同时设置：

```ts
applyCacheControl: true
skipCacheWrite: true
```

缓存位置选择逻辑会避免把一次性的最终摘要指令当成需要长期保留的最新缓存写入位置，并考虑此前可复用的非 system 消息。

这是典型的复用既有前缀、控制一次性摘要写入成本的设计。

### 6. 压缩后清除旧 system 快照

**有，明确实现。**

`clearPromptSnapshot` 注释专门讨论了冷恢复读取失败时可能留下旧快照的问题。

当前实现要求主会话压缩成功后记录清除状态，即使内存中没有可用快照，也需要正确处理持久化状态。

因此，新的压缩窗口允许重新生成当前系统前缀。

### 7. 汇总

| 操作 | 缓存处理 |
|---|---|
| 初始化 | system 分块并标记稳定边界 |
| 用户输入 | 在历史后加入动态公告 |
| 日期变化 | 追加必要的日期提醒 |
| Skills 变化 | 根据指纹通知变化 |
| MCP 变化 | 原生常驻工具冻结首次定义及排列 |
| 工具结果 | 推进对话缓存断点 |
| Microcompact | 可缩短旧内容，可能导致局部前缀失效 |
| 完整压缩 | 尽量沿用主请求工具和历史，跳过最终一次性缓存写入 |
| Resume | 复用持久化的实际 system 快照 |
| 压缩完成 | 清除旧 system 快照，建立新窗口 |

## 没查清的点

- 本节聚焦公开 CLI 代码，桌面端或特定托管环境的额外请求加工未完整覆盖。
- 直接冻结工具 schema 后，实时服务能力和模型看到的 schema 不一致时，所有异常场景的处理仍需进一步验证。
- 不同协议最终支持多少个缓存断点，取决于适配器和模型。
- 未发现统一的定时缓存续期经济决策实现。
- `core/tests/prompt-snapshot.test.ts` 提供了快照恢复和压缩边界的测试依据，本次没有运行真实缓存命中测试。

---

# MiniMax Code 上下文与提示词缓存

## 依据

- 本地仓库 `~/harness-study/repos/minimax-code`
- 提交 `83d6ef829e74`，2026-12-18
- 版本 `0.8.5`

MiniMax Code 的公开实现组合了独立的 Agent Host、运行时、工具管理以及仓库内置的 Pi 相关代码。

以下简写：

- `host/` 为 `packages/harness/src/agent-host/`
- `runtime/` 为 `packages/local-runtime-v2/src/service/`
- `tools/` 为 `packages/agent-tools/src/`
- `runner/` 为 `packages/agent-core/src/pi-turn-runner/`

| 源码路径 | 关键符号 |
|---|---|
| `host/execution/prompt.ts` | `sentSystemPrompt` |
| `host/preparation/system-prompt/compose-system-prompt.ts` | `composeSystemPromptSections` |
| `host/execution/executor.ts` | Turn 级请求准备 |
| `host/execution/turn-state-layer/prefix-freeze.ts` | `FrozenTurnPrefixes` |
| `host/runner/reminder/window-frozen-reminder.ts` | `prepareWindowFrozenReminder` |
| `runtime/turn-system/agent-host/preparation/static-prompt-reader.ts` | 指令文件读取 |
| `runner/agent.ts` | `newAgent`、`startAgent`、`resumePendingToolCalls` |
| `runner/outbound-message-normalizer.ts` | `projectAgentMessagesForModel` |
| `tools/mcp-disclosure/window.ts` | `startToolSearchWindow`、`continueToolSearchWindow` |
| `tools/mcp-disclosure/request-context.ts` | `projectToolSearchContext` |
| `tools/skill-catalog-window/plan.ts` | `planSkillCatalogWindow` |
| `packages/harness/src/compaction/` | 压缩执行与摘要请求 |
| `third_party/pi-mono/packages/` | 底层 Pi 消息及模型协议实现 |

## 上下文构成与顺序

### 1. 系统指令

`composeSystemPromptSections` 定义的主要顺序为：

1. 身份和基本 persona。
2. 核心行为规则及基础系统指令。
3. 用户附加系统指令。
4. 全局和项目指令。
5. 执行环境。
6. 非交互执行时的 Session Context。
7. Memory 相关内容。
8. Skills 目录。
9. 子代理目录。
10. 协调器相关记忆。

具体 section 可以根据运行模式及配置开关省略。

允许完整 raw system 覆盖的路径会直接使用相应覆盖提示词。

`host/execution/prompt.ts:sentSystemPrompt` 还会处理注册扩展提供的前缀内容。

### 2. 系统之后的历史

典型请求形态为：

```text
systemPrompt
tools

已有 canonical history

beforeUserMessages
  Memory 摘要提醒
  PTC 脚本目录
  后台任务相关消息
  工具和技能目录变化
  其他运行时提醒

真实用户输入

assistant
工具调用
工具结果
后续执行步骤
```

部分 Tool Search 目录及压缩后恢复内容属于请求临时投影，位置可能提前到会话历史开头或最近摘要之后。

MiniMax 同样需要区分规范会话历史和实际发送给模型的请求副本。

## 初始化写入

### 1. 读取静态指令文件

`runtime/turn-system/agent-host/preparation/static-prompt-reader.ts` 中可以看到：

- 数据目录中的全局 `AGENTS.md`。
- 从项目根目录到工作目录的项目级指令。
- 全局和项目指令分别具有 32 KiB 的内容预算。

每层目录还考虑兼容历史指令文件名。

该版本的项目指令查找逻辑中，兼容文件 `CLAUDE.md` 的检查位置优先于普通 `AGENTS.md`。

这与另外一些以 AGENTS.md 为第一候选的 harness 存在差异。

### 2. 准备工具和技能目录

MiniMax 将当前工具库存、工具搜索模式、MCP 可用状态、技能目录、模型能力等组合成 Turn 开始时的可用上下文。

相关逻辑分散在：

- `tools/mcp-disclosure/`
- `tools/skill-catalog-window/`
- `host/preparation/system-prompt/skill-catalog-window.ts`
- 本地 Agent 配置构建器。

开始新的上下文窗口时，会规划哪些工具直接公开，哪些工具进入延迟发现目录，以及当前技能目录内容。

### 3. 恢复或创建 Agent

`runner/agent.ts:newAgent` 将准备好的历史、系统指令、工具及上下文转换钩子交给内部 Agent。

本地会话记录的来源可从：

`runtime/session-system/messages/history/canonical-history-provider.ts:createSessionSystemCanonicalHistoryProvider`

继续追踪。

运行时会使用规范消息历史恢复执行状态，并对历史异常进行必要修复。

## 后续操作如何改上下文

### 1. 用户新输入

`host/execution/executor.ts:781` 附近构建 `beforeUserMessages`。

`runner/agent.ts:312` 的 `startAgent` 在普通用户输入模式下，将这些隐藏或辅助上下文放在实际用户消息之前。

这允许宿主层加入：

- 上一阶段后台任务的结果或状态。
- 会话的 Memory 摘要。
- 工具可用性变化。
- 新的技能相关信息。
- 本轮执行的额外指导。

### 2. Memory 和 PTC 目录的窗口内冻结

`host/runner/reminder/window-frozen-reminder.ts:prepareWindowFrozenReminder` 是一段设计意图非常明确的实现。

在某一个上下文窗口刚开始时，如果缺少记忆摘要提醒，则加入一份当前内容。

随后即使底层摘要文件已经变化，也可以继续使用原来已经进入模型上下文的那份提醒。

直到压缩把原有副本移除，再加载当前最新内容。

其行为可概括为：

```text
窗口开始
  插入 Memory 摘要 A

后续 Turn
  底层 Memory 将自己更新成 B
  当前窗口保留已经发送的 A

压缩完成
  原有 A 已被移出上下文
  新窗口加入最新的 B
```

PTC 脚本目录也使用相似的冻结提醒机制。

这里有一个重要例外。若当前访问权限已被撤销，相关内容可以立即从请求副本中过滤掉，不会为了缓存继续发送失去访问权限的内容。

### 3. MCP Tool Search 窗口

`tools/mcp-disclosure/window.ts` 对上下文窗口有清楚的定义，即一次 session 开始或压缩完成，到下一次压缩之间的时期。

窗口开始时冻结：

- 直接声明的工具名称和顺序。
- 延迟发现的工具目录。
- 相关工具定义及摘要。
- 规划这些工具时的配置和模型。
- 已经通知过模型的变化状态。

中途有新工具时，可以通过延迟发现和可用性通知处理。

某些工具暂时不可用时，可以将状态变化通过提醒告诉模型。

如果已经直接公开的工具定义发生无法继续安全沿用的变化，则可能终止原来的窗口并重新规划。

### 4. 请求级目录恢复

`tools/mcp-disclosure/request-context.ts:projectToolSearchContext` 负责请求副本中的工具目录等内容。

在普通请求或压缩后的请求中，可能需要重新提供：

- 延迟工具目录。
- 压缩前已经发现、压缩后仍要使用的工具定义。
- 当前工具变化公告。

这些请求级内容有明确位置。

```text
最新压缩摘要
→ 工具目录
→ 需要恢复的工具定义
→ 需要恢复的可用性通知
→ 之后的历史消息
```

没有压缩摘要时，部分目录可以放在消息历史开头。

实现还考虑了内容能否在当前请求容量中容纳。一份目录如果已经因为容量问题无法加入，会尽量避免后续连续请求交替出现该目录时有时无的情况。

这种交替会使前缀反复变化。

### 5. 工具调用与结果恢复

`runner/agent.ts` 中具备针对中断会话的 `resumePendingToolCalls`。

它会检查：

- 最后一条相关 assistant 消息。
- 已经完成的工具调用。
- 仍然等待执行或恢复的工具调用。
- 被中断的执行状态。

`outbound-message-normalizer.ts` 等模块则负责将规范历史转换成能够发给模型的消息，并修复必要的工具配对问题。

### 6. Compact

主要路径：

- `packages/harness/src/compaction/automatic-context-compactor.ts`
- `packages/harness/src/compaction/algorithm/compact-context.ts`
- `packages/harness/src/compaction/execution/checkpoint-shared-prefix.ts`
- `host/compaction/checkpoint-request-shape.ts`
- `host/compaction/model/compaction-model-selection.ts`

压缩会先核对输入历史是否具有合法的工具轮次，必要时处理尚未配对的历史。

随后可以尝试生成 LLM checkpoint。

当摘要输入过大时，相关算法可以采取多级缩减，包括移除附件、压缩工具内容或缩小可用于摘要的来源。

压缩完成后，新的上下文以 checkpoint 为核心，并按需要重新提供：

- 继续执行提醒。
- 工具目录及已发现工具。
- Memory 等窗口提醒。
- 对后续执行仍然有用的相关状态。

## 提示词缓存相关处理

### 1. Memory 和脚本目录按窗口冻结

**有，明确实现。**

`prepareWindowFrozenReminder` 文件注释直接说明，窗口内已经进入模型上下文的内容保持字节一致，以维持 prompt cache。

这一设计适合变化频率高、但并非每一次变化都必须立即通知模型的上下文来源。

其代价是模型可能在一个窗口内继续使用稍旧的摘要或目录。

### 2. 工具目录按窗口冻结

**有。**

`startToolSearchWindow`、`continueToolSearchWindow` 固定直接工具和延迟目录的结构。

新增工具、暂时离线、定义变化等情况具有不同处理方式。

特别是已经直接公开的工具定义发生变化时，源码允许重新建立窗口并接受一次必要的缓存失效。

### 3. 技能目录窗口管理

**有。**

`tools/skill-catalog-window/plan.ts:planSkillCatalogWindow` 对技能展示也有窗口规划逻辑。

它与动态工具发现策略一起减少每轮重新构造初始目录的情况，并允许通过后续内容告知变化。

### 4. 完整 system 与工具前缀冻结

**有条件，属于特定会话实现。**

`host/execution/turn-state-layer/prefix-freeze.ts` 中的 `FrozenTurnPrefixes` 明确针对 Bunny 主会话。

其目标是一个 segment 内的系统提示词和工具定义保持字节一致。

重新构建时机包括：

- 首次 Turn。
- Segment 重建。
- 缓存已经过期。
- 模型变化。
- 相关配置或记忆状态需要刷新。

`resolvePromptCacheTtlMs` 中还有相应缓存寿命判断。

| 路径 | 客户端采用的判断 |
|---|---|
| Messages 协议的短缓存 | 5 分钟 |
| 启用长缓存的适用请求 | 1 小时 |
| 生命周期未知的托管等路径 | 保持未知，不单凭时间强制刷新 |

这套机制不能直接推广到全部 MiniMax Code 会话。

此外，该冻结状态具有进程内生命周期，跨进程重新启动时不能简单假定继续拥有完全相同的缓存状态。

### 5. Compact 的共享前缀模式

**有条件，明确实现。**

`resolveCheckpointRequestShape` 可以选择：

```text
shared_prefix
isolated
```

共享前缀模式尽量使用主会话的：

- 系统提示词。
- 工具定义。
- 已经存在的模型消息。
- 当前请求上下文投影。
- 相应会话路由。

然后在末尾加入摘要要求。

独立模式则允许摘要使用不同的请求结构。

当共享前缀请求出现工具调用、输入溢出等问题时，可以进入相应回退路径。

### 6. 根据缓存状态选择压缩模型

**有条件，具有明确经济动机。**

`compaction-model-selection.ts` 中存在：

```text
off
cache_expired
always
```

其中 `cache_expired` 策略会考虑当前用于生成 checkpoint 的请求是否还有机会读取原模型的缓存。

当原模型缓存仍然可以复用时，使用原模型完成摘要可能具有成本优势。

当缓存已经过期，或者摘要请求本来就无法复用主会话前缀时，则可以考虑专用压缩模型。

它说明选择便宜摘要模型时，需要同时计算切换模型所损失的缓存读取收益。

### 7. 底层协议显式缓存

**有条件。**

仓库内置的相关 Pi 底层实现包括：

- `third_party/pi-mono/packages/ai/src/providers/anthropic.ts`
- `third_party/pi-mono/packages/ai/src/providers/openai-responses.ts`
- `third_party/pi-mono/packages/ai/src/providers/openai-completions.ts`

可以看到：

- Anthropic system 和工具尾部等显式缓存标记。
- 对话尾部用户消息的缓存处理。
- 长缓存寿命选项。
- OpenAI 相关会话缓存标识的条件性传递。

这里应以 MiniMax 仓库实际内置的 Pi 版本为准。不能将本报告第一节中 Pi 最新提交的全部功能直接视为 MiniMax 已经采用。

## 没查清的点

- 托管运行环境的模型网关及服务端处理未全部公开。
- `shared_prefix`、独立压缩、专用压缩模型等开关在不同部署下的实际默认组合没有完全确认。
- Bunny 专属前缀冻结机制在所有产品入口中的实际覆盖范围不确定。
- 部分窗口状态属于进程内状态。恢复原始消息可以保留文本，但无法保证所有冻结目录均跨进程重新生成出完全一致的字节。
- 未发现统一采用定时重放请求维持全部 MiniMax 会话缓存的实现。

---

# Step Code 上下文与提示词缓存

## 依据

- 本地仓库 `~/harness-study/repos/Step-Code`
- 提交 `ed1d6c0a8b63`，2026-12-22
- 根项目版本 `0.1.0`

主要代码位于：

- `packages/coding-agent/src/`，下文简写为 `agent/`
- `packages/providers/src/`，下文简写为 `providers/`

| 源码路径 | 关键符号 |
|---|---|
| `apps/cli/src/main.ts` | CLI 产品设置 |
| `agent/core/system-prompt.ts` | `buildSystemPrompt` |
| `agent/step/system-prompt.ts` | `buildStepSystemPromptAppendix` |
| `agent/core/resource-loader.ts` | 项目指令及资源加载 |
| `agent/core/sdk.ts` | `createAgentSession` |
| `agent/core/agent-session.ts` | 用户输入、上下文转换、压缩及热摘要 |
| `agent/features/step-runtime-context.ts` | 日期、Git 分支运行快照 |
| `agent/features/step-plan.ts` | `planModeProjection` |
| `agent/core/tool-search/exposure.ts` | `buildToolExposure` |
| `agent/core/compaction/compaction.ts` | `prepareCompaction`、`summarizeWarmPrefix` |
| `agent/core/compaction/trigger-policy.ts` | 压缩阈值 |
| `providers/api/simple-options.ts` | `promptCacheTtlMs` |
| `providers/api/anthropic-messages.ts` | 显式缓存断点 |
| `providers/api/openai-completions.ts` | 缓存标识与协议兼容 |

Step Code 的公开实现具有明显的 Pi 系代码结构，同时加入了大量专门针对缓存、日期、Git、计划模式和压缩的产品级处理。

## 上下文构成与顺序

### 1. 基础系统提示词

`agent/core/system-prompt.ts:83` 的 `buildSystemPrompt` 建立系统提示词。

普通路径的顺序大致如下。

1. 产品及编码助手身份。
2. 当前可用工具及说明。
3. 工具使用规则。
4. 通用行为指导。
5. 条件性的产品文档说明。
6. 附加 system prompt。
7. 项目指令文件。
8. Skills 目录。
9. Step Code 专属 appendix。
10. 当前工作目录。

`agent/step/system-prompt.ts:buildStepSystemPromptAppendix` 负责 Step Code 专属说明。

CLI 入口设置了产品相关选项，其中包括由运行时负责日期信息的模式。

所以默认 Step Code CLI 可以把当前日期从基础 system 的变化内容中分离出来。

### 2. 模型消息

典型请求可以表示为：

```text
systemPrompt
tools

已有历史

user
  当前用户输入

custom/user
  日期、Git 分支等运行上下文
  计划模式等状态提醒
  扩展注入内容

assistant
  文本、推理、工具调用

toolResult
  工具结果

……
```

`agent/core/messages.ts:convertToLlm` 承担内部消息到协议消息的转换。

包括分支摘要、压缩摘要、自定义消息、Shell 执行内容等，都可以通过对应用户级内容进入请求。

部分摘要还可以携带原始记录相关的恢复说明。

## 初始化写入

### 1. 资源和项目指令

`agent/core/resource-loader.ts` 与 Pi 的资源发现设计有相似之处。

指令候选包括：

```text
AGENTS.override.md
AGENTS.md
AGENTS.MD
CLAUDE.md
CLAUDE.MD
```

全局 agent 指令先加入，然后按照祖先目录到当前目录组织项目指令。

同样考虑了 worktree、真实路径和重复文件等情况。

项目级配置目录和全局 agent 目录可以提供：

- `SYSTEM.md`
- `APPEND_SYSTEM.md`
- skills
- extensions
- prompt templates
- 其他资源

实际配置目录名称由 Step 产品配置决定。

### 2. 创建及恢复会话

`agent/core/sdk.ts:564` 附近可以看到通过 SessionManager 恢复已有消息及分支上下文。

初始设置包括：

- 当前模型。
- 推理等级。
- 系统提示词。
- 工具集合。
- SessionManager。
- 扩展及上下文转换钩子。

随后由 `AgentSession` 管理实际输入和执行循环。

### 3. 日期和 Git 分支

`agent/features/step-runtime-context.ts` 中存在一个专门的运行上下文扩展。

它使用隐藏的自定义消息记录：

- 当前 Git 分支。
- 是否为 detached HEAD。
- 是否处于 Git 仓库之外。
- 当地日历日期。

较新版本的运行快照采用 v2 结构，带日期及可选分支。

历史会话可能拥有只记录分支的旧格式。

### 4. Skills 和工具搜索

基础系统提示词中包含可访问的 skills 目录。

工具搜索模块则根据当前工具、工具历史以及模型原生能力决定：

- 常驻工具。
- 延迟发现工具。
- 已经披露的定义。
- 需要提醒模型的目录变化。

## 后续操作如何改上下文

### 1. 新用户输入

`agent/core/agent-session.ts:3340、4280` 附近的输入处理包含：

- 命令和模板展开。
- 用户输入。
- 等待下一轮的消息。
- `before_agent_start` 扩展。
- 自定义消息。
- 条件性的系统提示词覆盖。

执行时再通过上下文转换和模型可见消息转换进入请求。

### 2. 日期和分支变化

`step-runtime-context.ts` 文件开头的注释直接描述了一个缓存问题。

早期 Git 分支信息位于系统提示词的环境部分。

如果用户切换分支，就需要在 system 中修改文字。继续沿用旧 system 又会让模型获得错误分支信息。

当前实现将分支信息设计为历史中的 runtime-context 快照。

例如：

```text
首次请求

[稳定 system]
[用户输入]
[运行上下文，分支 main，日期 D1]
```

```text
发生分支切换

[稳定 system]
[此前完整历史]
[运行上下文，分支 feature，日期 D1]
```

跨天时也可以追加最新日期。

扩展不仅会在用户输入附近检查分支，还能够在请求准备时重新读取，以便工具执行过程中发生的切换在下次推理中可见。

对于旧会话，可以继续保持原系统提示词中的历史日期，通过新的运行提醒明确当前日期。

### 3. 计划模式变化

`agent/features/step-plan.ts` 的 `planModeProjection` 负责在模型可见上下文中表达计划模式。

进入计划模式时，系统通过运行上下文及提醒告诉模型当前限制。

退出时，追加恢复正常执行的相关说明。

实际工具执行权限则可以通过运行时守卫控制。

这样，计划模式改变时不必同步重写整个系统提示词或移除一批工具 schema。

仓库有专门测试：

`packages/coding-agent/test/suite/regressions/plan-mode-prompt-cache-prefix.test.ts`

该测试针对进出计划模式时，system 和工具前缀是否继续保持稳定。

### 4. 工具结果

普通工具通过 assistant 工具调用和工具结果进入历史。

Step Code 还有额外的请求投影处理，例如：

- 超大工具结果限制。
- 图片卸载和替代。
- 已经公开的工具定义记录。
- Tool Search 发现。
- 部分上下文投影模式。

这些处理需要在普通请求和摘要请求之间尽量使用相同逻辑，否则摘要请求容易失去可复用的原始前缀。

### 5. Compact

`agent/core/compaction/trigger-policy.ts` 定义：

| 参数 | 数值 |
|---|---:|
| 默认触发比例 | 0.9 |
| 最大允许触发比例 | 0.95 |

实际触发还需要考虑模型上下文窗口、下一次输出空间等约束。

Step Code 的当前默认压缩方式与本报告所读 Pi 当前版本有一个重要差异。

`prepareCompaction` 默认可以使用摘要替代整个被压缩范围，不必始终维持一段原始最近消息。

`firstKeptEntryId` 是可选的，特定扩展、旧格式及其他路径可以保留部分历史。

摘要还会处理：

- 之前的压缩摘要。
- 已修改文件。
- 当前工作进度。
- 后续任务。
- 仍然需要的技能指令。
- 摘要大小及请求预算。
- 输入过长时的降级策略。

### 6. Resume 和运行上下文恢复

会话恢复时根据已有分支和压缩检查点重建模型可见消息。

日期和 Git 分支快照也可以从历史恢复。

如果最新实际环境已经发生变化，可以在新的请求末尾加入最新提醒。

`git-runtime-context-cache-prefix.test.ts` 专门覆盖相关缓存前缀行为。

## 提示词缓存相关处理

### 1. Git 与日期移出易变的 system 部分

**有，明确设计。**

这里的关键目标非常具体。

```text
固定系统提示词
+
必要时追加新的运行上下文
```

跨天和切换分支通常不需要重新生成请求开头的身份、工具说明和完整项目指令。

### 2. 保持计划模式切换前后的前缀一致

**有，包含专门回归测试。**

`step-plan.ts` 中明确说明，要避免计划模式变化引起 system prompt 和工具列表重写。

运行时限制工具实际能力，模型通过提醒获得模式变化。

对于计划与执行经常交替的编码任务，这种设计具有较高实际价值。

### 3. 工具定义冻结与顺序恢复

**有条件。**

`agent/core/tool-search/exposure.ts:156–230` 有针对原生工具模式的处理。

已经交付过的常驻工具可以继续使用对应历史定义。

当工具暂时离开实际注册表时，工具暴露过程还会根据历史记录恢复其相对排列位置。

这一逻辑与 ZCode 的常驻工具暴露机制具有相近的缓存考虑。

### 4. Warm-prefix Compact

**有，Step Code 中非常值得研究的机制。**

核心函数为：

`agent/core/agent-session.ts:2167` 的 `_warmSummaryRequest`。

它检查是否仍具备使用现有会话缓存生成摘要的条件。

主要条件包括：

- 存在最近一次真实模型请求。
- 当前 session 与此前请求一致。
- 供应商一致。
- 模型一致。
- 请求年龄没有超过预计缓存寿命的安全范围。
- 当前没有开启不适合重放的上下文投影模式。

对于已经因为上下文溢出而触发的相应路径，可以直接跳过这一热缓存优化。

接下来，它重新生成与普通请求尽量一致的输入。

```text
SessionManager.buildSessionContext()
→ agent.transformContext()
→ agent.convertToLlm()
→ Tool Search 工具投影
→ 图片卸载处理
→ 获取当前 systemPrompt
→ 恢复原请求的推理配置
→ 构建热摘要请求
```

源码注释直接说明，跳过普通请求使用的上下文钩子，可能导致摘要发送的是供应商从未缓存过的内容。

这比简单复制历史消息更深入，因为真正参与缓存的是最后一次模型请求的实际表示。

### 5. 保留推理配置

**有。**

`_warmSummaryRequest` 还会携带此前使用的：

- `thinkingLevel`
- `thinkingBudgets`

源码说明，如果摘要请求改变了推理配置，可能从请求最前端就使缓存失效。

因此，优先保持此前配置。在输出长度或其他条件要求降级时，再尝试关闭相应思考能力。

### 6. 跳过一次性摘要的最终缓存写入

**有。**

`agent/core/compaction/compaction.ts:888–908` 的热摘要调用使用：

```ts
skipFinalCacheWrite: true
```

同时保留适用的原有缓存策略。

`providers/api/anthropic-messages.ts:1346` 附近可以看到相应的历史缓存断点选择逻辑。

常规请求可以推进缓存断点到当前对话尾部。

热摘要请求则应尽量读取此前已经缓存的历史，并避免让一次性的摘要任务提示成为新的主要缓存尾部。相应分支可以向前选择已有消息作为断点，包括符合条件的助手历史。

对于无法使用热前缀的冷摘要分支，可以使用：

```ts
cacheRetention: "none"
```

### 7. 预估缓存寿命

**有，但属于客户端估计。**

`providers/api/simple-options.ts:promptCacheTtlMs` 根据接口及缓存保留模式提供参考寿命。

| 模型协议或设置 | 客户端估计 |
|---|---:|
| Anthropic 短缓存 | 5 分钟 |
| Anthropic 长缓存 | 1 小时 |
| 其他服务端管理的普通缓存 | 30 分钟 |
| 适用的长缓存 | 24 小时 |

热摘要使用约 90% 的寿命作为安全范围。

这些值用于决定优化是否值得尝试，不能理解为所有兼容服务都承诺了这些有效期。

### 8. Step 原生模型请求

**显式缓存标识存在条件，默认是否发送不确定。**

`agent/features/step-provider/index.ts:64` 使用 `openai-completions` 协议路径。

`providers/api/openai-completions.ts:831` 对 `prompt_cache_key` 的发送存在条件。

例如：

- 特定官方接口且未关闭缓存。
- 启用了长缓存并且兼容能力允许。

其他兼容路径还可能具有内容块缓存标记。

因此，发现 Step Code 内部存在这些通用协议处理，并不能证明普通 Step 原生模型请求一定发送了显式缓存标识。

即使没有该字段，仍然可以通过稳定的系统提示词、工具定义、日期提醒和完整历史前缀利用服务端可能提供的自动缓存。

### 9. 本地上下文计算缓存

**有，需要与模型缓存区分。**

`agent/core/agent-session.ts:1895` 附近的 `_cachedClmContext` 等逻辑会依据内容摘要、revision 等复用本地上下文计算结果。

这可以减少重复转换和本地计算工作。

它有助于保持请求投影一致，但不等于模型服务端的 prompt cache 命中。

## 没查清的点

- Step 原生服务的真实缓存寿命、前缀路由规则和断点支持情况无法从兼容客户端代码确认。
- 某些第三方模型可以使用通用 provider 层的显式缓存参数，不能将其行为直接视为 Step 原生接口的默认行为。
- 上下文投影启用后的所有缓存复用路径未完全覆盖。
- 跨进程恢复后，是否仍然满足 `_lastRequest` 等热摘要要求，取决于实际运行状态和恢复路径。
- 未发现与 Pi 完全相同的统一空闲缓存续期成本决策实现。

---

## 横向观察（本 harness 执行者视角）

### 一、共性

阅读完这八个实现后，我认为最重要的共性是：

**一个成熟的 coding harness 通常需要同时管理历史真实性、当前模型可见状态和请求前缀稳定性。**

这三件事相互关联，又各有独立的工程问题。

一个较完整的模型请求构造过程可以抽象为：

```text
                  内置系统模板
                  用户配置
                  项目指令
                  Skills
                  MCP
                  工具注册表
                  当前运行环境
                        │
                        ▼
               计算当前生效状态
                        │
会话历史 ────────► 选择有效上下文
                        │
                        ▼
                比较已发送状态
                        │
                        ▼
               产生必要增量和提醒
                        │
                        ▼
                规范化消息及工具
                        │
                        ▼
                 Provider 适配
                        │
                        ▼
             缓存断点、路由、有效期
                        │
                        ▼
                    模型请求
```

八个项目之间的主要区别，在于它们把哪些职责放在同一模块，以及哪些状态能够跨轮、跨压缩和跨进程保留。

### 二、八个对象的核心机制对比

| 对象 | 基础系统指令 | 动态上下文 | 工具变化策略 | Compact 缓存策略 |
|---|---|---|---|---|
| Pi | 结构化 section | 中途 system 更新、自定义消息 | 工具增减及能力相关投影 | 一次性摘要关闭显式缓存保留 |
| Codex | Developer 基础指令和 WorldState | 状态差异、独立提醒 | 增量声明、命名空间差异、延迟发现 | 部分路径维持原请求参数并重建窗口 |
| dsh | 可排序插件 section | user runtime snapshot、中途 system 更新 | 工具历史及协议能力投影 | 主动重放原请求前缀 |
| OpenCode | 两段 system 和指令基线 | 指令增量通知 | 工具快照及协议增量 | 完整历史摘要、后台预计算 |
| Kimi Code | Profile 绑定的 system | 多种 user reminder | 冻结顶层基线、动态发现 | 用量锚点及历史前缀复用 |
| ZCode | 分段 system 和持久化快照 | 运行公告、请求前公告 | 常驻工具定义和顺序冻结 | 共用工具投影，跳过最终写入 |
| MiniMax Code | 宿主层组合 system | 按窗口冻结的隐藏提醒 | 工具和技能目录窗口管理 | 可选共享前缀与压缩模型决策 |
| Step Code | 基础 system 加产品 appendix | 日期、分支、模式运行提醒 | 常驻工具冻结及工具搜索 | 复现原请求的热摘要 |

### 三、对于 AGENTS.md，八个项目的做法并不相同

| 对象 | 主要进入位置 | 更新方式 |
|---|---|---|
| Pi | system 的 `project_context` | section 差异或重新构造 |
| Codex | user 上下文 | WorldState 增量 |
| dsh | 真实输入之后的用户级项目提醒 | 目录作用域和已发送内容比较 |
| OpenCode | 初始 Instructions | 后续指令通知 |
| Kimi Code | 用户级 reminder | 文件路径、内容摘要、作用域变化 |
| ZCode | meta user 公告 | 指令公告变化 |
| MiniMax Code | 组合后的基础 system | 受宿主、窗口和运行模式影响 |
| Step Code | system 中的项目上下文 | 系统构建及相应扩展处理 |

这直接影响了项目指令变化时的缓存代价。

假设某个项目指令位于 10 万上下文的最前部，那么即使只修改了一行，也可能影响它后面的全部模型历史复用。

如果项目指令以追加的变化通知形式进入后部，那么此前历史可以保持原样。

但后者存在另一个语义问题。模型仍然看得见旧指令，需要清楚地表达哪些内容已经被替代、哪些内容已经失效。

dsh 和 Codex 在这一方面都值得深入研究。

### 四、对「保缓存」手法的归纳

#### 1. 根据变化频率排列内容

这是最低成本、最容易首先实现的手法。

推荐的逻辑排列大致如下。

```text
跨项目不变的身份和通用规则
↓
跨会话相对稳定的工具定义
↓
用户长期设置和技能目录
↓
项目级指令
↓
会话级环境
↓
历史对话
↓
本次运行变化
↓
当前用户输入或工具结果
```

具体协议中，工具和系统指令可能具有自己的固定排列约束。

这项设计的目的，是让最容易发生变化的内容尽量少影响前方的稳定部分。

OpenCode 的 `session/context.ts` 和 dsh 的 `SECTION_ORDERS` 是非常直接的参考实现。

#### 2. 将动态内容从 system 中分离

适合分离的内容包括：

- 当前时间。
- 当前日期。
- 当前 Git 分支。
- 当前工作目录变化。
- 后台任务运行情况。
- 最新工具状态。
- 当前计划模式。
- 最近发现的子目录指令。
- 当前上下文剩余预算。

这些内容可以通过需要时追加的 reminder 或状态消息告诉模型。

Step Code 的 Git 分支、日期和计划模式是很具体的案例。

#### 3. 建立「已经告诉模型什么」的状态

这一点比单纯管理当前系统状态更重要。

Harness 需要同时知道：

```text
当前实际状态
+
当前上下文已经告诉模型的状态
+
当前模型协议允许怎样更新状态
```

由此得到：

```text
需要补充给模型的最小变化
```

对应实现包括：

- Pi 的 `diffSystemPromptSections`。
- Codex 的 WorldState。
- dsh 的 `assembleSystemAdmission`。
- OpenCode 的 `InstructionState`。
- Kimi Code 的 Reminder 和工具基线。

如果只保留当前状态，每轮通常只能重新渲染全部提示词。

如果还保留模型已经见过的状态，就可以做更多增量优化。

#### 4. 冻结已经发送过的内容

另一条工程路线是冻结实际发送过的前缀。

```text
窗口开始
  生成并冻结 A

窗口内部
  一直发送同一个 A
  变化通过额外提醒处理

窗口结束
  压缩、模型切换或明确重置
  允许生成新的 B
```

代表实现包括：

- ZCode 的持久化 system 快照。
- Kimi Code 的冻结顶层工具基线。
- MiniMax 的 Memory、PTC 和工具目录冻结。
- Step Code 的常驻工具定义冻结。

冻结机制能够提高字节一致性。

但需要专门设计撤销、失效和重新建立条件，尤其是权限变化、工具失效以及用户明确更新规则的情况。

#### 5. 保持工具 schema 和排列稳定

这是容易被低估的缓存问题。

在一些模型协议里，工具声明处于提示词最前面的区域。工具 schema 发生变化，影响范围可能比修改最后几条用户消息大得多。

值得采用的措施包括：

- 固定工具名称顺序。
- 固定 JSON Schema 序列化。
- 去除不参与模型调用的运行时字段。
- 避免把当前路径、时间戳放入工具描述。
- 延迟加载低频工具。
- 使用统一工具搜索入口。
- 采用工具增量声明。
- 冻结已经交付的常驻工具定义。
- 将工具暂时不可用的状态转成后续提醒。

不同项目对此采取了不同程度的限制。

| 实现 | 主要取舍 |
|---|---|
| Pi | 尽可能利用协议表达工具变化 |
| Codex | 维护完整的工具增量状态及命名空间 |
| dsh | 根据模型能力决定重新建立工具基线的范围 |
| Kimi Code | 顶层工具稳定性优先，部分新增工具可能暂时不可调用 |
| ZCode、Step Code | 冻结原生常驻工具及排列 |
| MiniMax Code | 以压缩窗口管理直接工具和延迟目录 |

#### 6. 显式设置 cache breakpoint

支持显式断点的模型可以考虑如下结构。

```text
[工具定义]              ← 缓存断点 1
[通用系统指令]          ← 缓存断点 2
[项目及会话系统指令]    ← 缓存断点 3
[历史至最新工具结果]    ← 缓存断点 4
```

每个断点划分出不同复用范围。

例如，工具定义和通用系统指令可能跨项目复用，项目指令可能在同一个项目内复用，完整历史则主要服务于当前会话。

OpenCode 的 `ai/cache-policy.ts` 将这一策略抽象得非常完整。

Pi、Kimi Code、ZCode 和 Step Code 也具有对应的协议级处理。

#### 7. 缓存标识、缓存断点、上下文续接分别管理

这三个概念需要严格区分。

| 机制 | 主要作用 |
|---|---|
| `prompt_cache_key` 等路由标识 | 帮助一组相关请求获得缓存亲和性 |
| `cache_control` 或缓存断点 | 指定供应商可以缓存、复用的内容边界 |
| `previous_response_id` 等续接能力 | 让请求可以引用此前状态并传输新增内容 |
| TTL | 控制或请求缓存保存时间 |
| 本地 prompt snapshot | 保证客户端能够重建相同的提示内容 |
| 本地历史投影缓存 | 减少本地转换和重复计算 |

这些机制可以同时工作。

例如，客户端使用相同缓存标识，但不断修改 system 最前面的内容，仍然可能无法获得有效的公共前缀。

OpenAI 公开的[提示词缓存说明](https://developers.openai.com/api/docs/guides/prompt-caching)也强调前缀匹配和静态内容前置等原则。

#### 8. 将 Compact 本身当成一次需要优化的模型请求

这是本次研究中一个很重要的发现。

压缩通常发生在历史已经很长的时候。假设当前已有 15 万输入上下文，此时再使用完全不同的 system prompt 和工具集合调用一个摘要模型，可能需要重新处理大量输入。

几种策略的比较如下。

| 方案 | 潜在收益 | 潜在代价 |
|---|---|---|
| 独立摘要请求 | 简单，可以使用其他模型 | 可能无法读取原会话前缀缓存 |
| 重放主请求前缀 | 有机会读取大量现有缓存 | 必须维持工具、历史及参数兼容 |
| 跳过最终一次性缓存写入 | 减少无后续价值的写入 | 需要适配器支持 |
| 后台提前生成摘要 | 降低正式压缩时的等待 | 需要控制摘要失效及历史变化 |
| 根据缓存是否过期选择摘要模型 | 兼顾模型价格和缓存收益 | 需要成本与寿命估计 |

具体实现上：

- dsh 提供了非常直接的原前缀重放。
- OpenCode 提供了提前生成、到期再安装的后台摘要。
- Step Code 尽量重现原真实请求的完整转换过程。
- ZCode 复用主循环工具投影并控制最终写入。
- MiniMax Code 可以根据缓存状态选择是否使用专用压缩模型。
- Pi 的当前版本则明确限制一次性摘要的缓存保留。

这些都是可以独立学习的设计。

#### 9. 将压缩视为新的缓存窗口边界

压缩会改变历史开头，因此可以把会话划分成多个窗口。

```text
Window 1

[稳定前缀 A]
[U1 A1 T1 A2 U2 A3 ……]
          │
          │ 压缩
          ▼
Window 2

[稳定前缀 B]
[摘要 1]
[保留内容]
[U3 A4 T2 A5 ……]
          │
          │ 压缩
          ▼
Window 3

[稳定前缀 C]
[摘要 2]
[后续内容]
```

对于一个窗口内部，尽可能维持追加式历史。

对于窗口之间，则允许重新建立：

- 最新系统指令。
- 当前工具目录。
- 已更新的 Skills。
- 最新项目说明。
- 新的 Memory 摘要。
- 当前权限及工作环境。
- 新的推理配置基线。

这种划分能够降低冻结策略带来的信息陈旧问题。

#### 10. Resume 必须具有确定性

Resume 是最容易在无意中破坏缓存的环节之一。

即使 session 文件完全没有改动，以下实现也可能造成不同的请求。

- 根据新版本模板重新拼接整段 system。
- MCP 初始化完成的先后顺序不同。
- 重新生成随机消息标识。
- 恢复时重新格式化工具结果。
- 使用不同的截断边界。
- 将当前时间重新写到历史开头。
- 对缺失工具结果进行非确定性修复。

相关解决方案包括：

- Codex 的确定性合成工具结果及历史重建。
- Pi 的分支工具声明恢复。
- ZCode 的持久化 system 快照。
- dsh 的事件、surface 和已接纳状态恢复。
- OpenCode 的指令基线与历史更新恢复。

#### 11. 缓存续期需要经济判断

Pi 和 OpenCode 都有明确的主动续期相关实现。

从工程角度看，合理的续期判断至少需要以下信息。

```text
当前可复用的输入长度
缓存读取价格
重新处理输入的价格
缓存寿命
本次续期的输出成本
用户继续当前会话的概率
```

大致可以使用：

```text
预期节省
=
继续使用概率 × 缓存失效后的额外成本
− 续期请求成本
```

如果续期本身已经频繁触发重新写入，那么继续续期可能适得其反。

Pi 的预期收益门槛和 OpenCode 根据读写量停止续期的机制，都有参考价值。

#### 12. 必须观测真正的缓存变化

最终，源码写得再仔细，也需要用实际请求验证。

Kimi Code 的 `trackCacheBreak` 给出了一个很值得借鉴的方向。

一个 harness 可以在不记录提示词正文的前提下，维护以下诊断信息。

| 指标 | 用途 |
|---|---|
| System 各 section 内容摘要 | 判断哪一段系统提示发生变化 |
| 工具目录摘要及排列摘要 | 判断工具是否破坏前缀 |
| 历史前缀摘要 | 判断已有历史是否被重写 |
| 缓存读取量 | 判断实际复用量 |
| 缓存写入量 | 判断新增缓存成本 |
| 上一次请求总输入规模 | 估算当前本应复用的历史范围 |
| 距离上次请求的时间 | 判断是否可能自然过期 |
| 当前模型和协议类型 | 排除模型切换导致的正常失效 |
| 压缩窗口编号 | 排除正常的窗口重建 |
| 请求类型 | 区分普通推理、摘要、预热和后台请求 |

仅看全局缓存命中率很难定位问题。

更有用的问题是：

> 当前请求与上一条已经成功发送的请求，从哪一个部分开始不再相同？这一处变化是否必要？

### 五、八个项目的保缓存能力矩阵

下表中的「有条件」表示存在明确代码路径，但需要对应协议、配置、模型或运行模式支持。「未发现」仅限本次检查的公开代码。

| 机制 | Pi | Codex | dsh | OpenCode | Kimi Code | ZCode | MiniMax Code | Step Code |
|---|---|---|---|---|---|---|---|---|
| 明确考虑静态内容前置 | 有 | 有 | 有 | 有 | 有 | 有 | 有 | 有 |
| 系统或项目指令差异更新 | 有 | 有 | 有 | 有 | 有 | 有 | 有条件 | 有条件 |
| 动态运行提醒独立注入 | 有 | 有 | 有 | 有 | 有 | 有 | 有 | 有 |
| 工具定义稳定性处理 | 有 | 有 | 有 | 有 | 有 | 有 | 有 | 有 |
| 原生历史工具增量 | 有条件 | 有条件 | 有条件 | 有条件 | 有条件 | 有条件 | 有条件 | 有条件 |
| 明确的内容块缓存断点 | 有条件 | 主路径未发现 | 原生路径未发现 | 有条件 | 有条件 | 有条件 | 有条件 | 有条件 |
| 显式缓存路由标识 | 有条件 | 有 | 原生路径未发现 | 有条件 | 有条件 | 未确认 | 有条件 | 有条件 |
| 完整 system 持久化冻结 | 部分状态 | 部分状态 | 部分状态 | 指令基线 | Profile 快照 | 有 | 特定模式 | 部分状态 |
| 摘要请求主动复用原前缀 | 未确认完整复用 | 有条件 | 有 | 有 | 有 | 有 | 有条件 | 有 |
| 控制一次性摘要缓存写入 | 有 | 未确认 | 未确认 | 未确认 | 未确认 | 有 | 未确认 | 有 |
| 后台预计算压缩 | 未确认 | 有条件 | 未确认 | 有 | 未确认 | 未确认 | 未确认 | 未确认 |
| 专门的主动缓存续期 | 有 | 启动预热 | 未发现 | 有条件 | 未发现 | 未发现 | 未发现 | 未发现 |
| 专门的缓存异常下降检测 | 部分提示 | 未确认 | 未确认 | 部分观测 | 有 | 未确认 | 未确认 | 未确认 |

### 六、如果由我设计一个 coding harness，优先借鉴哪些部分

结合这八个实现，我会按照下面的优先级学习和落地。

| 优先级 | 设计 | 最值得阅读的实现 |
|---|---|---|
| P0 | 会话历史与模型请求投影分离 | Pi `session-manager.ts`、dsh `surface.ts` |
| P0 | 稳定的系统提示词布局 | OpenCode `session/context.ts`、dsh `system-prompt` |
| P0 | 工具 schema 和顺序稳定 | Pi `transcript.ts`、Kimi `toolSelectService.ts` |
| P0 | 动态环境使用后置提醒 | Step `step-runtime-context.ts` |
| P0 | 确定性恢复、截断与工具配对 | Codex `context_manager/normalize.rs` |
| P1 | 系统状态增量更新 | Pi `diffSystemPromptSections`、dsh `admission.ts` |
| P1 | 统一的状态变化管理 | Codex WorldState |
| P1 | 显式缓存断点策略 | OpenCode `cache-policy.ts` |
| P1 | 热前缀压缩 | dsh `summarizer.ts`、Step `_warmSummaryRequest` |
| P1 | 缓存异常诊断 | Kimi `requestObservation.ts` |
| P2 | 跨进程持久化前缀快照 | ZCode `prompt-snapshot.ts` |
| P2 | 按窗口冻结高频变化内容 | MiniMax `window-frozen-reminder.ts` |
| P2 | 根据成本进行缓存续期 | Pi `cache-warming.ts` |
| P2 | 后台摘要及压缩模型决策 | OpenCode `compaction.ts`、MiniMax `compaction-model-selection.ts` |

对于第一档的三个项目，我认为可以重点关注各自最有学习价值的部分。

**Pi 适合学习如何把这些能力做成一个小而清晰、允许扩展的 Agent 运行时。**

尤其值得研究结构化 system section、工具声明历史、协议兼容投影，以及缓存续期的经济决策。

**Codex 适合学习复杂运行时如何持续管理模型已经见过的状态。**

尤其值得研究 WorldState、独立上下文角色、增量工具、确定性历史恢复、推理配置及压缩窗口。

**dsh 适合学习如何将上述问题拆分成可以独立演进的插件和会话子系统。**

尤其值得研究系统 section 排序、指令接纳、动态上下文投影、事件与有效历史分离，以及摘要请求复用原会话前缀。

最终可以将本次研究浓缩成四条设计原则。

1. **尽量让已经发送过的有效前缀保持稳定。**
2. **将变化表达在当前历史位置，并明确旧状态何时失效。**
3. **把压缩、恢复、工具变化和模式切换都纳入缓存生命周期管理。**
4. **通过实际请求的一致性和供应商返回的缓存用量验证优化效果。**

在这八个 harness 中，真正深入的 prompt cache 优化已经超出了设置某个缓存参数的范围。它涉及整个 Agent 如何组织状态、表达变化、生成历史、恢复执行和选择模型请求。
