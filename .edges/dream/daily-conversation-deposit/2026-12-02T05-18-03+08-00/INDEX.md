# 2026-12-02 日复盘

## 范围

- 时间窗：2026-12-01 05:00 至 2026-12-02 05:18:03（Asia/Shanghai），左闭右开。上一篇（2026-12-01 日复盘，[brain#643](https://github.com/VirusPC/edges-brain-viruspc/pull/643)）写的是 05:00–05:00 衔接；本篇 from 接上一篇的 05:00 结束，to 取本次例程触发时刻 05:18:03。
- 入口与 Skill 来自 VirusPC/edges-brain-viruspc 默认分支 main，commit `9aaca513045bec1db67202966dcc12a94b5d88a1`（`.edges/routines/daily-conversation-deposit/` 的 INDEX.md + SKILL.md）。分析开始时与分析结束时，公开脑 main 仍是这一提交。去向按工作区根与公开脑根 AGENTS.md 判断。
- 本次运行开始时刻（dream 目录名）：2026-12-02T05-18-03+08-00。当日复盘写入路径：`.edges/dream/daily-conversation-deposit/2026-12-02T05-18-03+08-00/INDEX.md`。
- Langfuse 经 edges-observe 拉取成功（`pull.json` 中 `status=ok`），落盘目录：`/home/box/.local/share/edges/observe/langfuse/2026-12-02T05-23-21+08-00/`（含 `pull.json`、`observations.jsonl`）。共 258 条根 / turn 级 observations：Grok Bot Turn 112，Codex Turn 70，Codex Subagent Turn 4，Execute evaluator: user_disagreement_llm 72。环境：grok-bot、codex-local、langfuse-llm-as-a-judge。按 name 补拉 Cursor Turn 为 0。其中 1 条 Codex Subagent 无 I/O，只写覆盖、不编文件。evaluator 行只用于覆盖说明，不作为沉淀正文来源。未把搜索索引当第二路径，也未与 Langfuse 跨源合并。原始 transcript 与 Langfuse payload 不入库。
- 读到的助手：Grok 侧为 Grok Bot（102 turns）、IT资产管理（5）、coding agent 团队管理（2）、通用-辅助（2）、日复盘（1）；Codex 侧为 11 个本地线程（含 Subagent）。没有 Cursor Turn，也没有其它未覆盖的助手会话正文。
- 最晚一条 observation 约 2026-12-02 01:38:12（Asia/Shanghai），距窗口结束约 3 小时 40 分钟，可能有索引 / 导出滞后；这段空缺里若还有对话，本篇不能当成已看完。
- 去重核对：公开脑无开放 PR。已合入 [brain#643](https://github.com/VirusPC/edges-brain-viruspc/pull/643)（昨日复盘、feedback「Grok Bot 只负责思考，执行交 coding agent」、任务卡「更新 workspace 子模块指针以跟上 0.7.0」）、[brain#644](https://github.com/VirusPC/edges-brain-viruspc/pull/644)（个人大脑接入 0.8.0 / 日复盘挂 edges-dream）。工作区已合入 #28–#31、#33、#34；仍开放 [workspace#32](https://github.com/VirusPC/edges-workspace-viruspc/pull/32)（用 compose 重新登记内容子模块；main 上 `.edges/compose/README.md` 的组合区块仍为空，未被后续提交替代）。框架仓已合入 0.8.0 / 0.9.0 发版、ADR 0061 / 0062、docs align 0.9.0（#152）等；仍开放 [edges#149](https://github.com/VirusPC/edges/pull/149)（compose `--super` 在已有 AGENTS.md 的仓库根上报错，只落卡）、[edges#120](https://github.com/VirusPC/edges/pull/120)（较旧）。[edges#153](https://github.com/VirusPC/edges/pull/153) 已按用户要求关闭且未合入。公开脑 `.edges/memory` 中尚未落过 Homebrew Codex 0.172.0、`--scope @external-target`、0.9.0 随包技能集合这三条。

## 建议补充内容清单

- 新反馈记忆（公开脑 feedbacks）：分派给 coding agent 之后，主助手必须监督到有结果。写入路径：`.edges/memory/feedbacks/feedback_grok_bot_supervises_dispatched_agents/INDEX.md`。
- 新项目记忆（公开脑 projects）：Mac 上现行 Codex CLI 是 Homebrew 0.172.0。写入路径：`.edges/memory/projects/project_mac_codex_cli_is_homebrew_01720/INDEX.md`。
- 新项目记忆（公开脑 projects）：仓库之外的 harness 目标用 `--scope @external-target`，`--super` 为已废弃别名。写入路径：`.edges/memory/projects/project_scope_external_target_replaces_super/INDEX.md`。
- 新项目记忆（公开脑 projects）：截至 2026-12-01，`@viruspc/edges@0.9.0` 的随包技能集合。写入路径：`.edges/memory/projects/project_edges_090_bundled_skills/INDEX.md`。
- 新任务卡（根板 backlog）：把尚未完成回报的主机（Mac mini、minigtr、4070ts）上的 edges 升到 0.9.0。写入路径：`.edges/tasks/backlog/2026-12-02--把剩余主机上的-edges-升到-090/INDEX.md`。
- 已有，不重复：compose 在已有 AGENTS.md 的仓库根上使用 `--super` 报错，用户要求「记录 task」，对应仍开放的 [edges#149](https://github.com/VirusPC/edges/pull/149)（并链 issue #148），不新开卡。
- 已有，不重复：用 compose 重新登记工作区内容子模块，对应仍开放的 [workspace#32](https://github.com/VirusPC/edges-workspace-viruspc/pull/32)；#33 / #34 没有替代这件事。
- 已有，不重复：昨日反馈「Grok Bot 只负责思考，执行交 coding agent 直接指挥」（#643 已合入），与本篇「必须监督到有结果」区分，不改写旧条。
- 已有，不重复：昨日任务卡「更新 edges-workspace-viruspc 子模块指针以跟上 0.7.0」仍在 backlog。当日工作区已经 #33 / #34 跟到 0.9.0 技能与框架子模块，但三个指针并未全部对到当前 tip，剩余登记与指针对齐见 #32，故不把旧卡标 done，也不另开一张同意图的卡。
- 已合入、不重复：工作区硬约束 / 内容归属精简与 0.8.0、0.9.0 升级（#28–#31、#33、#34）；框架仓 ADR 0062 / 0.9.0 发版 / 自身材料对齐（#150、#151、#152）；公开脑 0.8.0 接入与昨日复盘（#644、#643）。
- 不做：本机删掉旧 Codex 安装是一次性清理，结果已写入上面的 Homebrew 记忆，不另开卡。
- 不做：询问 minigtr 是否在线，一次性查询，当时已给出结论。
- 不做：询问内部产品 harness 负责人，属于人事问答，公开仓不写人名或内部职责，且对话里没有可验证的公开结论。
- 不做：Mac 上 Codex 发出会话无响应以及限流逻辑说明，是一次性排障，结论已当面讲清；不把个人用量或套餐细节写入仓库，也没有要跟进的仓内事项。
- 不做：日复盘会话里的「合并」即合入 #643，已完成。
- 不做：Codex 探测句（如 Reply with exactly: ok）以及无 I/O 的 Subagent 行，只写覆盖。
- 不做：用户承认发错人后要求关掉的 [edges#153](https://github.com/VirusPC/edges/pull/153)，已关闭且未合入，是一次性操作，不作为新任务。
- 不做：当晚在公司项目仓库里设计、改名、接入并与 Edges 本地记忆融合的工作，已在该工作仓库落地（用户确认 ADR 已固定），不复制进个人大脑；公开清单不写内部数据源或项目专有细节。
- 不做：H52 上私密脑子模块当时停在本地备份检出、与仓库指针不一致，助手明确没动，用户未要求处理，背景和目标不足以单独立项。
- 本次没有私人内容要写进私密脑，所以没有拟在 edges-brain-viruspc-private 另开的 PR。
