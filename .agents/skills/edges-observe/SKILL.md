---
name: edges-observe
description: >-
  观察层：把 Agent 运行痕迹写进后端（连通），并按时间窗口把痕迹读出来（拉取）。
  当用户要接入或修复运行追踪，或要按时间窗口拉取一台主机的运行痕迹时加载本 skill。
  两个后端：Langfuse 与本地 session；一条 dream 例程显式二选一，不设默认，不允许 both。
  写入侧按表面打开 references：本机 Codex、Cursor、Claude Code、OpenCode、Pi，
  Codex Cloud、Cursor Cloud、Grok Bot 导出。拉取侧：Langfuse 用 references/pull-langfuse.md，
  本地 session 用 references/pull-session.md；原始痕迹只落主机本地
  ~/.local/share/edges/observe/，不进 git。复盘与改进候选走 edges-dream；
  创建 dream 例程用 edges-create-dream-routine。还没确定表面或后端时不要装插件、改配置或写密钥。
version: 0.1.0
---

# Edges Observe

观察层。两件事：连通（把运行痕迹写进后端）与拉取（按时间窗口读出来）。`edges-dream` 复盘时经本 skill 取痕迹，API 细节不写在 dream 里。

## 何时用

- 接入或修复运行追踪（连通）：把编码 Agent、云端任务或 Grok Bot 的会话接到 Langfuse。
- 按时间窗口拉取运行痕迹（拉取）：dream 例程或用户要读某台主机在一段时间内的运行痕迹。

还没确定表面或后端时，不要先装插件、改配置或写密钥。

## 两个后端

| 后端 | 连通（写入） | 拉取（读取） |
| --- | --- | --- |
| Langfuse | 按表面打开下方 references | [pull-langfuse.md](references/pull-langfuse.md) |
| 本地 session | 无需接入：会话记录本来就在本机 | [pull-session.md](references/pull-session.md) |

一条 dream 例程只选一个后端，由创建例程时显式指定（`edges-create-dream-routine`）；本 skill 不替例程选，也不在同一次拉取里合并两个后端。

## 连通：按表面选参考

| 表面 | 读 |
| --- | --- |
| 本机 Codex / Cursor / Claude Code / OpenCode / Pi | [local-agent.md](references/local-agent.md) |
| Codex Cloud（chatgpt.com/codex） | [codex-cloud.md](references/codex-cloud.md) |
| Cursor Cloud Agents | [cursor-cloud.md](references/cursor-cloud.md) |
| Grok Bot 助手会话导出 | [grokbot.md](references/grokbot.md) |

四个表面的步骤都在这些参考里。不要再找同名的独立 skill。

## 拉取：时间窗口与落盘

- 调用方给出窗口：`from` / `to` 两个带偏移的 ISO 8601 时刻，左闭右开 `[from, to)`。dream 例程通常取「上次运行到本次运行」，首次取过去 24 小时。
- 原始痕迹只写主机本地目录 `~/.local/share/edges/observe/<backend>/<拉取开始时刻>/`，时刻用文件名安全的 ISO 8601（`YYYY-MM-DDTHH-mm-ss+HH-mm`，主机本地时区带偏移，冒号改成连字符）。框架此前没有数据目录约定，这个目录就是约定；不要用 `/workspace/daily-scan/`。
- 每次拉取写一份 `pull.json`：backend、host、window.from、window.to、pulledAt、status（`ok` 或 `gap`）、条数。后端不可达或窗口内没有数据时 status 为 `gap` 并写明原因，不当作拉取失败反复重试；缺口由调用方（dream）记进当日「范围」。
- 原始痕迹不进 git，不复制进任何仓库目录。

## 不要用本 skill 的时候

- 复盘、出改进候选、写当日复盘正文：`edges-dream`
- 创建 dream 例程：`edges-create-dream-routine`
- 第一次接入 Edges：`edges-onboarding`
