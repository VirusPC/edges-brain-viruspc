---
name: daily-conversation-deposit
description: >-
  每日 dream 复盘（日复盘）。每天 05:00（Asia/Shanghai）在 Grok Bot box 运行，路径 = langfuse：
  调用 edges-dream（经 edges-observe 拉取同一窗口的 Langfuse observations），回顾各助手对话，
  把沉淀候选直接落成文件并开 PR 到 main；当日复盘写入
  .edges/dream/daily-conversation-deposit/<YYYY-MM-DDTHH-mm-ss+HH-mm>/。审阅在 PR 上，不自动合并。
---

# 每日 dream 复盘（日复盘）

本条是 dream 例程：name = `daily-conversation-deposit`，host = Grok Bot box，path = langfuse，每天 05:00（Asia/Shanghai）跑。流程调用随 `@viruspc/edges` 发布的 `edges-dream` skill；`edges-dream` 经 `edges-observe` 拉取运行痕迹。何时跑见同目录 [INDEX.md](INDEX.md)，本文件不写日程。

回顾 peng cheng 过去 24 小时（Asia/Shanghai）在各助手（Grok Bot、Cursor、Codex，以及窗口里实际出现的其它 turn）的对话与运行痕迹，按 VirusPC/edges-brain-viruspc 根 AGENTS.md 判断哪些该沉淀、落到哪里（笔记、任务、记忆、feedback，以及它定义的其它类型）。个人内容去 VirusPC/edges-brain-viruspc-private。

入口是 Compose 工作区根 `VirusPC/edges-workspace-viruspc`（`.edges/compose/` 下挂着公开脑和私密脑）：先读它的根 `AGENTS.md`，再按公开脑根 AGENTS.md 判断去向。候选和当日复盘的 PR 开在挂进来的子仓（公开脑或私密脑），不写进工作区根。（2026-10-21 用户确认，通用约定见公开脑 `.edges/memory/projects/project_workspace_is_deposit_entry/`。）

## 步骤

### 1. 调用 edges-dream 拉取痕迹

以三项输入调用 `edges-dream`：routine-name = `daily-conversation-deposit`，host = Grok Bot box，path = langfuse。`edges-dream` 经 `edges-observe` 的 Langfuse 后端按窗口拉取：窗口取「上次运行到本次运行」，首次取过去 24 小时（Asia/Shanghai）。原始痕迹落主机本地 `~/.local/share/edges/observe/langfuse/<拉取开始时刻>/`（含 `pull.json`），不进任何 git 仓库；不再写 `/workspace/daily-scan/`。同一窗口重复拉取产生新的拉取目录，不覆盖、不清理往期。

本例程在自建 Langfuse（events_only；2026-10-29 起 v4.71.0，原 v4.38.0）上已核对的拉取要点（通用契约以 `edges-observe` 的 pull-langfuse 参考为准）：

- 不要调用 `GET /api/public/traces`、`GET /api/public/observations/:id`、`GET /api/public/sessions`（该模式返回 404），只用 `GET /api/public/v2/observations`。
- 凭据与地址只读环境变量：`LANGFUSE_PUBLIC_KEY`、`LANGFUSE_SECRET_KEY`，以及 `LANGFUSE_BASE_URL`（未设则用 `LANGFUSE_HOST`）。HTTP Basic，用户名是公钥，密码是私钥。去掉 base URL 末尾斜杠再接路径。
- 字段组必须是 `fields=core,basic,io,metadata,trace_context`。I/O 组名是 `io`，不是 `input` 或 `output`。不带 `io` 时 input/output 不会出现。不要传 `parseIoAsJson=true`（会 400）；input/output 是原始字符串，分析时再解析。
- 要根 / turn 级行，不要子 span。先按 `isRootObservation=true` 把窗口拉完。已知 turn 名包括 `Grok Bot Turn`、`Cursor Turn`，以及窗口里实际出现的 Codex / 云端 turn 名（例如 `Codex Turn`）。`name` 是精确匹配、一次一个；某个 turn 名没有标成根时，再按该 `name` 补拉，同样带时间边界。同一 observation `id` 只留一行。列表接口不能按 tags 过滤，设备信息在拉回的 metadata / `trace_context` 里看。
- 公网入口在 Cloudflare 后面：请求要带明确的 `User-Agent`。2026-12-09 实测 Python `urllib` 默认 UA 被入口拦成 HTTP 403（同一 key 用 curl 返回 200），容易误判成鉴权失败；拿到 403 时先换 UA 重试一次，再按 `unauthorized` 记缺口。
- 分页：响应里的 `meta.cursor` 有值时，原样作为下一次请求的 `cursor`，直到没有下一页。可以用较大的 `limit`（上限 1000）。不要只留第一页。
- 落盘的 observations 按 `startTime` 升序。Cursor / Codex 云端有的行没有 I/O：这些行仍算窗口内覆盖，保留 metadata 与 sessionId 供「范围」写覆盖；没有足够可核对的正文（user/assistant 文本，或等价的已落内容）就不做沉淀候选，也不凭 metadata 编文件。

