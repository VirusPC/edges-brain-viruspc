# 2026-12-05 日复盘

## 范围

- 时间窗：2026-12-04 05:25:36 至 2026-12-05 05:23:48（Asia/Shanghai）。上篇是仍开放的 [brain#648](https://github.com/VirusPC/edges-brain-viruspc/pull/648)（2026-12-04 日复盘，目录 `2026-12-04T05-25-36+08-00`）；本篇 from 接该窗的 to，to 取本次补全拉取时刻。
- 补全说明：同日 05:19 的定时运行因隔离环境里没有 `LANGFUSE_BASE_URL` / `LANGFUSE_HOST`，只写下缺口复盘并开了本 PR（当时 `status=gap`，无沉淀）。本篇是同一份未合并 PR 的补全：在本次进程环境里读入 box 官方 Langfuse 地址配置，不把地址或密钥写入任何仓库；开 PR 没有走云端 Agent，而是用本机已有仓库的独立 worktree，把补全内容推到本 PR 已有分支。当日只保留这一份复盘目录，已删除同日 05:19 的缺口 INDEX，不留下两份。
- 入口与 Skill 来自 VirusPC/edges-brain-viruspc 默认分支 main，commit `9aaca513045bec1db67202966dcc12a94b5d88a1`（`.edges/routines/daily-conversation-deposit/` 的 INDEX.md + SKILL.md）。去向按公开脑根 AGENTS.md 判断。
- 本次补全运行开始 / 拉取时刻（dream 目录名）：2026-12-05T05-23-48+08-00。当日复盘写入路径：`.edges/dream/daily-conversation-deposit/2026-12-05T05-23-48+08-00/INDEX.md`。
- Langfuse 经 edges-observe 拉取成功（`pull.json` 中 `status=ok`），落盘目录：主机本地 `~/.local/share/edges/observe/langfuse/2026-12-05T05-23-48+08-00/`（含 `pull.json`、`observations.jsonl`，不进仓库）。共 4 条根 / turn 级 observations，全部是 Grok Bot Turn（3 条在「coding agent 团队管理」会话，1 条在主 Grok Bot 会话）；按 name 补拉 Cursor Turn、Codex Turn、Codex Subagent Turn 均为 0 条。4 条里输出有正文的 3 条；输出为空的 1 条只用于覆盖说明，完整助手回复由下面的本机补充输入核对。原始 transcript 与 Langfuse payload 不入库。
- 扫描局限：Langfuse 已拉通，但同窗覆盖不全。本机搜索索引（`/home/box/agent-data/search-index.db`）只作补充输入，不当第二条路径，也不与 Langfuse 跨源合并。它额外覆盖到主 Grok Bot 会话里 3 条未进入 Langfuse 的助手通知，以及日复盘会话在窗起始后不久的一条已完成通报；「coding agent 团队管理」会话的用户/助手顺序也比 Langfuse 分钟级时间戳更完整。这些补充只用于写范围和判断候选，原始正文不入库。
- 读到的助手：只有 Grok Bot。没有读到 Cursor、Codex 的任何 turn。窗口里这两类痕迹为 0，可能是当日没有使用，也可能是对应导出未接到本窗，这里不能判断，只如实记为「本窗没读到」。
- 时间分布：Langfuse 最早一条约 2026-12-04 07:54，最晚一条约 2026-12-04 11:26（Asia/Shanghai）；搜索索引补充的助手通知落在 08:54–09:51。此后到窗口结束约 18 小时，两边都没有新的 user/assistant 正文。不能把这段空白当成已经看完所有助手。
- 去重核对：公开脑仍开放 [brain#645](https://github.com/VirusPC/edges-brain-viruspc/pull/645)、[brain#646](https://github.com/VirusPC/edges-brain-viruspc/pull/646)、[brain#648](https://github.com/VirusPC/edges-brain-viruspc/pull/648)，教学开放 PR [brain#647](https://github.com/VirusPC/edges-brain-viruspc/pull/647)；私密脑仍开放 [private#22](https://github.com/VirusPC/edges-brain-viruspc-private/pull/22)、[private#23](https://github.com/VirusPC/edges-brain-viruspc-private/pull/23)。上述候选本篇不重复。公开脑 main 仍停在 #643。

## 建议补充内容清单

- 新项目记忆（公开脑 projects）：派编码任务时优先用 MiniMax Code（M4），其次 Kimi Code，然后 Codex；2026-12-04 已在用户 Mac 和 Grok Bot 电脑上切过。写入路径：`.edges/memory/projects/project_dispatch_minimax_code_m4_first/INDEX.md`。
- 有 1 条私人内容已在 edges-brain-viruspc-private 开 PR（面试准备相关的预约记录，本清单不写私人正文）。[private#24](https://github.com/VirusPC/edges-brain-viruspc-private/pull/24)
- 已有，不重复：昨日及前日候选（#645、#646、#648、private#22、private#23）里的记忆、任务卡和准备材料。
- 已有，不重复：Harness 运行时内核对照教程，已在仍开放的 [brain#647](https://github.com/VirusPC/edges-brain-viruspc/pull/647)。
- 不做：视觉效果真机验证的开源工具问答。属于纯问答；助手问了是 Web、原生 App 还是 RN，并提议再配一套方案，窗口内用户没有再回复，不落卡、不写笔记。
- 不做：主会话里的社区福利/羊毛类助手通知。属于时效性资讯，到复盘时部分已经过期，公开仓不写这类临时信息，也没有要跟进的仓内事项。
- 不做：2026-12-04 期 AI 资讯上线通报。已完成的一次性发布说明，不另开卡。
- 不做：日复盘会话里通报 #648 / private#23。已完成的一次性操作。
- 不做：把用户 Mac 终端里的 `mcode` 从 0.2.7 升到与桌面版 3.1.21 对齐。助手提议升级，用户没有表态；版本差距已写在上面的项目记忆里备查，不另开卡。
