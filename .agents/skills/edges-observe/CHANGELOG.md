# Changelog

All notable changes to this skill will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.1.0] - 2026-12-01

### Added

- **观察层公开 skill。** 从 `edges-langfuse-agent-tracing` 扩成观察层：连通（把运行痕迹写进后端）与按时间窗口拉取。Langfuse 与本地 session 是两个后端，一条 dream 例程显式二选一，不设默认，不允许 both。
- **拉取契约。** `references/pull-langfuse.md` 与 `references/pull-session.md`：`from` / `to` 左闭右开窗口，原始痕迹落主机本地 `~/.local/share/edges/observe/<backend>/<拉取开始时刻>/`（文件名安全 ISO 8601），每次拉取写 `pull.json`，后端不可达或窗口内无数据记 `status: gap`，不算失败。原始痕迹不进 git。

### Changed

- **硬切断旧名。** 接替 `edges-langfuse-agent-tracing`，不留别名。四个表面（本机 Agent、Codex Cloud、Cursor Cloud、Grok Bot）的接入参考原样搬入 `references/`。见 ADR 0061。
