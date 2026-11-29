# 2026-11-30 日复盘

## 范围

- 时间窗：2026-11-29 05:00 至 2026-11-30 05:00（Asia/Shanghai）。
- 入口与 Skill 来自 VirusPC/edges-brain-viruspc 默认分支 main，commit `99ba6a5ef0c3e4b10f3487f8ff739b27f2970c9d`（`.edges/routines/daily-conversation-deposit/`）。去向按公开脑根 AGENTS.md 判断。
- 05:00 例程子运行卡在 ReadTranscript，什么都没产出。这次由接手的运行补跑，按 11-29 的做法改读本机搜索索引，按 agent_id 导出窗口内的主聊天消息。没有按 Skill 写的那样逐个用 ReadTranscript 读。落盘在运行机 `/workspace/daily-scan/2026-11-30/`，原始对话和 Langfuse 原始 payload 不入库。
- 扫描了本机登记的 73 个助手（profile 目录实际是 73 个，不是 75 个）。窗口内 4 个助手有主聊天消息，共 29 条（用户 10 条、助手 19 条）：Grok Bot 3 条、日复盘 7 条、记录员 11 条、通用-辅助 8 条。其余 69 个助手本窗没有消息。没有非主聊天消息，也没有对不上 profile 的 agent_id。
- 搜索索引最新一条止于 2026-11-29 19:08（Asia/Shanghai），比窗口结束滞后约 9.9 小时（591 分钟）。这段时间里其他助手的对话可能还没进索引，本篇看不到。
- Langfuse 已拉到同一窗口的根 / turn 级 observations，共 10 条，全是 Grok Bot Turn，都带 I/O。最晚一条对应 2026-11-29 19:07（Asia/Shanghai），和搜索索引截止时间差不多，补不上索引滞后的那段。按 name 补拉 Cursor Turn、Codex Turn，结果都是 0。这 10 条和搜索索引里通用-辅助、记录员、日复盘、Grok Bot 的对话一一对得上，按同一轮只算一次。
- 去重核对：记录员把孙宇晨「小庙供大佛」的笔记写进 `edges/职业选择--小庙会供着大佛/`，已由 [#633](https://github.com/VirusPC/edges-brain-viruspc/pull/633) 合入。「日复盘开出 PR 后紧跟一份 review HTML 审阅页」任务卡已由 [#634](https://github.com/VirusPC/edges-brain-viruspc/pull/634) 合入。昨日、前日的日复盘 [#631](https://github.com/VirusPC/edges-brain-viruspc/pull/631)、[#632](https://github.com/VirusPC/edges-brain-viruspc/pull/632) 已合入。

## 建议补充内容清单

- 新任务卡（根板 backlog）：日复盘的对话主源改为实际可用的来源，并处理搜索索引滞后。依据是 11-29、11-30 两次运行里 ReadTranscript 都读不了其他助手（这次子运行还因此卡死），而且索引滞后 10 小时以上。写入路径：`.edges/tasks/backlog/2026-11-30--日复盘对话主源改为可用来源并处理搜索索引滞后/INDEX.md`。
- 已有，不重复：孙宇晨「小庙供大佛」的笔记（#633 已合入）；review HTML 审阅页任务卡（#634 已合入）。
- 不做：通用-辅助里查「张开翼」是谁的问答。用户问的是公开人物身份，助手查到后已经回答，没有后续要跟的事，以后也用不到，所以不落笔记或任务。
- 不做：Grok Bot 按外部安装说明装了 hard-labor 技能，最后一步要用户自己在授权页确认。这是一次性安装，剩下的授权只能由用户在页面上完成。助手说的「每条评论先给草稿，用户点头才发」和现有的对外发布前要确认的约定是一回事，所以不另写记忆，也不落任务。
- 本次没有私人内容要写进私密脑，所以没有 edges-brain-viruspc-private 的 PR。
