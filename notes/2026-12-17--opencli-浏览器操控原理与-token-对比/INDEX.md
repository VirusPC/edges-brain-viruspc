# OpenCLI 浏览器操控原理与 token 对比

> 这篇笔记要回答三个问题：OpenCLI 操控浏览器为什么不需要屏幕亮着；OpenCLI 是不是就是 browser use；同样的任务下，有没有人比较过 OpenCLI 和其他浏览器操控方式消耗的 token。总体结论是：OpenCLI 直接在浏览器内部下指令，不经过操作系统的屏幕和键鼠，所以屏幕熄灭或锁屏都不影响它；它操控网页的部分本质上就是 browser use，只是把常见网站封装成了现成的命令行命令；已有的实测显示，它比依赖截图的浏览器控制更省 token，而命令行方式比 MCP 方式更省 token 的主要原因，是不必让大段工具定义常驻上下文。

## 背景

2026 年 12 月 17 日，peng cheng 发现公司的 MacBook 处于锁屏状态，这会影响 Codex 在这台电脑上做 computer use，于是问能不能远程帮忙解锁。computer use 是让 AI 像人一样看着屏幕、操作鼠标和键盘来使用电脑的能力。远程解锁没有成功，之后话题转到了 OpenCLI：peng cheng 发现 OpenCLI 可以操控浏览器，而且不需要屏幕开启，便追问这背后的原理，接着又追问 OpenCLI 与 browser use 的关系，以及有没有人做过同样任务下的 token 对比。最后他要求把这段讨论记成一篇笔记。

## 主题

这场对话讨论的是：当电脑屏幕熄灭或锁屏时，为什么有的 AI 操控方式会失效，有的却照常工作；OpenCLI 属于哪一类；以及在完成同样的网页任务时，不同操控方式消耗的 token（模型处理文字时的计量单位，消耗越多通常意味着费用越高、上下文越容易被占满）有多大差别。

- 难点一：computer use 和 OpenCLI 看起来都是“让 AI 操作电脑上的东西”，但它们工作在完全不同的层次。前者依赖操作系统的图形界面，后者直接和浏览器进程对话。不先分清这一点，就解释不了为什么锁屏只卡住前者。
- 难点二：OpenCLI 既像一个浏览器自动化工具，又提供大量针对具体网站的现成命令，所以“它是不是 browser use”这个问题需要区分“操控网页的本质”和“对外的使用形态”。
- 难点三：token 对比的数据来自不同作者、不同任务和不同对照对象，不能直接横向相加。需要分清哪些数据是在比较 OpenCLI 与带截图的浏览器控制，哪些只是在比较命令行与 MCP 这两种接入方式，还要区分目标网站有没有现成适配器。

## 过程

### 时刻不详：能否远程解锁 MacBook

peng cheng 问能否帮他解锁 MacBook 的屏幕，并说明锁屏影响了 Codex 做 computer use。检查后确认这台 MacBook 确实处于锁屏状态。尝试唤醒了它的屏幕，但没能远程解开锁屏。原因是 macOS 的锁屏界面会启用安全输入保护，命令行和脚本都不能往登录框里模拟输入密码，系统也没有提供可以跳过锁屏的接口。当时的结论是，这次只能由 peng cheng 自己在电脑前解开，或者借助本机已安装的其他远程桌面软件输入密码解锁。同时提出，解开之后如果需要防止电脑在跑 Codex 时再次自动熄屏锁屏，可以在后台挂一个防止休眠的命令。

### 时刻不详：为什么 OpenCLI 操控浏览器不需要屏幕开启

peng cheng 发现 OpenCLI 可以操控浏览器，并且不需要屏幕开启，便问这是什么原理。

回答的核心是：OpenCLI 不经过操作系统的屏幕和键鼠，而是直接从浏览器内部操控网页。它有两条通路。

第一条是默认使用的 Browser Bridge。Browser Bridge 可以理解为“浏览器桥接”，它由一个装在 Chrome 里的扩展和一个在本机后台常驻运行的进程（daemon，守护进程）组成。`opencli` 命令行先通过本机地址 `127.0.0.1:19825` 和这个后台进程通信，后台进程再通过 WebSocket（一种在两端之间保持长连接、可以随时互相发消息的通信方式）通知 Chrome 里的 Browser Bridge 扩展。扩展接着通过 `chrome.debugger` 调用 CDP，或者直接在网页里执行 JavaScript。CDP 是 Chrome DevTools Protocol 的缩写，中文叫 Chrome 开发者工具协议，也就是浏览器开发者工具在底层用来调试和操控页面的那套接口。通过这些接口，OpenCLI 可以完成打开网页、读取页面结构（包括 DOM，即网页的文档结构，以及无障碍树，即浏览器整理出来的、描述页面上有哪些按钮、链接和文字的结构化清单）、点击、填表和抓取数据，并且直接沿用 Chrome 里已经登录的会话，不需要另外导出 Cookie（浏览器保存登录状态用的小段数据）。

