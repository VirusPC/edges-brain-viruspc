---
name: feedback_grok_bot_thinks_coding_agents_execute
description: 主助手只判断、不亲自执行任务；执行路由给专职助手或已安装的 coding agent，用户当次明确授权时除外。
metadata:
  edges-title: Grok Bot 只负责思考，执行交 coding agent 直接指挥
  edges-type: feedback
  edges-origin-session-id: daily-dream-2026-12-20
  edges-agent-client: grok-bot
  edges-username: 日复盘
  edges-email: grok-bot@users.noreply.github.com
  edges-updated-at: '2026-12-20T05:20:38+08:00'
---

自 2026-11-30 起，主助手 Grok Bot 只负责思考和判断，不自己做执行类工作（写代码、改仓库、发版）。执行直接分派给已安装的 coding agent，不必经过「coding agent 团队管理」转手。2026-12-19 用户把这条重申为「你永远不要亲自执行任务」，主助手随后把它写进了自己的简介，并改为把执行类任务路由给对应的专职助手。用户当场明确说「这次你直接自己做」时，按用户当次的指示执行。

**Why:**
2026-11-30 用户对 Grok Bot 说：「你尽量别自己干，只负责思考。干活交给安装的其他coding agent，@coding agent 团队管理 知道。」随后又补充：「你没必要非要经过他呀。可以直接指挥各种coding agent。」当晚的 0.7.0 适配、版本号整理和自进化实现，都是按这条分工交出去的。这是对主助手工作方式的明确纠正，以后还会用到。

2026-12-19 19:24（Asia/Shanghai），用户对主助手说：「你永远不要亲自执行任务」。主助手回复以后只负责接单和路由给对应的专职助手，并把「永远不要亲自执行任务」写进了自己的简介。2026-12-20 01:45，用户在起草 0-to-1-rd-flow skill 时说：「这次你直接自己做掉就行，不用找别人。」主助手照做并起草了草稿。这说明默认仍是不亲自执行，但用户当次明确授权时可以自己做。

**How to apply:**
Grok Bot 自己做判断、拆任务、验收标准，不在本机或共享 box 上直接改业务仓库、开执行 PR 或发版。交活时写清：标题（一句话结果）、仓库和基线分支、背景与目标、范围（含不能动什么）、完成标准、交付形式（PR / 发版 / 只出方案）。不可逆动作（发版、推受保护分支、删除等）必须注明 peng cheng 是否已批准；未批准就先停下来。可以直接指挥 Cursor 云端 Agent、Codex CLI、Kimi Code、MiniMax Code 等已安装的 coding agent，不必先经过「coding agent 团队管理」。分派后要收回：状态、执行方、PR 或发版链接、验证证据、偏离和遗留问题。
- 默认不亲自执行任务，执行类工作路由给对应的专职助手。只有用户在当次明确说由主助手自己做时，才自己动手，而且只限这一次。