公钥、私钥有缺，或两个地址变量都没有：不要编 URL，也不要换别的读数路径。后端不可达、鉴权失败或窗口内 0 条：`pull.json` 记 `status=gap`，按 `edges-dream` 把缺口（缺的是哪一类配置，或失败现象；不写凭据、主机名、IP、原始 payload）写进当日运行目录 `INDEX.md` 的「范围」，然后继续复盘能拿到的输入，不把整次运行判为失败。缺口期间本机仍可读的对话记录（如搜索索引）只作补充输入，不当第二条路径，也不与 langfuse 路径跨源合并。

### 2. 离线分析并路径内去重

只基于落盘文件，按时间从前往后读，判断沉淀候选。共享记忆和 GitHub 合入记录只用来交叉核对、去重（已经合入或已经落过文件的跳过）。去重只在本路径内部做：对照 `.edges/dream/daily-conversation-deposit/` 历史运行里已落盘的候选，以及所属仓已开着（未合并）的 PR；同一改进已有未合并 PR 时不重复开，在当日清单里引用已有 PR。

每条候选在内部记下来源（哪份 Langfuse 落盘）、内容、依据根 AGENTS.md 的去向，以及准备写入的路径。能从落盘对话里有依据写成文件的，进入步骤 3 直接落盘。必填不足、写了就会编造的，不写文件，稍后在清单里写不做原因。这一步不在对话里提问，也不征求确认。没有新候选也继续步骤 3，日复盘仍要入库。

#### 任务判定

任务判定的核心标准：判断这件事是否重要，以及后续是否可能用到。不要用「用户没有明确说记 Task / 开张卡」作为不做理由。

要落卡（即使对话里没有「记个 Task」「开张卡」等明确指令）：

- 这件事重要，后续自己或助手还可能回来做、查阅或接着往下走；
- 并且背景和目标都能从对话里有依据地写出（动作、完成标准仍可省略）。

仍不落卡：

- 用户明确拒绝、搁置，或说不必做 / 算了；
- 助手提议但用户未采纳；
- 已经做完的一次性操作，后续用不到；
- 纯问答、没有可跟进的事项，或不重要、后续用不到；
- 背景或目标不足、写了就要编造；
- 已有同意图的开放任务或进行中的 PR（去重）。

在「建议补充内容清单」里：若因不重要或后续用不到而不做，必须写具体原因，禁止只用「用户未要求落卡」作为唯一不做理由。

### 3. 直接落文件并开 PR

分析出的候选直接写成文件，和当日复盘一起开到 main 的 PR。审阅放在 PR 上。保持 PR 开放，等人合并，不自动合并。对话里不先征求确认。

当日复盘写在例程所在仓库（公开脑）的 dream 运行目录：

`.edges/dream/daily-conversation-deposit/<YYYY-MM-DDTHH-mm-ss+HH-mm>/INDEX.md`

时间戳取本次运行开始时刻，用主机本地时区（Asia/Shanghai）并写出偏移，把 ISO 8601 的冒号改成连字符（例：`2026-12-02T05-00-00+08-00`）。不要只按日历日建目录，不要用六段连字符、下划线加四位偏移或 Unix 秒数。同一日历日补跑另开新的时间戳目录，不复用、不覆盖当天已有目录；已落过的候选不重复写，新的公开候选并进尚未合并的当日 PR，该 PR 已经合并则另开一个到 main 的 PR。edges-brain-viruspc-private 同样处理。

