---
name: project_mac_codex_cli_is_homebrew_01720
description: >-
  在用户的 Mac 上调用或排查 Codex CLI 时打开：现行可用的是 Homebrew 安装的 0.172.0；旧的独立安装和 npm
  全局安装已删，避免抢 PATH。
metadata:
  edges-title: Mac 上现行 Codex CLI 是 Homebrew 0.172.0
  edges-type: project
  edges-origin-session-id: daily-retro-2026-12-02
  edges-agent-client: grok-bot
  edges-username: 日复盘
  edges-email: grok-bot@users.noreply.github.com
  edges-updated-at: '2026-12-02T05:31:00+08:00'
---

截至 2026-12-01，用户 Mac 上现行可用的 Codex CLI 是 Homebrew 安装的 0.172.0。当天已删掉会抢 PATH 的旧副本：`~/.local/bin/codex`（0.144.3）以及损坏的 nvm/npm 全局 `@openai/codex`。登录用的是用户自己的 ChatGPT 账号。

**Why:**
2026-12-01 上午，用户在「coding agent 团队管理」里问这台电脑上的 Codex 是不是不能用、没登录。排查后确认旧安装已不可用，Homebrew 的 0.172.0 可以正常应答。当天下午 14:28（Asia/Shanghai）用户说「删掉旧的」，助手删掉了那两份旧副本，只保留 Homebrew 这一份。这是已验证的本机事实，以后在这台 Mac 上调用 Codex 时还要用到。

**How to apply:**
- 在这台 Mac 上启动或排查 Codex 时，先确认 PATH 命中的是 Homebrew 的 `codex`，版本按 `codex --version` 现场核对，不要再启用或安装旧的独立副本、也不要再装一份会抢 PATH 的 npm 全局包。
- 本条记录的是 2026-12-01 的验证结果。用户日后若改用其它安装来源或升级了版本，以现场版本为准，并更新本条。
- 不要把登录凭据、账号标识或本机私有路径细节写进公开仓其它文件。
