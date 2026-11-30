---
metadata:
  edges-type: task
  edges-updated-at: '2026-11-30T21:24:58.845Z'
  edges-title: 更新 edges-workspace-viruspc 子模块指针以跟上 0.7.0
  edges-tasks-status: backlog
  edges-task-priority: medium
name: 更新_edges_workspace_viruspc_子模块指针以跟上_070
description: 工作区 main 仍停在 2026-11-23 的 0.6.1 指针；用户已要求在大脑与版本号 PR 合入后单独更新 workspace 指针。
---
**背景：**
2026-11-30 用户在 @viruspc/edges 0.7.0 发版后明确说：两个大脑先跟上 0.7.0，完事了再单独更新 workspace 指针；workspace 不要和大脑适配放在同一件活里，须等相关 PR 合入后再做。当时约定要等的前置现已合入：

- 框架仓版本线与 Release：VirusPC/edges#143（以及 0.7.0 发版 #142）
- 公开脑随包 skill / 文档对齐：VirusPC/edges-brain-viruspc#642
- 私密脑对齐：VirusPC/edges-brain-viruspc-private#21

但截至 2026-12-01 05:00（Asia/Shanghai）日复盘扫描时，VirusPC/edges-workspace-viruspc 的 `main` 仍停在 2026-11-23 的 `477bd975`（提交说明是刷新到 @viruspc/edges 0.6.1），此后没有新的指针更新提交或开放 PR。这件后续工作还没做。

站立约定（2026-11-30 确认）：对该私有工作区仓可以直接推 `main`，不必先开 PR。这只是权限说明，不改变「先对到最新 tip 再更新三个子模块指针」的目标。

**目标：**
VirusPC/edges-workspace-viruspc 的三个内容子模块指针，分别对到框架仓、公开脑、私密脑当时 `main` 的最新 tip，使工作区跟已合入的 0.7.0 适配一致。提交说明保持中性，不要写出私密脑的主题、文件名或内容摘要。

**动作：**
- 核对三个子模块当前指针，以及 VirusPC/edges、VirusPC/edges-brain-viruspc、VirusPC/edges-brain-viruspc-private 的 `main` tip。
- 在独立 worktree / 分支上更新指针；按工作区仓惯例提交（若直接推 `main`，仍须先确认工作区干净且指针更新是唯一改动）。
- 不在本任务里改大脑正文或框架代码；不把这件活重新并进已经合入的 0.7.0 适配 PR。

**完成标准：**
- 工作区 `main`（或已合入 `main` 的 PR）里，三个子模块 SHA 分别等于三个远程仓当时的 `main` tip。
- 提交或 PR 说明不泄露私密脑内容。
