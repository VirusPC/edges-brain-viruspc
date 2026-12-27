# REFERENCED — 引用技能

> 索引：当前作用域 `.agents/skills/` 原位正文或安装链接。正文可能由本仓编写，也可能来自外部。
> 本套工具只维护索引，不创建来源目录、不改写原位正文或安装链接。
> 每个条目链接相对本类型入口，指向当前作用域来源；不同真源同名保留，同真源别名去重。
> 可读且为空的来源才是空清单；来源缺失、断链或不可读会报告诊断，不能声称刷新完整。

<!-- edges-entries-local:start -->
## 本层内容

- [edges](<../../.agents/skills/edges/SKILL.md>) — Edges 日常模块的总入口。要做这些事时加载本 skill，再打开 references 里对应的一份： 把外部 harness 仓库挂到当前 scope（edges compose add、list、update；add 必须带 \-\-description；不经手 git token）； 把一条 Note 入库（有 shell 用 edges notes，没有 shell 用 new\-note MCP；只写本地叶子，不要自己跑 git）； 用 edges routines 创建、查询、更新或删除例程定义，或让外部平台 Agent 按仓库记录接入（记录日程并引用 Skill，触发和执行由平台负责）； 对用户选定的目录初始化或刷新系统入口 AGENTS.md（仅当用户明确要求 init；标准命令是 edges init；各域 init 只初始化本模块）； 将 .edges/memory/users 的本机私有记忆打成归档，或从归档恢复（换机、删仓；目标已占用时须明确授权 \-\-force 整份替换）。 提问或动手前按 references/memory\-ask 检索已初始化的官方材料；沉淀按 references/memory\-remember，managed 技能先提议、用户同意后再写。 用户明确要求新增 Memory Type 时打开 references/memory\-add\-type。 第一次接入用 edges\-onboarding。整理对话或边学边记打开 references/create\-notes，把对话整理成任务打开 references/create\-tasks。 整板 Task 按已有 Project 归类打开 references/tasks\-classify。 接入或修复运行追踪、按时间窗口拉取运行痕迹用 edges\-observe；复盘出改进候选用 edges\-dream；创建 dream 例程用 edges\-create\-dream\-routine。
- [edges\-onboarding](<../../.agents/skills/edges-onboarding/SKILL.md>) — 帮用户给已有项目添加 edges harness 目录，创建独立 edges harness 仓库，或把已有个人大脑接入当前 Agent 客户端（接入已有大脑）。负责收齐必要信息、安装 CLI、初始化和验证；独立仓库默认包含 GitHub 建仓及首次推送。
- [edges\-create\-dream\-routine](<../../.agents/skills/edges-create-dream-routine/SKILL.md>) — 只创建 dream 例程：在仓库里添加一条绑定一台主机、一个时刻、一条路径（session 或 langfuse）的例程，到点调用 edges\-dream 复盘。创建时必须显式给出 host、时间和路径； 路径没有默认值，拒绝 both，需要两条路径就再创建另一条例程。不是通用 routine 书写入口，其他例程走 edges 的 routines 模块。复盘本身用 edges\-dream，拉取痕迹用 edges\-observe。
- [edges\-dream](<../../.agents/skills/edges-dream/SKILL.md>) — Edges 的复盘机制（dream）：调用 edges\-observe 取运行痕迹，在路径内部去重， 对 skill、记忆或规则、例程定义提出 Harness 改进候选，并走既有笔记和任务出口。 可单独加载跑一次，也可由 dream 例程按时刻调用。当用户要复盘一台主机在一段时间内的 运行情况，或 dream 例程到点执行时加载。运行正文写 .edges/dream/\<routine\-name\>/\<YYYY\-MM\-DDTHH\-mm\-ss\+HH\-mm\>/。接入或拉取痕迹用 edges\-observe；创建 dream 例程用 edges\-create\-dream\-routine。
- [edges\-observe](<../../.agents/skills/edges-observe/SKILL.md>) — 观察层：把 Agent 运行痕迹写进后端（连通），并按时间窗口把痕迹读出来（拉取）。 当用户要接入或修复运行追踪，或要按时间窗口拉取一台主机的运行痕迹时加载本 skill。 两个后端：Langfuse 与本地 session；一条 dream 例程显式二选一，不设默认，不允许 both。 写入侧按表面打开 references：本机 Codex、Cursor、Claude Code、OpenCode、Pi， Codex Cloud、Cursor Cloud、Grok Bot 导出。拉取侧：Langfuse 用 references/pull\-langfuse.md， 本地 session 用 references/pull\-session.md；原始痕迹只落主机本地 ~/.local/share/edges/observe/，不进 git。复盘与改进候选走 edges\-dream； 创建 dream 例程用 edges\-create\-dream\-routine。还没确定表面或后端时不要装插件、改配置或写密钥。
<!-- edges-entries-local:end -->

