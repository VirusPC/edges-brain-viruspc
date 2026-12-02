---
name: project_codex_multi_agent_v2_mailbox
description: >-
  在 Codex 里要用子代理彼此通信或收发结果时打开：点对点通信在 multi_agent_v2，默认关闭； send_message 进对方
  mailbox，不会立刻开新一轮。
metadata:
  edges-title: Codex 子代理点对点通信靠 multi_agent_v2，默认关闭，消息进 mailbox
  edges-type: project
  edges-origin-session-id: daily-retro-2026-12-03
  edges-agent-client: grok-bot
  edges-username: 日复盘
  edges-email: grok-bot@users.noreply.github.com
  edges-updated-at: '2026-12-03T05:24:56+08:00'
---

截至 2026-12-02，Codex 里子代理之间的点对点通信（`list_agents` / `send_message`）属于 `multi_agent_v2`：源码里标为 Stable，但默认关闭，需在 `~/.codex/config.toml` 的 `[features]` 里打开 `multi_agent_v2 = true`。`send_message` 只把消息排进对方的 mailbox（信箱），不会让对方马上开始新一轮；要立刻派活用 `followup_task`。默认开启的仍是已被标成废弃的旧版 `multi_agent`，那一套没有子代理互发消息，结果由父代理收回。

**Why:**
2026-12-02 上午，用户问 Codex 是否支持 agent teams、子代理之间能否通信、这是实验功能还是正式功能、消息是不是发进信箱。根据当时 Codex 仓库 main 的功能开关与提示词：旧版 `multi_agent` 默认开着但已废弃；新版 `multi_agent_v2` 才有路径化点对点通信，默认关；消息投递就是 mailbox。助手先说过「协调只能经过主代理」，随后根据源码更正为 worker 可以给父代理或其他 worker 发消息。用户后续还可能在 Codex 里开子代理或排障通信，需要用到这一区别。

**How to apply:**
- 不要把 Codex 的子代理工作流叫成 Claude Code 那种 agent teams。要子代理互发消息或按任务路径联络，先在 `config.toml` 打开 `multi_agent_v2`；若当前安装报不认识该开关，说明这一版还没带上，不要强行当作已启用。
- 本条依据的是 2026-12-02 对 Codex 仓库当时 main 的查阅。用户当时常用的是 0.172.0，助手当时未核对该版本是否已包含第三版（约 2026-11-30 至 12-01 合入）的全部行为。以后以现场版本和官方说明为准，有出入则更新本条。
- 不要把本机配置路径以外的私有内容，或未验证的版本猜测，写进其它公开文件。
