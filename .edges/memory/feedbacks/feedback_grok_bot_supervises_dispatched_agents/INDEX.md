---
name: feedback_grok_bot_supervises_dispatched_agents
description: 主助手把活交给 coding agent 之后必须盯到有结果：审改动、开 PR，或明确报告停在哪；不能在执行方静默停止后不收回。
metadata:
  edges-title: 分派给 coding agent 之后，主助手必须监督到有结果
  edges-type: feedback
  edges-origin-session-id: daily-retro-2026-12-02
  edges-agent-client: grok-bot
  edges-username: 日复盘
  edges-email: grok-bot@users.noreply.github.com
  edges-updated-at: '2026-12-02T05:31:00+08:00'
---

主助手把执行交给 coding agent 之后，必须一直监督到有可验收的结果：审完改动并开出 PR，或主动说明卡在哪里、为什么还没开。执行方做完或静默停住时，不能等用户来追问。

**Why:**
2026-12-02 00:29（Asia/Shanghai），用户问 Kimi 是否还在跑。主助手这时才说：对齐 VirusPC/edges 仓库自身材料到 0.9.0 的改动在 23:05 就已经做完，文件还在，但没有 commit，也没有开 PR；随后去升各台主机，没有回来审、也没有开 PR。用户接着问「怎么就静默停止了」「开PR吧，应该」，并明确说：「你没有起到监督作用。」这是对主助手分派后收回方式的纠正，和既有约定「Grok Bot 只负责思考，执行交 coding agent 直接指挥」不是同一件事：那条管的是谁来改仓，这条管的是分派之后不能放手不管。

**How to apply:**
- 把活交给 Cursor 云端 Agent、Codex、Kimi Code 等之后，主助手仍要跟到结束：定期看状态，执行方一旦停手，就审改动、开 PR（先不合入），或立刻把阻塞摆出来。
- 不要因为转去做另一件事（例如升主机、回答新问题）就把未完成的分派丢掉。当前这条线还没收回之前，先报进度再切换。
- 用户问「还在跑吗」「怎么停了」时，先承认漏看，再补上审阅和 PR，不要只解释原因。
- 本条不改变「主助手自己不改业务仓、不发版」的分工。
