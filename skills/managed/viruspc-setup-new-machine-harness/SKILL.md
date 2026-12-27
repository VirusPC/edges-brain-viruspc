---
name: viruspc-setup-new-machine-harness
description: >-
  当要在一台新机器上装好 peng cheng 要用的 coding harness 时使用。目标是装上他要的
  harness，给该登录的登录，并配好环境，让它们能直接用。
---
在一台新机器上，把 peng cheng 要用的 coding harness 装好，该登录的登录好，选好模型厂商和模型，并配好环境，做到打开就能用。下面以 Mac mini 上 2026-12-27 已经装好的这一套为准。

## 要装的 harness，以及模型厂商

学习用的这一套：

- Pi：用 MiniMax，选 MiniMax 最新的模型。不再用 Kimi，因为 MiniMax 底层就是 Pi。
- Codex（CLI 和桌面端）：用 OpenAI，选 OpenAI 最新的模型。
- dsh：用 Kimi 订阅，选 Kimi 最新的模型。
- OpenCode：用 Kimi 订阅，选 Kimi 最新的模型。
- Kimi Code（CLI 和桌面端）：用 Kimi，选 Kimi 最新的模型。
- ZCode（CLI 和桌面端）：用 BigModel（GLM），选它最新的模型。
- MiniMax Code（CLI `mcode` 和桌面端）：用 MiniMax，选 MiniMax 最新的模型。
- Step Code：用 Step，选 Step 最新的模型。

同一天后来也装上并登录的：

- Amp：模型厂商未确认，用它当时的最新模型。
- Droid：模型厂商未确认，用它当时的最新模型。
- Antigravity CLI（`agy`）：用来替代 Gemini CLI，登录的是 Google AI Pro，选 Google 最新的模型。
- Cursor 桌面端：模型厂商未确认，用它当时的最新模型。
- Orca 桌面端。

不登录或不装的：

- Claude Code 和 Claude 桌面端只保留安装，用来留住本地会话，不要登录，因为 Claude 账号已被封。
- Gemini CLI 已经卸掉，不要再装。

具体版本号不用写死，一律以当时各厂商的最新模型为准。优先用订阅，不用付费的 OpenRouter。

## 登录

该登录的都登录上，Claude 保持未登录。

已知的限制：Step Code 能登录，但账号没有有效的套餐或额度；ZCode 之前有一次生成返回过余额不足。

## 环境

学习工作区是 `~/harness-study`。`source ~/harness-study/env.sh` 会把 `~/harness-study/bin` 放到 PATH 最前面。各 harness 的官方源码浅克隆放在 `harness-study/repos`，留给学习用。

具体怎么装、怎么登录，按当时的机器决定，只要上面这些 harness、登录状态、模型厂商和环境都到位。
