本文件是 `edges-observe` 的参考，不是独立 skill。

# 按时间窗口拉取 Langfuse 痕迹

Langfuse 后端的拉取侧。写入侧（各表面接入）见[主入口](../SKILL.md)的连通表。命令与参数格式以官方 API 文档为准（<https://langfuse.com/docs/api>），本参考只给流程和已核对的坑。

## 连接

- 与写入侧同组环境变量：`LANGFUSE_BASE_URL`（实例根地址，含协议，例：`https://langfuse.example.com`）、`LANGFUSE_PUBLIC_KEY`、`LANGFUSE_SECRET_KEY`。框架评测代码先读 `LANGFUSE_HOST`，再回退 `LANGFUSE_BASE_URL`。
- key 只从环境读，不写进仓库、聊天、日志。不要把真实实例域名写进仓库。
- 连通检查：先 `GET /api/public/v2/observations?limit=1`，确认实例可达、key 落在哪个项目。

## 时间窗口

- 入参 `from` / `to`：带偏移的 ISO 8601 时刻，左闭右开 `[from, to)`，按 observation 的开始时间过滤。
- v2 observations 用 `fromStartTime` / `toStartTime` 传窗口；参数名以官方文档为准。
- 自建 v4 events-only 实例上 `GET /api/public/traces` 返回 404，一律走 `GET /api/public/v2/observations`。
- 分页拉完窗口内全部页，不只取第一页。
- 这条路径由例程绑定的那台主机读整体 Langfuse，不按设备拆窗口；设备维度留在 tags 里，供复盘时参考。

## 落盘

- 目录：`~/.local/share/edges/observe/langfuse/<拉取开始时刻>/`，时刻格式见[主入口](../SKILL.md)。
- `observations.jsonl`：窗口内拉到的原始 observation，一行一条，不裁剪、不改写。
- `pull.json`：`backend=langfuse`、`host`、`window.from`、`window.to`、`pulledAt`、`status`、`count`。
- 后端不可达、鉴权失败或窗口内 0 条：`status=gap`，`reason` 写清（`unreachable` / `unauthorized` / `empty`），文件照常落盘，不算拉取失败。

## 幂等

同一窗口重复拉取产生新的拉取目录，不去重、不合并。路径内去重是 `edges-dream` 对照已落盘候选和未合并 PR 做的事，不在原始痕迹层做。
