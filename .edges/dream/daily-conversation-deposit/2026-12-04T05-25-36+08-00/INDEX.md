# 2026-12-04 日复盘

## 范围

- 时间窗：2026-12-03 05:24:56 至 2026-12-04 05:25:36（Asia/Shanghai）。上篇是仍开放的 [brain#646](https://github.com/VirusPC/edges-brain-viruspc/pull/646)（2026-12-03 日复盘，目录 `2026-12-03T05-24-56+08-00`）；本篇 from 接该窗的 to，to 取本次重跑的拉取时刻。
- 补跑说明：同日 05:23 的定时运行没跑通，原因两处：运行环境里没有设 `LANGFUSE_BASE_URL` / `LANGFUSE_HOST`；云端 Agent 因用量耗尽启动失败。本篇是同日补跑：Langfuse 地址按上一次成功拉取（12-03）的同一来源，即 box 官方配置里记的自建 Langfuse 主机，只在本次进程环境里设置，不写入任何仓库；开 PR 没有走云端 Agent，而是用本机已有仓库各开独立 worktree 与独立分支。
- 入口与 Skill 来自 VirusPC/edges-brain-viruspc 默认分支 main，commit `9aaca513045bec1db67202966dcc12a94b5d88a1`（`.edges/routines/daily-conversation-deposit/` 的 INDEX.md + SKILL.md），分析前后 main 仍是这一提交。去向按公开脑根 AGENTS.md 判断。
- 本次运行开始时刻（dream 目录名）：2026-12-04T05-25-36+08-00。当日复盘写入路径：`.edges/dream/daily-conversation-deposit/2026-12-04T05-25-36+08-00/INDEX.md`。
- Langfuse 经 edges-observe 拉取成功（`pull.json` 中 `status=ok`），落盘目录：`/home/box/.local/share/edges/observe/langfuse/2026-12-04T05-25-36+08-00/`（含 `pull.json`、`observations.jsonl`）。共 24 条根 / turn 级 observations，全部是 Grok Bot Turn；Codex Turn、Codex Subagent Turn、Cursor Turn 按 name 补拉均为 0 条，窗口里没有 evaluator 行。24 条里输出有正文的 18 条（输出为 null 的 6 条只用于覆盖说明）。未把搜索索引当第二路径，也未与 Langfuse 跨源合并，所以本窗没有搜索索引缺口。原始 transcript 与 Langfuse payload 不入库。
- 读到的助手：只有 Grok Bot（5 个会话，24 turns），没有读到 Codex、Cursor 的任何 turn。窗口里 Codex 痕迹为 0 与上一窗（54 turns）差异很大，可能是 Codex 侧导出尚未接上或当日没有使用，这里不能判断，只如实记为「本窗没读到」。
- 时间分布：最早一条约 2026-12-03 14:52，最晚一条约 2026-12-03 18:49（Asia/Shanghai）；此后到窗口结束约 10.5 小时没有 observation，包括本次合并 #643 的会话和随后的复盘 PR 都没有出现在这个窗口里，不能当成已经看完。
- 去重核对：公开脑仍开放 [brain#645](https://github.com/VirusPC/edges-brain-viruspc/pull/645)、[brain#646](https://github.com/VirusPC/edges-brain-viruspc/pull/646)，私密脑仍开放 [private#22](https://github.com/VirusPC/edges-brain-viruspc-private/pull/22)，公开脑教学开放 PR [brain#647](https://github.com/VirusPC/edges-brain-viruspc/pull/647)。上述候选本篇不重复。公开脑 main 仍停在 #643。

## 建议补充内容清单

- 新项目记忆（公开脑 projects）：用户 Mac 上 dsh 命令行已装 dsh-context 插件，桌面应用没装、要在应用内自装。写入路径：`.edges/memory/projects/project_mac_dsh_context_plugin/INDEX.md`。
- 有 2 条私人内容已在 edges-brain-viruspc-private 开 PR：一条笔记、一张看板任务卡，均与求职和面试准备有关（本清单不写私人正文）。[private#23](https://github.com/VirusPC/edges-brain-viruspc-private/pull/23)
- 已有，不重复：Harness 运行时内核对照教程（pi、dsh、Codex 三家的 agent loop、上下文组装与压缩）和 pi run loop 源码讲解，已在仍开放的 [brain#647](https://github.com/VirusPC/edges-brain-viruspc/pull/647)。教程后三课（子代理、权限与恢复、轨迹回传）助手只提议「可以接着写」，用户没有表态，不另开任务卡。
- 已有，不重复：昨日及前日候选（#645、#646、private#22）里的记忆与任务卡。
- 不做：Codex 省 token 的新特性与自配项（MCP 工具延迟暴露、技能渐进加载、自动压缩、工具输出截断、`web_search = "cached"` 等）。内容是助手联网整理的清单，助手自己写明其中模型名和 `tool_output_token_limit = 12000` 这个值是「照官方文档写的」、用户那边未必认得，用户也没有确认写进了 `config.toml` 或是否生效；与 12-03 对 Codex TUI 技巧的处理一致，未经验证不写成项目记忆，也不开卡。
- 不做：Harness 面经的整理。用户要的是收集，助手提议「做成页面或写进 edges」，用户没有采纳；可核对的归纳已并入上面的私密 PR（求职准备材料），公开仓不写。
- 不做：在用户 Mac 上测网速（本机 Wi-Fi 关着、走 iPhone USB 共享，第一次测到一半连接断了，重测约 214 Mbps 下行 / 73 Mbps 上行）是一次性问询，后续用不到，不落卡也不写记忆。
- 不做：以某位公开人物口吻回答「你们为什么做 AI」的一串问答，是闲聊式的角色问答，没有可跟进的事项，且回答是助手引述公开访谈的转述，未经逐条核对，不沉淀。
- 不做：「publish artifacts」把教程和 run loop 页面发布到预览服务，链接 12-04 下午到期，长期保留靠 #647 合并，不另记。
