---
metadata:
  edges-type: task
  edges-updated-at: '2026-12-26T16:29:52.897Z'
  edges-title: 汇总八个 Harness 的架构横向对比
  edges-tasks-status: backlog
  edges-task-priority: medium
name: 汇总八个_harness_的架构横向对比
description: 按统一拆解框架横向对比第一、第二梯队的八个 Harness，沉淀可借鉴的架构做法。
---

**背景：**
第一梯队的深入拆解和第二梯队的源码勘察完成后，需要把结果放到同一张表里比较，才能看出不同 Harness 在同一问题上的取舍。统一拆解框架已写在[总览笔记](<../../../notes/2026-12-27--harness-架构研究总览第一梯队-pi-codex-dsh-与第二梯队-opencode-kimi-code-zcode-minimax-code-step-code/INDEX.md>)。

**目标：**
写出一篇横向对比笔记，按统一维度比较八个 Harness，并总结对自研或改造 Harness 有借鉴意义的做法。

**动作：**
- 等 Pi、Codex、dsh 的拆解笔记和第二梯队勘察记录完成后再开始。
- 按统一拆解框架逐维度填对比表，每一格都链接到对应的拆解或勘察记录。
- 归纳几类典型做法：小内核加扩展、操作系统级沙箱加强协议、一切皆插件、客户端服务端分离、在 Pi 之上加产品层。
- 写出值得借鉴的做法和各自的代价。

**完成标准：**
- [ ] 本 Project 下有一篇横向对比笔记，八个 Harness 都出现在对比表中。
- [ ] 对比表每一格都有来源链接，没有凭印象填写的结论。
- [ ] 笔记总结了可借鉴的架构做法及代价。