第二条是直连 CDP 模式。通过设置环境变量 `OPENCLI_CDP_ENDPOINT`，OpenCLI 可以直接连接一个开启了远程调试端口的 Chrome，包括没有界面的无头模式（Headless Chrome）。

只要电脑没有进入整机休眠，Chrome 进程和扩展就在后台照常运行，这些协议调用完全不依赖物理屏幕是否点亮，也不依赖桌面是否解锁。

对比之下，Codex 的 computer use 走的是操作系统的图形界面层：它先截取桌面画面，再向系统发送模拟的鼠标点击和键盘输入。macOS 锁屏后，负责显示窗口的系统组件 WindowServer 会切换到锁屏界面，并拦截普通程序的截屏和输入，所以依靠图形界面操作的 computer use 会卡住，而直接和浏览器进程对话的 OpenCLI 不受影响。

### 时刻不详：OpenCLI 本身是不是 browser use

peng cheng 接着确认：也就是说 OpenCLI 本身是 browser use。browser use 指让 AI 在浏览器内部操作网页的一类能力，与操作整个桌面的 computer use 相对。

回答是：对，在操控网页这部分，OpenCLI 本质上就是 browser use，只作用于浏览器内部，不碰操作系统的桌面和键鼠。它与一般 browser use 略有不同的地方在于，OpenCLI 把 170 多个常见网站的操作封装成了确定性的命令行命令和站点适配器（adapter，针对某个网站预先写好的操作规则）。这些命令背后按需走浏览器扩展或 CDP，对于不依赖页面的网站甚至直接调用网站接口；对于没有适配器的网站，则保留通用的 `opencli browser` 基础操作命令。所以它用起来更像一个命令行工具。

### 时刻不详：同样的任务，有人做过 token 对比吗

peng cheng 问，同样的任务有没有人做过 token 对比。查到的实测主要有两类。

第一类是 OpenCLI 对比带截图的浏览器控制（Claude in Chrome，Claude 在 Chrome 浏览器里操作网页的扩展）。DEV Community 上 2026 年 10 月 7 日发布的一篇实测文章给出了以下数据：

- `claude-in-chrome` 返回截图的调用，单次中位数是 1,855 个 token。这类调用只占总调用次数的 23%，却占总 token 的 49%。只返回文本的调用，单次中位数是 373 个 token，所以带截图的调用大约是纯文本调用的 5 倍。
- `opencli` 单次调用的中位数是 397 个 token，与纯文本调用接近。
- 在 Telegram Web、GitHub、Cloudflare、Google、LinkedIn 等 9 个相同网站上对比，`opencli` 赢了 7 个，按调用量加权平均每次省下约 27% 的 token。登录状态复杂的网页应用差距最大：Telegram Web 省 85%，GitHub 省 42%，Cloudflare 省 35%，Google 省 28%，LinkedIn 省 19%。
- 在另一组保持相同精度的对照里，OpenCLI 的总 token 少了 42%，费用低了 62%。

第二类是命令行（CLI）对比 MCP，作为同源机制的参考。MCP 是 Model Context Protocol 的缩写，中文叫模型上下文协议，是一种让 AI 客户端以统一方式接入外部工具的协议。这类对比不直接比较 OpenCLI，但说明了“用命令行调用工具”为什么比“把工具作为 MCP 接入”更省 token：

- octomind 在 2026 年 10 月 12 日发布的实测对比了 Playwright CLI 和 Playwright MCP（Playwright 是一个浏览器自动化工具）。单次抓取完整页面的无障碍树快照时，两者的 token 几乎一样，Hacker News 页面都在 12,301 到 12,302 个 token 左右。真正拉开差距的是工具定义常驻上下文的开销：Playwright MCP 默认每一轮都带着 25 个工具的定义，共 4,413 个 token，一个 40 轮的会话即使完全不打开网页，也要多占约 176,000 个 token。CLI 平时只占约 22 个 token，实际使用时再读取说明用法的 skill（3,688 个 token）。
- joanmedia 在 2026 年 3 月 12 日整理的一篇对比，以电商购物车的 7 步流程为例：MCP 反复把完整的无障碍树放进上下文，7 步累计约 7,400 多个 token 的页面状态，整场会话约 114,000 个 token；CLI 把页面快照写入文件，命令只返回简短结果，需要时再读取快照，7 步命令只占约 150 个 token 加上一次按需读取的快照，整场会话约 27,000 个 token。

