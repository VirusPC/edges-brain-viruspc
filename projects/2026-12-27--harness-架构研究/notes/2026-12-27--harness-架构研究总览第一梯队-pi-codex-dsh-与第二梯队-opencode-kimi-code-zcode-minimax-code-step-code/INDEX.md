# Harness 架构研究总览：第一梯队 Pi / Codex / dsh 与第二梯队 OpenCode / Kimi Code / ZCode / MiniMax Code / Step Code

> 信息截至 **2026-12-27（北京时间）**。仓库、许可证、star 数和目录结构都按当天 GitHub 接口和浅克隆的源码核对过；star 数会变，后续阅读时以当时为准。本篇是项目启动时的总览，不是逐个拆完源码后的结论。

## 研究目标与筛选标准

目标是**学习 Harness 的代码架构**：看清楚一个编码 Agent 从「收到用户输入」到「调用模型、执行工具、把结果塞回上下文、必要时压缩或分叉会话」这一整条链路，各个项目分别怎么切模块、怎么划边界。重点不是比谁跑分高，也不是选一个日常工具。

筛选时用了三条标准：

- 源码公开，能直接 clone 下来读。
- 结构清楚，能找到明确的阅读入口，而不是功能一层层堆上去。
- 各自代表一种典型的架构做法，放在一起能看出不同取舍。

按这个标准，OpenClaw 不作为架构教材：它是功能堆得很重的常驻个人 Agent 运行时，整体难以把握，社区里批评它臃肿的声音也多。Hermes Agent 同样偏重，之前实测不含测试也有上百万行非空代码。这两类项目这次不列入研究对象。

分档由 peng cheng 指定：

- **第一梯队重点**：Pi、OpenAI Codex、DeepSeek Harness（dsh）。
- **第二梯队重点**：OpenCode、Kimi Code、ZCode、MiniMax Code、Step Code。

## 八个 Harness 一览

