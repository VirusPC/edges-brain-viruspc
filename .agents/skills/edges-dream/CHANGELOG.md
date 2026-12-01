# Changelog

All notable changes to this skill will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.1.0] - 2026-12-01

### Added

- **复盘公开 skill（dream）。** 调用 `edges-observe` 按时间窗口取选定后端的痕迹；选定路径缺失、后端不可达或窗口内无痕迹时在当日「范围」记缺口，不判失败；只在同一条路径内对照磁盘已落盘候选与未合并 PR 去重，不跨源合并；改进候选写被改对象所属仓原路径、开该仓 `main` 的 PR，不自动合并；笔记和任务走既有出口。当日正文与清单写 `.edges/dream/<routine-name>/<YYYY-MM-DDTHH-mm-ss+HH-mm>/`。可单独加载跑一次，也可由 dream 例程按时刻调用。见 ADR 0061。
