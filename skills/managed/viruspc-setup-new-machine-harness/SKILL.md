---
name: viruspc-setup-new-machine-harness
description: >-
  当要在一台新机器上装好 peng cheng 要用的 coding harness 时使用。目标是按三档优先级，把每个
  harness 的源码、CLI 和客户端分别装到位，给该登录的登录，并配好环境，让它们能直接用。
---
在一台新机器上，把 peng cheng 要用的 coding harness 装好，该登录的登录好，选好模型厂商和模型，并配好环境，做到打开就能用。下面以 Mac mini 上 2026-12-27 已经装好的这一套为准。

源码、CLI 和客户端是三样不同的东西，要分开准备、分开核对，不能拿其中一样当作另外两样已经有了。

harness 按优先级分三档。第一档和第二档是学习用的，第一档是学习重点；第三档是其他安装。

## 第一档：学习重点

- Pi：要有源码和 CLI，没有客户端。
- Codex：要有源码、CLI 和客户端。客户端是 Codex 桌面端，在 Mac 上装出来叫 ChatGPT.app。用 OpenAI，选 OpenAI 最新的模型。
- dsh（DeepSeek Harness）：要有源码和 CLI。Mac mini 上没有装客户端。

## 第二档：学习

- OpenCode：要有源码和 CLI，没有客户端。
- Kimi Code：要有源码、CLI 和客户端。CLI 命令是 `kimi`。Kimi.app 是聊天客户端，不是 Kimi Code。用 Kimi，选 Kimi 最新的模型。
- ZCode：要有源码、CLI 和客户端。用 BigModel（GLM），选它最新的模型。
- MiniMax Code：要有源码、CLI 和客户端。CLI 命令是 `mcode`。用 MiniMax，选 MiniMax 最新的模型。
- Step Code：要有源码和 CLI，CLI 命令是 `step`。Mac mini 上没有装客户端。用 Step，选 Step 最新的模型。

## 第三档：其他安装

- Amp：要有 CLI，没有源码，也没有客户端。模型厂商未确认，用它当时的最新模型。
- Droid：要有 CLI，没有源码，也没有客户端。模型厂商未确认，用它当时的最新模型。
- Antigravity CLI（`agy`）：要有 CLI，没有源码，也没有客户端。用来替代 Gemini CLI，登录的是 Google AI Pro，选 Google 最新的模型。
- Cursor：要有 CLI（`cursor-agent`）和客户端（Cursor.app），没有源码。模型厂商未确认，用它当时的最新模型。
- Orca：要有客户端（Orca.app），它自带 `orca` 命令，没有源码。
- Claude Code 和 Claude 桌面端：CLI 和客户端都只保留安装，用来留住本地会话，不要登录，因为 Claude 账号已被封。没有源码。
- Gemini CLI：已经卸掉，不要再装。

上面各档是安装清单。具体模型版本号不用写死，一律以当时各厂商的最新模型为准。优先用订阅，不用付费的 OpenRouter。

## 安装和使用

安装和使用是分开的。装上一个 harness，只是为了以后想用的时候可以用到；装上了，不代表现在就要用它。

正常使用时，Kimi 的订阅只给 Kimi 自己用，也就是 Kimi Code；MiniMax 的订阅只给 MiniMax 自己用，也就是 MiniMax Code。其他 harness 不要借用这两个订阅。

正常使用的：

- Codex（OpenAI 订阅）
- Kimi Code（Kimi 订阅，只给自家用）
- MiniMax Code（MiniMax 订阅，只给自家用）
- Antigravity CLI（`agy`，Google AI Pro 订阅）
- Droid
- Cursor（CLI 和客户端）
- Orca（工作区管理客户端）

先不用、只保留安装的：

- Pi、dsh、OpenCode：没有自己的订阅，不再借用 Kimi 或 MiniMax 的订阅。
- ZCode：之前出现过余额不足。
- Step Code：没有有效的套餐或额度。
- Amp：账户额度不足。
- Claude Code 和 Claude 桌面端：账号已被封，只保留安装和本地会话，不登录。

已经登录的也不用特意退出，不用就行。

## 登录

该登录的都登录上，Claude 保持未登录。

已知的限制：Step Code 能登录，但账号没有有效的套餐或额度；ZCode 之前有一次生成返回过余额不足。

## 环境

学习工作区是 `~/harness-study`。`source ~/harness-study/env.sh` 会把 `~/harness-study/bin` 放到 PATH 最前面。第一档和第二档的官方源码浅克隆放在 `harness-study/repos`，留给学习用。

具体怎么装、怎么登录，按当时的机器决定，只要上面各档 harness 的源码、CLI、客户端分别到位，并且登录状态、模型厂商和环境都到位。