`INDEX.md` 的一级标题是 `# <YYYY-MM-DD> 日复盘`。必写二级标题「范围」和「建议补充内容清单」。其余四节可省略；若写，同样用二级标题，顺序跟 [周复盘 README](../../../retrospectives/weekly/README.md) 一致：本该怎样、实际怎样、为什么、下次做什么。扫描局限、observe 落盘目录、读到的助手和读不到的助手、Langfuse 是否拉到（失败则写缺口）写进「范围」。

「建议补充内容清单」列出本次 PR 里落了哪些候选。每条一句话，写上建议去处，以及本次 PR 中的写入路径。没有新候选就写明没有。没有落成文件的写不做原因（例如 `posts/` 由人维护，不自动写入；背景或目标在对话里不足，写了就会编造）。

去向以根 AGENTS.md 为准。落盘用仓库已有技能和 CLI，保证格式和索引登记正确：笔记用 `edges notes`，看板任务用 `edges tasks`，记忆和 feedback 用 `edges memory remember`。这些命令只改工作区文件。git 发生在 PR 分支上：提交、推送、开到 main 的 PR。看板任务也走这条 PR，任务文件和当日 `INDEX.md` 放在一起，不直接 push `main`。

按仓库归属分 PR：

- VirusPC/edges-brain-viruspc 的公开内容，与当日 `INDEX.md` 同一个 PR，开到 main。
- edges-brain-viruspc-private 的个人内容，在 edges-brain-viruspc-private 另开一个到 main 的 PR，不并进公开仓。公开仓的清单只写「有 N 条私人内容已在 edges-brain-viruspc-private 开 PR」，并附该 PR 链接，不写私人正文。拿不到 edges-brain-viruspc-private 时，公开清单写明未落成及原因，私人正文仍不写入公开仓。

开 PR：用 Cursor 云端 Agent 开到 main 的 PR。Commit 带一行 `Co-authored-by: 日复盘 <grok-bot@users.noreply.github.com>`。

公开仓按根 README 的「隐私与脱敏」再写：不写个人身份细节、未公开 IP、鉴权链接、凭据、私人生活细节。凭据、鉴权链接、未公开 IP 在 edges-brain-viruspc-private 同样不写。原始 transcript 与 Langfuse 原始 payload 不进任何仓库，只留在主机本地 observe 落盘目录。

### 4. 只回链接

对话里只告诉用户 PR 链接。公开仓一条；有 edges-brain-viruspc-private 的 PR 再加一条。不把候选清单贴出来征求确认。

## 成功标准

- 同一窗口的 Langfuse 根 / turn 级 observations 经 `edges-observe` 落成 `~/.local/share/edges/observe/langfuse/<拉取开始时刻>/`，含 `pull.json`。Langfuse 没配上或拉取失败时 `status=gap`，当日「范围」写了缺口，整次运行没有因此中止。往期拉取目录与往期运行目录都在，重跑没有覆盖已有文件。
- 候选来自本次已落盘的 Langfuse 离线文件（缺口时含本机补充输入），在同一语言路径内去重，同一轮只沉淀一次。共享记忆和已合入记录只用于核对和去重。没有足够正文的 Langfuse 行只用于覆盖说明。
- 能落盘的候选已按根 AGENTS.md 写成文件，并放进对应仓库开到 main 的 PR。看板任务在该 PR 里，没有直接 push `main`。对话里没有先征求确认。
- 任务候选按上述核心标准判断，不再以「用户未要求落卡」为唯一不做理由。
- 当日 `INDEX.md` 写在 `.edges/dream/daily-conversation-deposit/<YYYY-MM-DDTHH-mm-ss+HH-mm>/`，「建议补充内容清单」列出本次 PR 里落了哪些候选及其路径。没有就写明没有。私人内容在公开清单里只留条数和 edges-brain-viruspc-private 的 PR 链接。
- PR 开到 main，没有自动合并。commit 带 `Co-authored-by: 日复盘 <grok-bot@users.noreply.github.com>`。仓库里没有原始对话，也没有需要脱敏的内容。
- 给用户的回复只有 PR 链接。
