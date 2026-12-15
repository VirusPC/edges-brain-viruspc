---
metadata:
  edges-type: task
  edges-updated-at: '2026-12-15T03:06:14.772Z'
  edges-title: 补充更多人和 Agent 协作的材料
  edges-tasks-status: backlog
  edges-task-priority: none
name: 补充更多人和_agent_协作的材料
description: 收集并整理「人和 Agent 协作」的材料，目前想到的维度有 agents & users & teams、plugins，维度可继续补充。
---
**背景：**
2026-12-15，用户在 Grok Bot 助手「通用」的对话里，接着前一天对 Orca 和 Multica 的比较，说：「记录一个task，补充更多 人和agent协作的材料。目前我想到的还有，agents&users&teams」，随后又补了一句「还有plugins」。于是开这张卡，先记下这两个维度。

- 已有对比材料：
  - Orca vs Multica（近期讨论，2026-12-14）：对比了 Orca 和 Multica。Orca 是单人使用的本地并行工作台，以 worktree、终端和 diff 审查为中心；Multica 是团队用的看板派单工具，支持多台机器作为 Runtime、团队共享 skill、运行中用 Steer 纠偏。结论是两者分工不同。用户用了几天 Orca 后，觉得它的体验介于 Multica 和 Codex 桌面端之间，并感觉它的管理调度能力不如 Multica 强。
    - Orca 的结构化多 agent 编排（Run、Task、Dispatch 等）目前仍是实验性的。
  - T3 Code vs Mira（2026-12-15）：用户发来 Mira 官网的对比页 [Mira vs T3 Code](https://mira.pro/compare/zh/t3-code)，说：「t3-code 和mira的对比也记一下，和multica /orca 的对比放到一起」。
    - T3 Code：Ping Labs（pingdotgg）出品的免费 MIT 开源编程 agent 控制面，有桌面、网页和移动端，自带订阅、不转售 Token。支持 Claude Code、Codex、OpenCode、Antigravity、Grok Build、Pi、Cursor CLI 与 ACP 等，围绕 Git worktree、diff 和 PR，单人使用；T3 Connect 可远程访问自己的电脑（免费最多 3 台）。
    - Mira（2026-12-02 由 Mirasim 更名）：Mirasim, Inc. 的商业一体化 agent 工作台，本机免费，个人会话可用自有订阅或 API Key。主打 Mira Bot 拆活派发和高危改动置顶的「待你过目」审批收件箱，另有可选的全模型统一余额（$10 起）、免配 Key 的 35 平台业务数据、空间小应用、多人协作空间、原生安卓/iPhone/iPad 应用，以及可选的常开云空间（$49/月起）。
    - 页面结论：十项速览里 Mira 占优 7 项、T3 Code 占优 1 项；并行开很多窗口、需要业务数据或团队协作时选 Mira；硬性要求 MIT 开源、单人本地写代码、已买齐各家订阅时选 T3 Code。Mira 还提供只读导入 T3 Code 项目和对话的功能。
    - 注意：该页由 Mira 自己撰写，立场偏向 Mira，核查日期为 2026-12-10；其中关于 T3 Code 的说法可对照 [T3 Code 官网](https://t3.codes/) 和 [pingdotgg/t3code](https://github.com/pingdotgg/t3code) 核实。
    - 原始数据源：https://mira.pro/compare/zh/t3-code ；来自 Grok Bot 助手「通用」的对话，2026-12-15（Asia/Shanghai）。
- 用户说的「补充更多」说明已经有一些相关材料，但对话里没有指明具体是哪些，待确认。
- 两个维度的具体含义，用户目前只给了名字（agents&users&teams、plugins），没有展开，待确认。
- 非目标：对话里没有要求在这张卡里做产品选型或实现。
- 关联：来源为 Grok Bot 助手「通用」的对话，2026-12-15（Asia/Shanghai）。相关讨论在 2026-12-14。根看板上已有「学习异步 Agent」，它关注人与 Agent 的异步协作方式和执行架构，主题相近但意图不同，所以另开这张卡。

**目标：**
收集并整理「人和 Agent 协作」的材料。目前想到的维度有两个：
- agents & users & teams：agent、用户、团队三者之间的关系和协作模型，例如身份、权限、共享、派单。
- plugins：插件或扩展作为协作和能力分发的机制，例如 skill 或 plugin 怎样安装给所有 agent。

维度以后还可以继续补充。

**动作：**（草拟，待细化）
- 调研有代表性的产品怎样建模 agents / users / teams 和 plugins，例如 Multica、Orca、Cursor 和 Grok Bot 的团队与插件体系、Linear agents 等。
- 整理成笔记入库。入库位置待确认。
