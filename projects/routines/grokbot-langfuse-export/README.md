# grokbot-langfuse-export

把全部 Grok Bot 助手的对话按真实时间（分钟精度）写进自建 Langfuse 项目 Edges，每轮一条 trace。写入复用官方 [langfuse/cursor-observability-plugin](https://github.com/langfuse/cursor-observability-plugin) 的 `emitTurn`，插件源码不改；本目录只补「读 Grok Bot 对话」和「把 Cursor 字样换成 Grok Bot」两件事。routine 流程见 [SKILL.md](SKILL.md)；运行频率见 [Routine INDEX.md](../../../.edges/routines/grokbot-langfuse-export/INDEX.md)。

## 文件

| 路径 | 作用 | 为什么需要 |
|---|---|---|
| `vendor/cursor-observability-plugin/` | 官方插件，git submodule，钉在 `a36d39a7` | 复用它的 `emitTurn`、确定性 id、密钥遮罩，不自己写 Langfuse 写入逻辑 |
| `adapter/stage-from-search-index.mjs` | 从 `search-index.db` 的 `messages` 导出全量对话到 staging `<botId>.jsonl`（Cursor 插件行形状；user 行带 `_ts`） | 默认增量源适配器；源能力对比与 staging 形状见 [SKILL.md](SKILL.md)；本环境取舍见笔记 |
| `adapter/read-grokbot-transcripts.mjs` | 读 staging / daily-scan JSONL，切成轮次：分钟时间戳、可见文本、tool 名、3 小时 session 规则、`dedupeTurns` 去重、`turnKey` 指纹、`turnPos` 编号 | 插件只懂 Cursor 的 hook 事件，不懂 Grok Bot 对话格式 |
| `adapter/to-plugin-turn.mjs` | 轮次转成插件自己的 `Turn` 和 `Config` | 通过插件已有字段设 traceId 种子、sessionId、tags、userId、`grokbot.*` metadata，避免改插件 |
| `adapter/rename-cursor-to-grokbot.mjs` | SpanProcessor 包装：`Cursor Turn` 改 `Grok Bot Turn`，去掉 `cursor` tag，`cursor.*` metadata 改 `grokbot.*` | 这三处在插件里写死，Config / Turn 改不了 |
| `adapter/instrumentation-with-rename.mjs` | 照抄插件 `setupInstrumentation`（约 30 行），在 Langfuse 处理器外套一层上面的改名处理器，`service.name=grok-bot`，dry-run 用内存 exporter；非 dry-run 先装 HTTP 捕获再建处理器 | 插件在函数内部 new 处理器和 exporter，没有挂钩，只能复制一份再插入改名 |
| `adapter/http-capture.mjs` | `installHttpCapture`：包装 `node:http` / `node:https` 的 `request` / `get` 及 OTLP `HttpExporterTransport._loadUtils`，旁路记录匹配路径响应的 status、全部 headers、body（前 4000 字）、`request_bytes`、`duration_ms`（环形缓冲，`mark` / `responsesSince`） | OTLP exporter 的 `OTLPExporterError` 丢弃响应头，无法区分 409 来自 Cloudflare、隧道还是 Langfuse |
| `adapter/failure-diagnostics.mjs` | `probeOnFailure`：失败时探测 `GET /api/public/health` 与带鉴权的空 `POST /api/public/otel/v1/traces`（`{"resourceSpans":[]}`，Langfuse 直接返回成功、不写入数据），body 截断 2000 字并脱敏密钥 | 写入失败时对比健康检查与空 OTLP 请求，定位故障层 |
| `adapter/export-lock.mjs` | `acquireLock`：用 `wx` 独占创建 `<cursorFile>.lock`（记录 pid、started_at、host），活锁未过期拒绝、死锁或超期接管，退出时仅释放自己的锁 | 防止并发运行重复写入同一 turn |
| `adapter/langfuse-existing.mjs` | `traceExists`：`GET /api/public/v2/observations?traceId=…&limit=1&fields=core` 查询 trace 是否已在 Langfuse | Langfuse v4 不去重同 id 写入，写前先查 |
| `adapter/export-cli.mjs` | 入口：读 cursor、时间线偏移校验、写前查已有 trace、首次只回填 24 小时、分批调 `emitTurn` 并 flush、失败批次不推进 cursor、结构化失败与 HTTP 诊断存入 `last_summary` 并追加 JSONL 失败日志、输出 JSON summary | 增量导出、去重与失败留痕 |
| `adapter/*.test.mjs` | `node:test` 测试：去重与 `turnKey`、导出锁、`traceExists`、HTTP 捕获、失败探测，以及 `simulate-failure.test.mjs`（本地 409 桩服务端到端验证） | `npm test` 本地校验 |
| `package.json` | `npm run stage` / `npm run export` / `npm test`；依赖版本按插件 `pnpm-lock.yaml` 精确钉住 | 用 `tsx` 直接 import 插件 TS 源 |
| `evaluations/` | 对照实验与重测记录（频率与用量等） | 用实测支撑日程取舍；方法与历次报告见 [evaluations/](evaluations/) |


## 评估

运行频率与用量等对照实验见 [evaluations/](evaluations/)。当前频率取舍结论见 [evaluations/frequency-usage/](evaluations/frequency-usage/)。

## 对话信息怎么读

通用流程与源能力对比见 [SKILL.md § 数据流](SKILL.md#数据流)。本环境（Grok Bot box）对 `search-index` / `agent-transcripts` 的取舍见笔记：[../../../notes/2026-10-24--grokbot-langfuse-export-transcript-sources-on-grok-bot-box/INDEX.md](../../../notes/2026-10-24--grokbot-langfuse-export-transcript-sources-on-grok-bot-box/INDEX.md)。


## 准备（新 checkout）

```bash
git submodule update --init projects/routines/grokbot-langfuse-export/vendor/cursor-observability-plugin
cd projects/routines/grokbot-langfuse-export && npm ci
```

## 运行

```bash
npm run -s stage                       # 写 /workspace/langfuse-export-staging/<botId>.jsonl
npm run -s export -- --source staging  # 需要 LANGFUSE_PUBLIC_KEY / LANGFUSE_SECRET_KEY
npm run -s export -- --source staging --dry-run --dump-spans   # 不写 Langfuse、不写 cursor
npm test                               # node --test adapter/*.test.mjs
```

`export` 参数：`--source staging|daily-scan`、`--staging-dir`、`--daily-scan`、`--agents-dir`、`--cursor-file`、`--failure-log <path>`（默认 `<cursorFile 目录>/grokbot-export-failures.jsonl`）、`--host`、`--backfill-hours 24`、`--batch-size 20`、`--max-turns N`、`--bot <id|名>`（可重复）、`--dry-run`、`--dump-spans`、`--force-reexport`、`--lock-stale-minutes 120`、`--skip-existing`（默认开）/ `--no-skip-existing`。

退出码：0 成功；1 有失败（`timeline_shift` / `precheck` / `export` / `shutdown`，结构化详情见 stdout `summary.failures`、cursor 的 `last_summary.failures`，以及非 dry-run 追加写入的 JSONL 失败日志）；2 参数或凭证缺失；3 已有未过期的活跃导出锁。规则详见 [SKILL.md § 去重与失败](SKILL.md#去重与失败)。

### 失败怎么读

`precheck` / `export` / `shutdown` 失败条目在原有字段（`kind`、`message`、`code`、`data` 截断 4000 字、批次位置、`at`）之外附带：

- `trace_ids`：该批次的 traceId 列表（`shutdown` 失败无此字段）。
- `http_responses`：本批次 `mark` 之后捕获到的 OTLP HTTP 响应，优先取 `status >= 400`（都没有则取全部），最多 10 条；每条含全部响应头 `headers`、`body`（前 4000 字）、`request_bytes`、`duration_ms`。
- `request_ids`：从上述响应头提取的 `cf-ray`、`x-request-id`、`x-amzn-requestid`、`x-langfuse-request-id`（有才写）。
- `diagnostics`：每个失败批次跑一次的 `probeOnFailure`：`health`（`GET /api/public/health`）与 `otel_empty_post`（空 `resourceSpans` 鉴权 POST，Langfuse 在处理前直接返回成功，不写数据），各含 `status`、全部 `headers`、`body`（≤2000 字）、`duration_ms` 或 `error`；绝不包含 `Authorization` 或密钥。

定位哪一层在应答：先看 `http_responses[].headers.server` 与 `cf-ray`——带 `cf-ray` 说明至少到了 Cloudflare 边缘节点，再对照 `diagnostics.health` 和 `otel_empty_post` 是否也异常。**Cloudflare 的 Error 1001（DNS resolution error）错误页本身返回 HTTP 409，body 含 `Error 1001`**：这是 Cloudflare 边缘 / DNS 层拦截，不是 Langfuse 业务冲突，请求根本没进 Langfuse。若 `health` 与空 `otel_empty_post` 都正常、只有真实 OTLP 写入失败，则拿 `trace_ids` 和 `cf-ray` 去查 Langfuse 应用或隧道日志。

Langfuse `environment`：读 `LANGFUSE_TRACING_ENVIRONMENT`，未设或空白时回退 `grok-bot`（避免 Langfuse 静默落成 environment=`default`）。stdout summary 含 `environment` 字段。设备筛选用 tag `device:grokbot`，不进 environment。本机各 Agent 用 `*-local`、云端用 `*-cloud`。这些 skill 现随 `@viruspc/edges` 从框架仓 `packages/skills/` 分发：主入口 [edges-observe](https://github.com/VirusPC/edges/blob/main/packages/skills/edges-observe/SKILL.md)，本机步骤在 [edges-observe 的 local-agent 参考](https://github.com/VirusPC/edges/blob/main/packages/skills/edges-observe/references/local-agent.md)。

Langfuse generation `model` / `providedModelName`：adapter（`to-plugin-turn.mjs`）在 turn 无真实模型名时写字面量 `default`，有则写真实名；勿留空（看板 n/a）。这与上面的 environment 回退无关。

## 更新钉住的插件版本

```bash
cd projects/routines/grokbot-langfuse-export/vendor/cursor-observability-plugin
git fetch origin && git checkout <新 commit>
cd ../..
# 对照插件新版 package.json / pnpm-lock.yaml 调整本目录 package.json 的钉版本
npm install && npm run -s export -- --source staging --dry-run --max-turns 3 --dump-spans
# 检查：根名为 Grok Bot Turn、无 cursor tag、tool 无 input/output。
# 插件若改了 emitTurn 签名、Turn 字段或写死的名字，改 to-plugin-turn.mjs 或 rename-cursor-to-grokbot.mjs；
# 若改了 setupInstrumentation，同步 instrumentation-with-rename.mjs。
git add vendor/cursor-observability-plugin package.json package-lock.json
git commit -m "chore: bump cursor-observability-plugin to <sha>"
```

并把上表里钉住的 commit 改成新值。