回答还区分了两种使用场景。如果目标网站有 OpenCLI 现成的适配器，或者已经封装成适配器，工具本身不在内部调用大模型做推理，一条命令就直接输出结构化的 JSON 结果，和每一步都要截屏再推理的 computer use 或 browser use 相比，token 差距通常在一个数量级以上。如果是没有适配器的新页面，要靠外部 Agent 调用 `opencli browser` 一步步试探，省下的主要是“不反复传截图”和“不让大段 MCP 工具定义常驻上下文”这两部分，消耗与一般以文字描述页面的命令行 browser use 处于同一量级。

### 时刻不详：要求记录一篇笔记

peng cheng 要求把这段讨论记录成一篇笔记，于是整理成本篇。

## 结果

三个追问都得到了回答：OpenCLI 不需要屏幕开启，是因为它通过浏览器内部的协议操控网页；OpenCLI 操控网页的部分本质上是 browser use；已有实测表明，OpenCLI 比带截图的浏览器控制更省 token，命令行方式也比 MCP 方式更省上下文。远程解锁 MacBook 这件事没有完成，仍然需要 peng cheng 自己在电脑前或通过其他远程桌面软件解锁。对话中提出过的“后台挂防止休眠命令”没有执行。本篇笔记已经整理完成，通过 PR 提交审阅，尚未合并。

## 所学

**为什么锁屏只影响 computer use。** 判断一种 AI 操控方式会不会受锁屏影响，关键看它作用在哪一层。作用在操作系统图形界面层的方式，要看屏幕画面、要向系统发送键鼠事件，锁屏后这两件事都会被系统拦截。作用在浏览器内部的方式，通过浏览器自己的调试协议或页面脚本读写网页，浏览器进程只要还在运行就能响应，与屏幕和锁屏状态无关。边界是整机休眠：电脑一旦整机休眠，Chrome 进程也停止运行，OpenCLI 同样无法工作。

**OpenCLI 与 browser use 的关系。** 从机制上看，OpenCLI 操控网页的部分就是 browser use。从使用形态上看，它更像命令行工具：常见网站被封装成固定的命令和适配器，调用结果是确定的，不需要模型每一步都观察页面再决定下一步；没有适配器的网站则退回到通用的浏览器操作命令，这时它的工作方式和一般的 browser use 接近。

**token 差距从哪里来。** 已有实测指向四个来源。第一是截图：一张截图进入模型上下文的成本明显高于同等信息的文字描述，DEV Community 的实测中带截图的调用约是纯文本调用的 5 倍。第二是工具定义：MCP 方式会把所有工具的定义在每一轮都放进上下文，octomind 的实测中这部分是每轮 4,413 个 token，而命令行方式平时几乎不占。第三是页面状态的传递方式：MCP 方式反复把完整的页面结构放回上下文，命令行方式可以把快照写入文件、只返回简短结果，按需再读。第四，如果网站有现成适配器，一条命令就能完成多步操作并返回结构化结果，省下的是中间每一步的观察和推理。

**取舍与边界。** 这些对比数据的对照对象并不相同：DEV Community 比较的是 OpenCLI 与 Claude in Chrome，octomind 和 joanmedia 比较的是 Playwright 的命令行与 MCP 两种形态，后者只能作为机制参考，不能当作 OpenCLI 本身的实测数据。另外，省 token 不等于在所有任务上都更合适：对话中没有比较操作成功率、速度或对复杂交互页面的适应能力，这些方面目前没有结论。

## 行动指南

### 主题行动指南

#### 背景

需要让 AI 在一台电脑上完成网页相关的任务，而这台电脑可能熄屏或锁屏，或者希望控制完成同样任务所消耗的 token。

#### 核心问题

怎样判断应该用依赖屏幕的 computer use，还是用在浏览器内部工作的 browser use 或 OpenCLI，以及怎样估计两者的 token 差别。

#### 核心解决方案

