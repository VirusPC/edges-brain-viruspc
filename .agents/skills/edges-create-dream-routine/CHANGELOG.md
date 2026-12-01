# Changelog

All notable changes to this skill will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.1.0] - 2026-12-01

### Added

- **只创建 dream 例程的公开 skill。** 创建时必须显式给出 host、时间（schedule 与 timezone）和路径（session 或 langfuse 二选一）；路径没有默认值、不预选，拒绝 both，需要两条路径时另创建一条例程。一条 dream 例程只覆盖一台主机；框架建议默认时刻为主机本地 04:00，创建时仍须显式写出。用 `edges routines create` 落盘，复用 routines 模块已有的 kebab-case name，不另加名称字段。见 ADR 0061。
