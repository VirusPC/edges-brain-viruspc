---
name: project_codex_phone_resume_blocked_by_desktop_writer
description: >-
  手机续接 Codex 会话提示 already has an active writer 时打开：电脑端 Codex
  后台服务还握着写入锁，只退出终端会话不够，要重启后台服务。
metadata:
  edges-title: 手机续接 Codex 会话被电脑端写入锁挡住时要重启后台服务
  edges-type: project
  edges-origin-session-id: daily-retro-2026-12-10
  edges-agent-client: grok-bot
  edges-username: 日复盘
  edges-email: grok-bot@users.noreply.github.com
  edges-updated-at: '2026-12-10T05:25:20+08:00'
---

在手机上接着用某个 Codex 会话时，如果提示该会话 already has an active writer，说明电脑上的 Codex 还占着这个会话的写入锁。只退出终端里的 Codex 不够，要重启电脑上的 Codex 后台服务，锁才会释放，手机才能接上。

**Why:**
2026-12-09 12:35（Asia/Shanghai）用户在 Grok Bot 里说，要在手机上继续 MacBook 上的一个 Codex 会话，但电脑端连着，手机控制不了，要求关掉电脑上的会话。助手先只退出了 Cursor 终端里的 Codex，手机 12:40 再试仍被挡；用户问「这么难关么」。12:41 助手重启了 Codex 后台服务，手机 12:42 再接就加载成功，之后没有再出现 active writer 报错。会话本身没有归档或删除。

**How to apply:**
- 用户要把 Codex 会话从电脑转到手机继续时，直接找出占锁的会话，退出终端会话的同时重启电脑上的 Codex 后台服务，不要反复确认或只做一半。
- 只重启后台服务，不归档、不删除会话。
- 本条是 2026-12-09 在那台 MacBook 上验证的做法。以后 Codex 改了锁机制或服务形态，以现场情况为准并更新本条。