| 梯队 | Harness | 官方仓库 | 主要语言 | 许可证 | star（2026-12-27） | 一句话定位 |
| --- | --- | --- | --- | --- | --- | --- |
| 一 | Pi | [earendil-works/pi](https://github.com/earendil-works/pi) | TypeScript | MIT | 129,798 | 小内核的 Agent 工具箱：统一 LLM API、agent loop、TUI、编码 CLI |
| 一 | OpenAI Codex | [openai/codex](https://github.com/openai/codex) | Rust | Apache-2.0 | 140,132 | 终端编码 Agent，重操作系统级沙箱和对外协议 |
| 一 | DeepSeek Harness（dsh） | [deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) | TypeScript | MIT | 300,638 | 「一切皆插件」，基于 Cordis；仍是开发者预览版 |
| 二 | OpenCode | [anomalyco/opencode](https://github.com/anomalyco/opencode) | TypeScript 核心 + Rust 客户端 | MIT | 236,545 | 开源编码 Agent，核心跑在服务端，多客户端接入 |
| 二 | Kimi Code | [MoonshotAI/kimi-code](https://github.com/MoonshotAI/kimi-code) | TypeScript | MIT | 8,497 | 月之暗面的终端编码 Agent，引擎用依赖注入和作用域组织 |
| 二 | ZCode | [zai-org/ZCode](https://github.com/zai-org/ZCode) | TypeScript | Apache-2.0 | 9,307 | 智谱 Z.ai 的 AI 编程工作台：桌面、浏览器、终端三种形态同一仓库 |
| 二 | MiniMax Code | [MiniMax-AI/minimax-code](https://github.com/MiniMax-AI/minimax-code) | TypeScript | MIT（第三方组件另有许可） | 4,167 | MiniMax 的开源编码 Harness 和本地运行时，基于 Pi 改造 |
| 二 | Step Code | [stepfun-ai/Step-Code](https://github.com/stepfun-ai/Step-Code) | TypeScript | MIT | 1,045 | 阶跃星辰的终端编码 Agent，由 Pi 衍生 |

## 第一梯队重点

### Pi

- **定位**：README 自称「AI agent toolkit: unified LLM API, agent loop, TUI, coding agent CLI」。内核刻意保持小，sub-agent、plan mode 这类能力不内置，交给扩展去做。
- **核心架构范式**：小内核 + 进程内 TypeScript 扩展。扩展可以注册工具、拦截事件、改压缩逻辑。
- **源码入口**：
  - `packages/agent/src/agent-loop.ts`：通用 agent loop，同目录还有 `agent.ts`、`stream-fn.ts`、`types.ts`，整个 `packages/agent/src` 约 2.5k 行。
  - `packages/coding-agent/src/core/`：编码产品层，里面有 `agent-session.ts`、`compaction/`、`extensions/`（扩展加载器）、`session-manager.ts`、`skills.ts`、`tools/`。
  - 其他包：`ai`（统一 LLM API）、`tui`、`mcp`、`codemode`（只允许调用注入工具的沙箱 JS 执行）、`durable`（持久会话/任务运行时）。
- **为什么放第一梯队**：它是后面几个国产 Harness 的共同源头。MiniMax Code 把 Pi 的源码整个放进了 `third_party/pi-mono`，Step Code 在许可证说明里写明由 Pi 衍生，Kimi Code 内置的 `packages/pi-tui` 保留着 Pi 作者 Mario Zechner 的 MIT 版权声明。读懂 Pi，再看这三个会省很多力气。

### OpenAI Codex

- **定位**：终端编码 Agent，Rust 实现，仓库很大，按 crate 拆得很细。
- **核心架构范式**：操作系统级沙箱 + 协议解耦。命令执行交给各平台的沙箱机制，核心能力通过 app-server 以协议形式暴露给 IDE、桌面端等外部客户端。
- **源码入口**：
  - `codex-rs/core/src/`：会话、工具执行、压缩（`compact*.rs`）、执行策略（`exec_policy`）、hooks 等。
  - `codex-rs/sandboxing/src/`：`bwrap.rs`、`linux*.rs`、`seatbelt*.rs`（macOS）、`windows*.rs`，以及 `manager.rs`、`policy_transforms.rs`。
  - `codex-rs/app-server/`、`app-server-protocol/`：对外协议和服务。
  - `codex-rs/execpolicy/`：命令执行策略；`codex-rs/rollout/`：会话记录。
- **重点拆解**：沙箱策略如何从配置变成各平台的实际限制；审批和执行策略怎么配合；app-server 协议怎么把核心和界面分开。

### DeepSeek Harness（dsh）

- **定位**：DeepSeek 的开源 Agent Harness，口号是「Everything is a Plugin」。README 明确说处于开发者预览，会有不兼容变更。
- **核心架构范式**：基于 [Cordis](https://github.com/cordiverse/cordis) 的插件树。官方架构文档的说法是：模型适配器、工具注册表、会话日志、agent loop 本身都是插件；不存在需要打补丁的特权内核；插件注册的东西会在插件卸载时撤销。运行中的 dsh 是一棵插件树，由 profile 按顺序叠加组合包组成。
- **源码入口**：
  - [docs/architecture.zh.md](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/architecture.zh.md)：先读这篇。
  - `packages/core/`：`agent`、`agent-loop`、`session`、`session-store`、`scope`、`tools`、`tool-registry-native`、`tool-registry-ptc`、`system-prompt`。
  - 其他相关包：`compaction`、`sandbox`、`guard`、`subagent`、`acp`、`sdk`。
- **重点拆解**：插件如何声明依赖和生命周期；会话日志作为事实来源怎么组织；同一套内核如何组合出 Web、无头、SDK、ACP 等不同形态。
- **已有材料**：dsh 的用法和插件架构学习在 [dsh Project](../../../2026-11-09--dsh/INDEX.md)，可以先翻那里的笔记。

## 第二梯队重点

### OpenCode

- **核实结果**：官方仓库 [anomalyco/opencode](https://github.com/anomalyco/opencode)，MIT，官网 [opencode.ai](https://opencode.ai)。GitHub 按字节统计的第一语言现在是 Rust，但核心 `packages/core` 和 `packages/server` 是 TypeScript。Rust 部分是 `packages/cli-rs`（README 写明是 Rust 写的 CLI 和 TUI，作为 TypeScript `opencode` 服务端的 HTTP 客户端，二进制叫 `opencode-native`，尚未随发行版发布）和 `packages/ai-rs`（Rust 版多模型 SDK）。
- **架构特点**：客户端和服务端分离，核心逻辑在服务端，多种客户端通过 HTTP 接入。核心目录里能看到 `session`、`permission.ts`、`agent.ts`、`plugin.ts`、`mcp`、`skill`、`codemode` 等模块。
- **对照看点**：和 Codex 的 app-server 比，两者都把核心和界面分开，但协议和进程模型不同；和 Pi 比，OpenCode 把更多能力（权限规则、多种 agent 模式）放进了核心。

### Kimi Code

- **核实结果**：官方仓库 [MoonshotAI/kimi-code](https://github.com/MoonshotAI/kimi-code)，MIT，TypeScript，文档在 [kimi.com/code/docs](https://www.kimi.com/code/docs/)。旧的 Python 版 [MoonshotAI/kimi-cli](https://github.com/MoonshotAI/kimi-cli) 已归档，说明里指向 kimi-code。是完整开源仓库，不是只发二进制。
- **架构特点**：
  - `packages/agent-core-v2` 的包描述是「The unified agent engine for Kimi (v2 — DI × Scope architecture)」，也就是用依赖注入和作用域组织引擎；它的文档说明内部用 XState 状态机，并把事件分成命令、事实、数据流三类。
  - `packages/core` 是「不带依赖注入的 loop、llm、tool、store 运行时」，其中 `llm` 模块把自己限定为「一次请求」，用协议流水线屏蔽不同厂商协议的差异。
  - 外围有 `acp-server`、`kap-server`、`klient`（可走 ipc 或内存传输的客户端 SDK）、`node-sdk`、`remote-control`，应用层有 `apps/desktop`、`apps/vis`、`apps/vscode`。
  - README 列出的能力包括单文件分发、视频输入、`coder` / `explore` / `plan` 子 Agent、生命周期 hooks、插件市场和 ACP。
- **对照看点**：同一仓库里同时有「不带 DI 的 core」和「DI × Scope 的 agent-core-v2」，适合看引擎为什么要引入依赖注入；状态机驱动的 loop 和 Pi 的普通循环写法可以对照。

### ZCode

- **核实结果**：官方仓库 [zai-org/ZCode](https://github.com/zai-org/ZCode)，Apache-2.0，TypeScript，官网 [zcode.z.ai](https://zcode.z.ai/)。README 写明「本仓库包含客户端、后端服务、共享 UI，以及 Agent CLI 与运行时源码」，最新记录的版本是 2026-12-07 的 v4.2.0。仓库最后一次推送是 2026-12-07，比其他几个晚一些。
- **架构特点**：
  - 这是一个完整产品仓库，不只是 CLI。`docs/architecture/zcode-code-architecture-overview.md` 描述的进程模型是：Electron 主进程只做调度；每个工作区窗口有且只有一个 Window Host；每个 workspaceKey 最多一个 `zcode-cli` 进程，通过 stdio 连接；会话的权威状态在 CLI 里，渲染进程不保存第二份。
  - Agent CLI 在 `apps/zcode-cli/`，其 `packages/core/src` 下有 `agent`、`compact`、`context`、`hooks`、`mcp`、`memory`、`permission`、`plugin-reference`、`session-context`、`skills`、`subagent`、`tool`、`workflow` 等目录；设计文档在 `apps/zcode-cli/docs/design/v2/`。
  - 仓库里还有大量产品文档（`docs/` 下几百个文件），读的时候要先圈定范围。
- **对照看点**：桌面端、Web、远程工作区（SSH / WSL / Docker）共用一个 CLI 运行时，适合看「多界面共用一个 Agent 核心」时进程和状态怎么划分。代价是仓库很大，不适合从头通读。

### MiniMax Code

- **核实结果**：官方仓库 [MiniMax-AI/minimax-code](https://github.com/MiniMax-AI/minimax-code)，TypeScript，官网 [code.minimax.cn](https://code.minimax.cn/about)，命令名 `mcode`，仓库版本 0.8.5。自带技术报告 [arXiv:2612.13801](https://arxiv.org/abs/2612.13801)。
- **开源范围**：第一方代码默认 MIT，但 `third_party/sandbox-runtime` 保持 Apache-2.0，Pi 衍生代码保留原声明。`docs/open-source-status.md` 说明公开仓库包含终端 TUI、无头 CLI、ACP 和进程内运行时，但排除了内部生成的 IDL、桌面端 HTTP 入口和只在云端执行器里用的实现。所以它是**部分公开的源码视图**，不是全部产品代码。
- **架构特点**：
  - `docs/architecture.md` 给出的调用链是：`TUI / exec / ACP → CliService → local Applications → Session / Turn / Agent services → Pi / model providers / local tools`。
  - `third_party/pi-mono` 以源码形式引入 Pi（基线是 v0.79.1），说明里写的原因是方便自己打补丁、验证和发布 agent loop 修复，不用等上游发版。
  - README 强调的能力：默认开启的 QuickJS WebAssembly 程序化工具调用（`run_code`）、面向缓存的自动压缩、Bunny 协调器（预览，用 SQLite 记录工作状态）、TypeScript 和 Python SDK、ACP 服务端、操作系统沙箱。
- **对照看点**：一个厂商怎样在 Pi 之上加产品层（运行时服务、PTC、协调器），以及哪些改动是通用的、哪些是产品特有的。

### Step Code

- **核实结果**：官方仓库 [stepfun-ai/Step-Code](https://github.com/stepfun-ai/Step-Code)，MIT，TypeScript，命令名 `step`，文档在阶跃开放平台（如 [StepPage 参考](https://platform.stepfun.ai/docs/en/step-code/reference/steppage)）。GitHub 仓库没有填描述和主页，但 README、安装脚本和组织名都能对上是阶跃星辰的 Step Code。
- **开源范围**：`docs/open-source-status.md` 说明这是公开源码视图，不包含私有的发布自动化、发布凭据、私有可观测实现和内部地址；本地仍可构建。
- **架构特点**：
  - `LICENSE-STATUS.md` 写明 Step Code 由 MIT 许可的 Pi 衍生。包结构也和 Pi 对应：`agent-core`（含 `agent-loop.ts`）、`coding-agent`、`providers`、`tui`、`telemetry`。
  - `AGENTS.md` 规定了分层和依赖方向：基础层（telemetry、tui、contracts、config）→ 模型运行时（providers）→ Agent 运行时（agent-core）→ 编码产品（coding-agent）→ 应用宿主（apps/cli），基础包不能依赖产品。
  - 在 Pi 之上加了 `packages/coding-agent/src/features/`（plan、task、subagent、workflow、goal、cron）、`contracts`（宿主与 Agent 之间的契约）、`lark-adapter`（飞书连接）、`plugins/`（含 steppage 静态站发布）。部分扩展创建器和 tool-search 代码注明改编自 ZCode。
- **对照看点**：八个里面代码量最小的一个（粗略统计非测试 TS 文件约 21 万行非空，其他几个多在 60 万到 200 万行之间，口径较粗，只作量级参考），而且是「在 Pi 上加东西」的直接样本，适合拿来和 Pi 逐目录对比，看一个产品化 Harness 往内核外面加了什么。

## 后续研究路线

1. 先读 Pi：把最小闭环（loop、工具、会话、扩展）吃透，作为后面对照的基准。
2. 再读 Codex：重点是沙箱、审批与执行策略、app-server 协议。
3. 再读 dsh：重点是插件化内核、会话日志和组合方式。
4. 第二梯队按「和 Pi 的关系」排序：Step Code → MiniMax Code → Kimi Code → OpenCode → ZCode。前两个直接基于 Pi，Kimi Code 复用了 Pi 的 TUI，后两个是独立设计。
5. 最后做横向对比，沉淀成一篇对比笔记。

## 统一拆解框架

每个 Harness 都按下面几个维度记录，方便最后横向对比：

| 维度 | 要回答的问题 |
| --- | --- |
| Agent Loop | 循环写在哪里？是普通循环、状态机还是插件？一轮里模型调用、工具调用、重试怎么串起来？ |
| 工具与扩展机制 | 内置工具怎么注册？扩展、插件、skills、hooks、MCP 分别从哪里接入？扩展能改哪些行为？ |
| 沙箱与权限 | 命令在哪里执行？有没有操作系统级隔离？权限是规则、审批还是策略文件？ |
| 会话与上下文压缩 | 会话怎么存？能不能分叉、回退？什么时候触发压缩，压缩后保留什么？ |
| 协议与前后端解耦 | 核心和界面是不是分开的？用什么协议（HTTP、JSON-RPC、stdio、ACP）？有哪些客户端和 SDK？ |
| 子 Agent 与编排 | 有没有子 Agent、并行任务、长期目标？子 Agent 的上下文是否隔离？ |
| 代码规模与边界 | 核心有多大？产品和内核的边界在哪里？哪些部分没有公开？ |

## 原始材料

- 各项目官方仓库与 README、许可证文件（见上表链接），2026-12-27 核对。
- MiniMax Code：`docs/architecture.md`、`docs/open-source-status.md`、`LICENSE-STATUS.md`、`third_party/pi-mono/MINIMAX_CHANGES.md`。
- Step Code：`AGENTS.md`、`LICENSE-STATUS.md`、`docs/open-source-status.md`、`docs/THIRD_PARTY_PROVENANCE.md`。
- Kimi Code：`packages/agent-core-v2` 包描述与 `docs/zh/` 下的状态机命名规范和 llm 模块说明。
- ZCode：`docs/architecture/zcode-code-architecture-overview.md`、`apps/zcode-cli/README.md`。
- dsh：`docs/architecture.zh.md`。