# REFERENCED — 引用技能

> 索引：当前作用域 `.agents/skills/` 原位正文或安装链接。正文可能由本仓编写，也可能来自外部。
> 本套工具只维护索引，不创建来源目录、不改写原位正文或安装链接。
> 每个条目链接相对本类型入口，指向当前作用域来源；不同真源同名保留，同真源别名去重。
> 可读且为空的来源才是空清单；来源缺失、断链或不可读会报告诊断，不能声称刷新完整。

<!-- edges-entries-local:start -->
## 本层内容

- [edges](<../../.agents/skills/edges/SKILL.md>) — Edges 日常模块的总入口。要做这些事时加载本 skill，再打开 references 里对应的一份： 把外部 harness 仓库挂到当前 scope（edges compose add、list、update；add 必须带 \-\-description；不经手 git token）； 把一条 Note 入库（有 shell 用 edges notes，没有 shell 用 new\-note MCP；只写本地叶子，不要自己跑 git）； 用 edges routines 创建、查询、更新或删除例程定义，或让外部平台 Agent 按仓库记录接入（记录日程并引用 Skill，触发和执行由平台负责）； 对用户选定的目录初始化或刷新系统入口 AGENTS.md（仅当用户明确要求 init；标准命令是 edges init；各域 init 只初始化本模块）； 将 .edges/memory/users 的本机私有记忆打成归档，或从归档恢复（换机、删仓；目标已占用时须明确授权 \-\-force 整份替换）。 提问或动手前按 references/memory\-ask 检索已初始化的官方材料；沉淀按 references/memory\-remember，managed 技能先提议、用户同意后再写。 用户明确要求新增 Memory Type 时打开 references/memory\-add\-type。 第一次接入用 edges\-onboarding。整理对话或边学边记打开 references/create\-notes，把对话整理成任务打开 references/create\-tasks。 整板 Task 按已有 Project 归类打开 references/tasks\-classify。 把会话接到 Langfuse 用 edges\-langfuse\-agent\-tracing。
- [edges\-langfuse\-agent\-tracing](<../../.agents/skills/edges-langfuse-agent-tracing/SKILL.md>) — 当用户要把编码 Agent 或 Grok Bot 的会话接到 Langfuse 时加载本 skill，再按表面打开 references。 本机 Codex、Cursor、Claude Code、OpenCode、Pi：安装以官方文档为准，补 environment（\*\-local）与设备 tags。 Codex Cloud（chatgpt.com/codex）：云端容器里官方插件、hooks、OTel 都用不了，改本机带外轮询写 OTLP；轮询脚本不在本仓库。 Cursor Cloud Agents：云端只执行仓库里的项目级 hooks，用包装脚本懒加载官方 cursor\-observability\-plugin。 Grok Bot 助手会话导出：步骤与环境变量在 references，导出脚本不随本包发布。 还没确定表面时不要装插件、改配置或写密钥。
- [edges\-onboarding](<../../.agents/skills/edges-onboarding/SKILL.md>) — 帮用户给已有项目添加 edges harness 目录，创建独立 edges harness 仓库，或把已有个人大脑接入当前 Agent 客户端（接入已有大脑）。负责收齐必要信息、安装 CLI、初始化和验证；独立仓库默认包含 GitHub 建仓及首次推送。
<!-- edges-entries-local:end -->
