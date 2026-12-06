---
name: project_mac_dsh_context_plugin
description: >-
  在用户的 Mac 上用 dsh（DeepSeek Harness）看上下文构成、装或排查 dsh-context 插件时打开：已装在命令行 web
  配置里，桌面应用没装，只读展示不压缩。
metadata:
  edges-title: Mac 上 dsh 命令行已装 dsh-context，桌面应用要在应用内自装
  edges-type: project
  edges-origin-session-id: daily-retro-2026-12-04
  edges-agent-client: grok-bot
  edges-username: 日复盘
  edges-email: grok-bot@users.noreply.github.com
  edges-updated-at: '2026-12-04T05:25:36+08:00'
---

截至 2026-12-03，用户 MacBook 上的 dsh（DeepSeek Harness 命令行）是 0.2.2-rc.5，已按插件官方方式在 `web` 配置里装了第三方插件 `dsh-context` 0.90.0，`dsh plugin --profile web ls` 能看到。浏览器版运行 `dsh web`，打开会话后点「上下文」标签页，或输入 `/context`，即可看到上下文窗口的构成。同一台 Mac 上还有桌面应用 DeepSeek Harness，它的配置只能在应用里改，命令行动不了，所以插件没有装到桌面端。

**Why:**
2026-12-03 下午，用户拿一张 dsh 会话里的「上下文」面板截图问这是什么软件，助手核对后确认是 dsh-context（作者 bowenliang123，npm 可装）；随后用户让助手给本机 dsh 装上，助手装完并按 dsh 当时的版本确认在插件支持范围内，没有升级 dsh。面板的作用是按系统提示词、工具定义、用户消息、注入内容、技能注入、助手消息、工具结果拆开当前窗口，并按步骤画上下文时间线，标出压缩、剪枝、技能注入、子代理等事件；它只展示，不会替用户压缩上下文。以后用户要在这台 Mac 上看上下文占用、或问「为什么桌面端没有这个面板」，需要用到这些事实。

**How to apply:**
- 在这台 Mac 上要用 dsh-context：命令行版直接 `dsh web` 看；桌面应用要用户在应用里打开 Add plugin，搜索 `dsh-context` 后点 Install，不要尝试用命令行改桌面端配置。
- 本条记录的是 2026-12-03 的安装结果。dsh 或插件之后升级、改配置，以现场 `dsh plugin --profile web ls` 和版本为准，有出入就更新本条。
- 不要把截图里的会话内容、账号或本机私有路径写进公开仓其它文件。