## 本目录下的外部引用 skill（手工登记）

用户指定把外部第三方 skill 放在 `skills/referenced/<name>/`。本节为手工登记，位于 `edges-entries-local` 标记之外，不受 edges 索引刷新影响；各目录内的 `SOURCE.md` 记录具体来源、版本与同步方式。

- [last30days](last30days/SKILL.md) — 最近 30 天多源调研 skill。来源仓库：<https://github.com/mvanhorn/last30days-skill>；tag：`v5.0.1`；commit：`38a6cfb52081aa77c3bf9264cc254bc959d3903a`；许可证：MIT；来源说明：[SOURCE.md](last30days/SOURCE.md)。
- [html-plan](html-plan/SKILL.md) — 把实现计划写成一页可交互 HTML：论断树（why › what › how › where），每条论断配一个证据，决策点放在它改变的那条论断上。来源仓库：<https://github.com/anthropics/claude-plugins-community>；上游路径：`html-plan/skills/html-plan/`；拷贝 commit：`06ec7b6a0a82bdc4bec44bd82d4368c42f20d7c1`；许可证：Apache-2.0；来源说明：[SOURCE.md](html-plan/SOURCE.md)。
- [correct](correct/SKILL.md) — 当操作者反复纠正 agent 同一个错误，或想用 `/correct` 让 agent 反思自己的错误并把检查固化下来时使用。来源仓库：<https://github.com/cursor/plugins>；上游路径：`pstack/skills/correct/`；上游文件最后变更 commit：`e5136d82418d2db3165ea1050d17577cd618cc05`；许可证：MIT；来源说明：[SOURCE.md](correct/SOURCE.md)。
- [grill-with-docs](grill-with-docs/SKILL.md) — 按轮追问打磨方案或设计，并同步写 ADR 与术语表。来源仓库：<https://github.com/mattpocock/skills>；commit：`6634aff3416b6cd9cc6ac825ab68349096ff35eb`；许可证：MIT；上游路径：`skills/engineering/grill-with-docs/`；来源说明：[SOURCE.md](grill-with-docs/SOURCE.md)。
- [domain-modeling](domain-modeling/SKILL.md) — 建立和打磨项目领域模型，写术语表与 ADR。来源仓库：<https://github.com/mattpocock/skills>；commit：`6634aff3416b6cd9cc6ac825ab68349096ff35eb`；许可证：MIT；上游路径：`skills/engineering/domain-modeling/`；来源说明：[SOURCE.md](domain-modeling/SOURCE.md)。
- [research](research/SKILL.md) — 针对一个问题查一手来源，把带出处的调研结果写成仓库里的 Markdown 文件。来源仓库：<https://github.com/mattpocock/skills>；commit：`6634aff3416b6cd9cc6ac825ab68349096ff35eb`；许可证：MIT；上游路径：`skills/engineering/research/`；来源说明：[SOURCE.md](research/SOURCE.md)。
- [grilling](grilling/SKILL.md) — 围绕方案、决定或想法持续追问用户，直到达成共同理解；`grill-with-docs` 会调用它。来源仓库：<https://github.com/mattpocock/skills>；commit：`6634aff3416b6cd9cc6ac825ab68349096ff35eb`；许可证：MIT；上游路径：`skills/productivity/grilling/`；来源说明：[SOURCE.md](grilling/SOURCE.md)。
- [prototype](prototype/SKILL.md) — 做一次性原型回答设计问题：Logic 分支做可交互的状态模型演示，UI 分支在同一路由上对比多套视觉变体。来源仓库：<https://github.com/mattpocock/skills>；commit：`6634aff3416b6cd9cc6ac825ab68349096ff35eb`；许可证：MIT；上游路径：`skills/engineering/prototype/`；来源说明：[SOURCE.md](prototype/SOURCE.md)。
- [handoff](handoff/SKILL.md) — 把当前对话整理成交接文档，让新的 agent 接着做。来源仓库：<https://github.com/mattpocock/skills>；commit：`6634aff3416b6cd9cc6ac825ab68349096ff35eb`；许可证：MIT；上游路径：`skills/productivity/handoff/`；来源说明：[SOURCE.md](handoff/SOURCE.md)。
- [loop-me](loop-me/SKILL.md) — 围绕用户想构建的重复性工作流逐轮追问，产出 workflow 规格。来源仓库：<https://github.com/mattpocock/skills>；commit：`6634aff3416b6cd9cc6ac825ab68349096ff35eb`；许可证：MIT；上游路径：`skills/in-progress/loop-me/`；来源说明：[SOURCE.md](loop-me/SOURCE.md)。
- [impeccable](impeccable/SKILL.md) — 前端界面的设计、评审、审计、打磨与优化 skill，含多个子命令。来源仓库：<https://github.com/pbakaus/impeccable>；上游路径：`.claude/skills/impeccable/`；commit：`0a4e72a254f3b175c95b36b82e5f2e60fa63f116`；skill 版本：`4.3.1`；许可证：Apache-2.0；来源说明：[SOURCE.md](impeccable/SOURCE.md)。
- [writing-plans](writing-plans/SKILL.md) — 在动手写代码前，把已有规格或需求写成实施计划。来源仓库：<https://github.com/obra/superpowers>；tag：`v7.1.0`；commit：`522986dabe61efd8bee711a6ffe30df679cf6195`；许可证：MIT；上游路径：`skills/writing-plans/`；来源说明：[SOURCE.md](writing-plans/SOURCE.md)。
- [test-driven-development](test-driven-development/SKILL.md) — 实现功能或修 bug 时先写测试再写实现。来源仓库：<https://github.com/obra/superpowers>；tag：`v7.1.0`；commit：`522986dabe61efd8bee711a6ffe30df679cf6195`；许可证：MIT；上游路径：`skills/test-driven-development/`；来源说明：[SOURCE.md](test-driven-development/SOURCE.md)。
- [subagent-driven-development](subagent-driven-development/SKILL.md) — 按实施计划逐任务派生子代理实现，每任务后做规格与质量评审，全部完成后做整分支评审。来源仓库：<https://github.com/obra/superpowers>；tag：`v7.1.0`；commit：`522986dabe61efd8bee711a6ffe30df679cf6195`；许可证：MIT；上游路径：`skills/subagent-driven-development/`；来源说明：[SOURCE.md](subagent-driven-development/SOURCE.md)。
- [using-git-worktrees](using-git-worktrees/SKILL.md) — 开始需要隔离的功能开发或执行实施计划前，用原生工具或 git worktree 准备隔离工作区。来源仓库：<https://github.com/obra/superpowers>；tag：`v7.1.0`；commit：`522986dabe61efd8bee711a6ffe30df679cf6195`；许可证：MIT；上游路径：`skills/using-git-worktrees/`；来源说明：[SOURCE.md](using-git-worktrees/SOURCE.md)。
- [finishing-a-development-branch](finishing-a-development-branch/SKILL.md) — 实现完成且测试通过后，决定如何合并、开 PR 或清理开发分支。来源仓库：<https://github.com/obra/superpowers>；tag：`v7.1.0`；commit：`522986dabe61efd8bee711a6ffe30df679cf6195`；许可证：MIT；上游路径：`skills/finishing-a-development-branch/`；来源说明：[SOURCE.md](finishing-a-development-branch/SOURCE.md)。
- [requesting-code-review](requesting-code-review/SKILL.md) — 完成任务、实现较大功能或合并前，派代码评审子代理核对是否满足要求。来源仓库：<https://github.com/obra/superpowers>；tag：`v7.1.0`；commit：`522986dabe61efd8bee711a6ffe30df679cf6195`；许可证：MIT；上游路径：`skills/requesting-code-review/`；来源说明：[SOURCE.md](requesting-code-review/SOURCE.md)。