1. 先判断任务是否只涉及浏览器里的网页。如果是，优先考虑在浏览器内部工作的方式，例如 OpenCLI 或一般的 browser use，因为它们不依赖屏幕点亮或桌面解锁。可选项是 computer use；当任务还要操作浏览器以外的桌面应用时才需要它，而它在锁屏后会因为系统拦截截屏和输入而卡住。
2. 再看目标网站有没有 OpenCLI 现成的站点适配器。有的话，直接用对应的命令，一条命令就能拿到结构化结果，token 消耗最低。
3. 没有适配器时，用通用的浏览器操作命令（如 `opencli browser`）让 Agent 逐步操作页面。这时仍然比反复传截图的方式省 token，但节省幅度小于有适配器的情况。
4. 如果在命令行接入和 MCP 接入之间选择，并且运行环境有命令行可用，优先考虑命令行接入，因为它不需要让大段工具定义常驻上下文，还可以把页面快照写入文件、按需读取。
5. 电脑需要长时间无人值守地运行浏览器任务时，确认电脑不会进入整机休眠，因为整机休眠会让浏览器进程停止运行。

#### 验收标准

- 能说明 computer use 和 OpenCLI 分别工作在哪一层，以及为什么锁屏只影响前者。
- 能根据目标网站有没有适配器，判断 OpenCLI 的 token 节省大致属于哪一档。
- 引用 token 对比数据时，能说清每组数据比较的是哪两种方式，不把 Playwright 命令行与 MCP 的对比当成 OpenCLI 的实测。

### 细节与其他

#### 若 Mac 锁屏导致 Codex 的 computer use 无法继续

则：远程无法解开锁屏，因为 macOS 锁屏界面启用了安全输入保护，命令行和脚本不能向登录框模拟输入密码，也没有系统接口可以跳过锁屏。需要本人在电脑前解锁，或通过本机已安装的其他远程桌面软件输入密码。解锁后可以考虑在后台挂防止休眠的命令，避免再次自动熄屏锁屏；对话中只提出了这个办法，没有执行。

#### 若任务只在浏览器里完成，而电脑可能熄屏或锁屏

则：可以改用 OpenCLI 这类在浏览器内部工作的工具。它默认通过 Browser Bridge 扩展和后台进程通信，也可以通过 `OPENCLI_CDP_ENDPOINT` 直连开启了调试端口的 Chrome，这两种方式都不依赖屏幕。

## 补充说明

- 原始材料：peng cheng 与 Grok Bot 在 2026 年 12 月 17 日的对话，从询问能否远程解锁 MacBook 开始，到要求“记录一篇笔记”为止。对话中没有逐条记录具体时刻，所以过程小节写“时刻不详”。
- [OpenCLI Browser Bridge 文档](https://opencli.info/docs/guide/browser-bridge.html) — 说明默认的 Browser Bridge 通路：命令行、后台进程与 Chrome 扩展如何协作。
- [OpenCLI 架构文档](https://github.com/jackwener/OpenCLI/blob/main/docs/developer/architecture.md) — OpenCLI 仓库里的架构说明。
- [OpenCLI 直连 CDP 文档](https://opencli.info/docs/advanced/cdp.html) — 说明通过 `OPENCLI_CDP_ENDPOINT` 直连开启远程调试端口的 Chrome。
- [OpenCLI 官方对比页](https://opencli.info/compare) — 官方对 OpenCLI 与其他浏览器操控方式的对比。
- [opencli vs claude-in-chrome token use](https://dev.to/vousmeevoyez/your-browser-agent-pays-to-look-at-pictures-opencli-vs-claude-in-chrome-token-use-52ae) — DEV Community 实测，2026 年 10 月 7 日，比较 OpenCLI 与带截图的 Claude in Chrome 的 token 消耗。
- [Playwright MCP vs CLI](https://octomind.run/blog/playwright-mcp-vs-cli) — octomind 实测，2026 年 10 月 12 日，比较 Playwright 命令行与 MCP 的 token 消耗，重点是工具定义的常驻开销。
- [CLI vs MCP: the technical comparison for Playwright browser automation](https://www.joanmedia.dev/ai-blog/cli-vs-mcp-the-technical-comparison-for-playwright-browser-automation) — joanmedia 整理，2026 年 3 月 12 日，以电商购物车 7 步流程比较命令行与 MCP 的会话 token。
- 相关笔记：[MCP 与 CLI 的选型](../../projects/agent-infra/notes/2026-11-15--mcp-与-cli-的选型/INDEX.md) — 讨论什么情况下把能力封装成 MCP、什么情况下用命令行，可与本篇的 token 对比参照阅读。
