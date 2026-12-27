# tasks

跨 Agent 接力的工作项看板。

## 参考

设计参考 **[Multica](https://github.com/multica-ai/multica)** 的双层模型（Issue + Task/Run），再按本仓库场景裁剪：指派制、去掉多机 daemon 抢单调度态。细节依据见本仓 [`projects/task-board-lifecycle/Conclusion.md`](../../projects/task-board-lifecycle/Conclusion.md)，状态夹决策见框架仓 [ADR 0002](https://github.com/VirusPC/edges/blob/main/docs/adr/0002-knowledge-tasks-status-folders.md)。

## 两层对应（Multica → edges）

| Multica | 本仓库 | 落点 |
| --- | --- | --- |
| **Issue**（工作项本身，一个状态） | **Task 文件**（`*.md`） | `.edges/tasks/<project-slug>/<edges-tasks-status>/`（领域板在 `tasks/`） |
| Issue 状态 | `metadata.edges-tasks-status` | 与所在子目录名一致 |
| **Run / 执行任务**（一次执行尝试，可 1:N） | **Task Run Log** | 同目录 sidecar `.{stem}.log.md` |
| Run 状态 | log 表里的 `status` 列 | `pending` \| `running` \| `completed` \| `failed` \| `cancelled` |

要点：

- **Issue 层看「这件事处在哪一阶段」**；**Run 层看「某次执行试了几次、结果如何」**。Task 状态不由 Run 状态直接推导。
- 砍掉 Multica Run 侧的 `deferred` / `queued` / `dispatched` / `waiting_local_directory` 等调度态（本场景执行方是仓库内 agent 会话，不是常驻 daemon 抢单）。
- **指派制，不是抢单队列**：没有独立 Claimed；认领与开工合一为进入 `in_progress`。

## Issue 层状态夹

子目录名等于 `edges-tasks-status`：

`backlog` | `todo` | `in_progress` | `in_review` | `done` | `blocked` | `cancelled`

- 新人侧捕获默认落入 `backlog/`。
- **派发默认**：grill → research → plan → implement → validate → close。执行方先 grill（grill-with-docs：CONTEXT / ADR，定做什么/不做什么），过关后再 research（deep-research：竞品分析、开源项目调研、现成方案扫描），再 plan（writing-plans，用调研结果选路径），再 implement，再 validate（质量/设计/行为门禁；可派给非实现者；看板 `in_review` 大致对应），通过后再 close。research 不并进 grill 或 plan。未过 validate 不标 done。用户当次明确跳过除外。回环只按证伪退回，不随便跳阶段；全程可派 subagent 做浅调研，浅调研不占正式 research、不改看板。
- 改状态时：更新 frontmatter 的 `edges-tasks-status`，并把文件（及同 stem 的 `.*.log.md`）移到对应子目录。

## Issue 层 Task Project

看板分组单位是 Task Project：directory-first，路径 `<project-slug>/<edges-tasks-status>/`，并与 frontmatter `metadata.edges-task-project` 双写。未分组用保留目录 `_default`（字段为 `default` 或不写）。与 `edges-tasks-status`、`edges-task-priority` 正交。`status` 只在同一 project 内搬家；跨 project 用 `update --project`。详见框架仓 [ADR 0009](https://github.com/VirusPC/edges/blob/main/docs/adr/0009-edges-task-project-grouping.md)。

每个 Task Project（含 `_default`）有一份 `README.md` 组织清单（标题 + 描述，可选 Pointers，`edges-entries-local` 列出 Task），不是对该目录做完整 edges-memory-init。看板 `README.md` 的 `edges-entries-local` 是 CLI 维护的 Task Project 列表；看板 `AGENTS.md` 只登记系统维护材料与用户 init 过的 `<project>/AGENTS.md`。读写走 `edges tasks project list|get|create|update`。跨 project 搬家仍用 `update --project`，不得改 status 或 priority。能力面是 CLI + Skill + MCP。

## Issue 层优先级

需求先后用 frontmatter `metadata.edges-task-priority`：`urgent` | `high` | `medium` | `low` | `none`。与 `edges-tasks-status` 正交：改 priority 不搬状态夹，也不用文件夹或文件名编码优先级。缺省或旧文件无字段视为 `none`。CLI：`create` / `update --priority`，`list --priority`（可重复 OR）与 `list --sort priority`。详见框架仓 [ADR 0007](https://github.com/VirusPC/edges/blob/main/docs/adr/0007-edges-task-priority.md)。

## 文件约定

- Task 正文：
  - 开头结论 / `description` 须一句话讲清：解决什么问题 + 预期达成什么结果
  - 正文区分事实背景 vs idea（见框架仓 [project_task_separate_facts_from_idea](https://github.com/VirusPC/edges/blob/main/.edges/tasks/.edges/memory/projects/project_task_separate_facts_from_idea/INDEX.md)）
  - 结构：结论 → 事实背景 → Why → How；**不写**执行流水
- Run 只追加到 `.{stem}.log.md`（点文件 sidecar），不改历史行、不塞进 frontmatter。
- Task 记录员只追加 / 改状态时直接推 `main`，不提 PR。

<!-- edges-entries-local:start -->
## 本层内容

- [routines\_目录下增加\_project\_分组层](<backlog/2026-10-23--routines-%E7%9B%AE%E5%BD%95%E4%B8%8B%E5%A2%9E%E5%8A%A0-Project-%E5%88%86%E7%BB%84%E5%B1%82/INDEX.md>) — 给长期问题追踪等常驻流程加一层归属分组，避免 routines 扁平堆叠。
- [edges\_将\_dashboard\_定为通用系统输出](<backlog/2026-10-24--Edges-%E5%B0%86-dashboard-%E5%AE%9A%E4%B8%BA%E9%80%9A%E7%94%A8%E7%B3%BB%E7%BB%9F%E8%BE%93%E5%87%BA/INDEX.md>) — 把 dashboard 提升为与 notes、artifacts 同级的通用输出形态，问题追踪只是第一个消费者。
- [grok\_bot\_会话每小时写入\_langfuse](<backlog/2026-10-24--Grok-Bot-%E4%BC%9A%E8%AF%9D%E6%AF%8F%E5%B0%8F%E6%97%B6%E5%86%99%E5%85%A5-Langfuse/INDEX.md>) — 本地插件抓不到 Grok Bot；用定时任务按真实时间线把会话写进 Langfuse。
- [统一收集并统计所有\_agent\_的\_session](<backlog/2026-10-24--%E7%BB%9F%E4%B8%80%E6%94%B6%E9%9B%86%E5%B9%B6%E7%BB%9F%E8%AE%A1%E6%89%80%E6%9C%89-Agent-%E7%9A%84-Session/INDEX.md>) — 把各 Agent 客户端的会话收成可查询数据源，支撑沉淀、评测、成本和跨 Agent 接力。
- [日复盘旁路接入\_langfusecodexcursorgrok\_主源仍用\_readtranscript](<backlog/2026-10-25--%E6%97%A5%E5%A4%8D%E7%9B%98%E6%97%81%E8%B7%AF%E6%8E%A5%E5%85%A5-LangfuseCodexCursorGrok-%E4%B8%BB%E6%BA%90%E4%BB%8D%E7%94%A8-ReadTranscript/INDEX.md>) — 对照过自建 Langfuse 与现有日复盘落盘后，主路径不换；给 Skill 加一条旁路，只补扫 Codex/Cursor 里已有 I/O 的 turn。
- [补齐或标明\_opencodepi\_的\_langfuse\_设备维度tags缺口](<backlog/2026-10-25--%E8%A1%A5%E9%BD%90%E6%88%96%E6%A0%87%E6%98%8E-OpenCodePi-%E7%9A%84-Langfuse-%E8%AE%BE%E5%A4%87%E7%BB%B4%E5%BA%A6tags%E7%BC%BA%E5%8F%A3/INDEX.md>) — OpenCode/Pi 当前无 tags 写入口，设备维度缺失；调研可写路径或在文档标明限制。
- [验收并标\_doneevaluation\_迁移\_langfuse\_agent\_skills\_卡](<backlog/2026-10-26--%E9%AA%8C%E6%94%B6%E5%B9%B6%E6%A0%87-doneevaluation-%E8%BF%81%E7%A7%BB-Langfuse-Agent-skills-%E5%8D%A1/INDEX.md>) — edges\#45 / brain\#382 已落地，但 Skill 子卡仍 backlog；验收完成标准后标 done，并决定母卡状态。
- [harness\_memory\_ablation\_题库\_v1\_1与线上扩库流水线](<backlog/2026-10-27--harness-memory-ablation-%E9%A2%98%E5%BA%93-v1.1%E4%B8%8E%E7%BA%BF%E4%B8%8A%E6%89%A9%E5%BA%93%E6%B5%81%E6%B0%B4%E7%BA%BF/INDEX.md>) — 对齐 Compose→顶层 submodule 后的题库真源，补齐数据集说明，并落地「线上 trace→候选→人审→upsert」流水线，供后续正式消融使用。
- [edges\_官网知识问答\_rag\_服务edges\_rag](<backlog/2026-10-28--Edges-%E5%AE%98%E7%BD%91%E7%9F%A5%E8%AF%86%E9%97%AE%E7%AD%94-RAG-%E6%9C%8D%E5%8A%A1edges-rag/INDEX.md>) — 建 VirusPC/edges\-rag：用 LlamaIndex\+Chroma\+FastAPI 为官网知识问答 Agent 提供带引用的 Edges 框架问答服务，可在 minigtr 对接 compose edges 与 4070ts Ollama。
- [个人视频剪辑工作流马尔代夫成片](<backlog/2026-10-31--%E4%B8%AA%E4%BA%BA%E8%A7%86%E9%A2%91%E5%89%AA%E8%BE%91%E5%B7%A5%E4%BD%9C%E6%B5%81%E9%A9%AC%E5%B0%94%E4%BB%A3%E5%A4%AB%E6%88%90%E7%89%87/INDEX.md>) — 按个人视频剪辑工作流产出马尔代夫旅行成片。
- [已有资料沉淀进\_edges\_工作流](<backlog/2026-10-31--%E5%B7%B2%E6%9C%89%E8%B5%84%E6%96%99%E6%B2%89%E6%B7%80%E8%BF%9B-Edges-%E5%B7%A5%E4%BD%9C%E6%B5%81/INDEX.md>) — 把已有资料系统地沉淀进 Edges 的工作流。
- [收口周复盘\_pr\_370统一\_readmeskill\_文案后合入](<done/2026-10-25--%E6%94%B6%E5%8F%A3%E5%91%A8%E5%A4%8D%E7%9B%98-PR-370%E7%BB%9F%E4%B8%80-READMEskill-%E6%96%87%E6%A1%88%E5%90%8E%E5%90%88%E5%85%A5/INDEX.md>) — 消除「补记改 INDEX」与「正文写定后不改、评论记 COMMENTS.md」矛盾，再合 \#370。
- [ai资讯工作流改为\_rss\_并优化数据格式与\_token\_对比](<in_progress/2026-10-31--AI%E8%B5%84%E8%AE%AF%E5%B7%A5%E4%BD%9C%E6%B5%81%E6%94%B9%E4%B8%BA-RSS-%E5%B9%B6%E4%BC%98%E5%8C%96%E6%95%B0%E6%8D%AE%E6%A0%BC%E5%BC%8F%E4%B8%8E-token-%E5%AF%B9%E6%AF%94/INDEX.md>) — AI 资讯周报改为以自维护 OPML 的 RSS 为先，列表页只作退路，并留下 2026\-10\-30 窗口的覆盖与体积对比。
- [补充重要邮件提醒\_routine](<backlog/2026-11-03--%E8%A1%A5%E5%85%85%E9%87%8D%E8%A6%81%E9%82%AE%E4%BB%B6%E6%8F%90%E9%86%92-routine/INDEX.md>) — 在个人大脑补一条 important\-email\-reminder，定时扫重要邮件并提醒。
- [现场配置\_minigtr\_断电恢复后自动开机](<backlog/2026-11-08--%E7%8E%B0%E5%9C%BA%E9%85%8D%E7%BD%AE-minigtr-%E6%96%AD%E7%94%B5%E6%81%A2%E5%A4%8D%E5%90%8E%E8%87%AA%E5%8A%A8%E5%BC%80%E6%9C%BA/INDEX.md>) — 断电后来电仍停机会让 minigtr 远程不可用。在维护窗口把来电自动开机设好，并在安全窗口验证；未测则标明待验证。
- [把\_OpenAI\_Developer\_Blog\_补进\_weekly\_ai\_blogs\_digest](<backlog/2026-11-09--%E6%8A%8A-OpenAI-Developer-Blog-%E8%A1%A5%E8%BF%9B-weekly-ai-blogs-digest/INDEX.md>) — weekly\-ai\-blogs\-digest 已订 OpenAI News RSS，但未覆盖 Developer Blog。按对话核定的方式用列表页补上这一源，不把站点 rss.xml 当博客订阅，并保留原 News RSS。
- [把\_edges\_的\_super\_材料面识别收成一条简单原则并按它重构\_pr\_120\_涉及的\_skill](<backlog/2026-11-10--%E6%8A%8A-edges-%E7%9A%84-super-%E6%9D%90%E6%96%99%E9%9D%A2%E8%AF%86%E5%88%AB%E6%94%B6%E6%88%90%E4%B8%80%E6%9D%A1%E7%AE%80%E5%8D%95%E5%8E%9F%E5%88%99%E5%B9%B6%E6%8C%89%E5%AE%83%E9%87%8D%E6%9E%84-PR-120-%E6%B6%89%E5%8F%8A%E7%9A%84-skill/INDEX.md>) — edges \#120 的 skill 把 super 材料面识别写成了分散规则。定稿一条简单原则，并按它收口 CLI 与相关 skill。
- [给个人大脑单独的\_tasks\_看板页](<backlog/2026-11-15--%E7%BB%99%E4%B8%AA%E4%BA%BA%E5%A4%A7%E8%84%91%E5%8D%95%E7%8B%AC%E7%9A%84-tasks-%E7%9C%8B%E6%9D%BF%E9%A1%B5/INDEX.md>) — 现在的 /tasks/ 只展示框架仓库的任务。给个人大脑单独一页，展示大脑自己的任务（含 routines 等子 scope）。
- [整理\_notes\_根下不带日期前缀的语雀主题草稿](<backlog/2026-11-22--%E6%95%B4%E7%90%86-notes-%E6%A0%B9%E4%B8%8B%E4%B8%8D%E5%B8%A6%E6%97%A5%E6%9C%9F%E5%89%8D%E7%BC%80%E7%9A%84%E8%AF%AD%E9%9B%80%E4%B8%BB%E9%A2%98%E8%8D%89%E7%A8%BF/INDEX.md>) — notes/ 根下 22 个不带日期前缀的语雀式主题目录既不在笔记索引里，也不像项目。逐个定去向并完成迁移，索引登记齐全。
- [文章拉取在\_feed\_截断时启用退路](<backlog/2026-11-23--%E6%96%87%E7%AB%A0%E6%8B%89%E5%8F%96%E5%9C%A8-feed-%E6%88%AA%E6%96%AD%E6%97%B6%E5%90%AF%E7%94%A8%E9%80%80%E8%B7%AF/INDEX.md>) — 历史窗口里主源 feed 被截断时，才启用备源或列表退路，避免只留最近数十条的 feed 静默漏文。不重开 \#567。
- [正式重跑五期并补回被裁精选文章](<backlog/2026-11-23--%E6%AD%A3%E5%BC%8F%E9%87%8D%E8%B7%91%E4%BA%94%E6%9C%9F%E5%B9%B6%E8%A1%A5%E5%9B%9E%E8%A2%AB%E8%A3%81%E7%B2%BE%E9%80%89%E6%96%87%E7%AB%A0/INDEX.md>) — ai\-news\-data\#27 的 0.0.7 测试跑通过之后，再正式重跑五期，补回 10\-23「天猫数字员工」和 10\-30「Personal Agent」，并做站点核验。测试未通过前不替换线上数据。
- [ai\_资讯内嵌阅读容器与\_ai\_侧边栏](<backlog/2026-11-24--AI-%E8%B5%84%E8%AE%AF%E5%86%85%E5%B5%8C%E9%98%85%E8%AF%BB%E5%AE%B9%E5%99%A8%E4%B8%8E-AI-%E4%BE%A7%E8%BE%B9%E6%A0%8F/INDEX.md>) — 评估并确定 AI 资讯站点阅读原文的内嵌容器方案（含 iframe 之外与自研浏览器扩展），并与 AI 侧边栏、Langfuse 上传和笔记沉淀串起来。
- [ai\_资讯一键订阅能力](<backlog/2026-11-24--AI-%E8%B5%84%E8%AE%AF%E4%B8%80%E9%94%AE%E8%AE%A2%E9%98%85%E8%83%BD%E5%8A%9B/INDEX.md>) — 交付一句可复制提示词，让任意支持定时任务的 agent 订阅 AI 资讯周报，并返回文字总结和详情链接。
- [收敛\_edges\_skill\_入口并修订材料硬约束](<backlog/2026-11-26--%E6%94%B6%E6%95%9B-Edges-skill-%E5%85%A5%E5%8F%A3%E5%B9%B6%E4%BF%AE%E8%AE%A2%E6%9D%90%E6%96%99%E7%A1%AC%E7%BA%A6%E6%9D%9F/INDEX.md>) — 完成整体 grill 后，把对外 skill 入口收敛为 edges\-onboarding、edges\-langfuse\-agent\-tracing 和日常入口 edges，并把 AGENTS.md 硬约束改为覆盖全部已登记材料类型。
- [清理\_herdr\_会话失效分屏以消除耳机提示音](<backlog/2026-11-26--%E6%B8%85%E7%90%86-herdr-%E4%BC%9A%E8%AF%9D%E5%A4%B1%E6%95%88%E5%88%86%E5%B1%8F%E4%BB%A5%E6%B6%88%E9%99%A4%E8%80%B3%E6%9C%BA%E6%8F%90%E7%A4%BA%E9%9F%B3/INDEX.md>) — 在用户确认后清理 herdr 会话里指向已删除目录的分屏，结束卡住的 zsh，使耳机不再隔几秒响提示音，且恢复会话时不再拉起这些失效分屏。
- [把时序数据分析和实时阴影渲染笔记起草成\_post\_稿](<backlog/2026-11-27--%E6%8A%8A%E6%97%B6%E5%BA%8F%E6%95%B0%E6%8D%AE%E5%88%86%E6%9E%90%E5%92%8C%E5%AE%9E%E6%97%B6%E9%98%B4%E5%BD%B1%E6%B8%B2%E6%9F%93%E7%AC%94%E8%AE%B0%E8%B5%B7%E8%8D%89%E6%88%90-post-%E7%A8%BF/INDEX.md>) — 把「时序数据分析」和「实时阴影渲染」两篇已有笔记按 posts/ 格式起草成稿，放在 posts/ 之外，由本人审阅后自己贴入。
- [日复盘开出\_pr\_后紧跟一份\_review\_html\_审阅页](<backlog/2026-11-29--%E6%97%A5%E5%A4%8D%E7%9B%98%E5%BC%80%E5%87%BA-PR-%E5%90%8E%E7%B4%A7%E8%B7%9F%E4%B8%80%E4%BB%BD-review-HTML-%E5%AE%A1%E9%98%85%E9%A1%B5/INDEX.md>) — 每日对话沉淀开出日复盘 PR 后，应紧接着生成一份供人审阅的 review HTML 页面，方便直接看当日沉淀，而不是只拿到 PR 链接。
- [日复盘对话主源改为可用来源并处理搜索索引滞后](<backlog/2026-11-30--%E6%97%A5%E5%A4%8D%E7%9B%98%E5%AF%B9%E8%AF%9D%E4%B8%BB%E6%BA%90%E6%94%B9%E4%B8%BA%E5%8F%AF%E7%94%A8%E6%9D%A5%E6%BA%90%E5%B9%B6%E5%A4%84%E7%90%86%E6%90%9C%E7%B4%A2%E7%B4%A2%E5%BC%95%E6%BB%9E%E5%90%8E/INDEX.md>) — ReadTranscript 在例程里读不了其他助手，子运行曾因此卡死；搜索索引又滞后 10 小时以上。主源写法要和实际一致，并补上滞后空缺。
- [更新\_edges\_workspace\_viruspc\_子模块指针以跟上\_070](<backlog/2026-12-01--%E6%9B%B4%E6%96%B0-edges-workspace-viruspc-%E5%AD%90%E6%A8%A1%E5%9D%97%E6%8C%87%E9%92%88%E4%BB%A5%E8%B7%9F%E4%B8%8A-070/INDEX.md>) — 工作区 main 仍停在 2026\-11\-23 的 0.6.1 指针；用户已要求在大脑与版本号 PR 合入后单独更新 workspace 指针。
- [把剩余主机上的\_edges\_升到\_090](<backlog/2026-12-02--%E6%8A%8A%E5%89%A9%E4%BD%99%E4%B8%BB%E6%9C%BA%E4%B8%8A%E7%9A%84-edges-%E5%8D%87%E5%88%B0-090/INDEX.md>) — 用户要求各主机 edges 升到 0.9.0；Grok Bot box 与 H52 已完成，Mac mini、minigtr、4070ts 在对话里没有完成回报。
- [所有类型文件补充可选溯源字段langfuse\_来源主机\_idsessionid\_等](<backlog/2026-12-08--%E6%89%80%E6%9C%89%E7%B1%BB%E5%9E%8B%E6%96%87%E4%BB%B6%E8%A1%A5%E5%85%85%E5%8F%AF%E9%80%89%E6%BA%AF%E6%BA%90%E5%AD%97%E6%AE%B5Langfuse-%E6%9D%A5%E6%BA%90%E4%B8%BB%E6%9C%BA-idsessionId-%E7%AD%89/INDEX.md>) — 给笔记、记忆、任务卡、dream 复盘、例程产物等各类 edges 文件补一组可选溯源字段，让每个文件都能追溯到原始会话和 Langfuse 来源。
- [放开\_edges\_dream\_对\_edges\_目录的限制让整个\_edges\_目录可自进化增改删](<backlog/2026-12-13--%E6%94%BE%E5%BC%80-edges-dream-%E5%AF%B9-edges-%E7%9B%AE%E5%BD%95%E7%9A%84%E9%99%90%E5%88%B6%E8%AE%A9%E6%95%B4%E4%B8%AA-edges-%E7%9B%AE%E5%BD%95%E5%8F%AF%E8%87%AA%E8%BF%9B%E5%8C%96%E5%A2%9E%E6%94%B9%E5%88%A0/INDEX.md>) — edges\-dream 目前的改进候选限制偏死，新建和删除都没有约定。放开整个 .edges/ 目录，允许增、改、删三类候选，统一走 PR 由人合并生效，只保留极简底线。
- [复盘产物拆成模板化数据\_html\_展示降低\_review\_成本](<backlog/2026-12-13--%E5%A4%8D%E7%9B%98%E4%BA%A7%E7%89%A9%E6%8B%86%E6%88%90%E6%A8%A1%E6%9D%BF%E5%8C%96%E6%95%B0%E6%8D%AE-HTML-%E5%B1%95%E7%A4%BA%E9%99%8D%E4%BD%8E-review-%E6%88%90%E6%9C%AC/INDEX.md>) — 日复盘前期用纯 Markdown 快速跑通且好用，现在该打磨：后续把复盘产物拆成模板化结构数据加 HTML 展示，降低人工 review 成本、节省注意力。
- [按常用\_skill\_盘点把选定的\_skill\_装进中央\_skill\_仓](<backlog/2026-12-17--%E6%8C%89%E5%B8%B8%E7%94%A8-skill-%E7%9B%98%E7%82%B9%E6%8A%8A%E9%80%89%E5%AE%9A%E7%9A%84-skill-%E8%A3%85%E8%BF%9B%E4%B8%AD%E5%A4%AE-skill-%E4%BB%93/INDEX.md>) — 用户定下公开脑 skills/managed/ 以后作为中央 skill 仓，并要求多装常用 skill；盘点报告已由 \#683 合入，待用户选定清单后再装。
- [梳理\_edges\_主动和自动触发时机在\_skill\_description\_和\_agentsmd\_里写清](<backlog/2026-12-15--%E6%A2%B3%E7%90%86-Edges-%E4%B8%BB%E5%8A%A8%E5%92%8C%E8%87%AA%E5%8A%A8%E8%A7%A6%E5%8F%91%E6%97%B6%E6%9C%BA%E5%9C%A8-skill-description-%E5%92%8C-AGENTSmd-%E9%87%8C%E5%86%99%E6%B8%85/INDEX.md>) — edges 没有梳理好主动和自动触发时机，skill description 与各仓 AGENTS.md 写法不一致；方案页已发布，待用户定稿。
- [把\_agent\_会话导出\_langfuse\_的读写实现收进框架\_edges\_observe](<backlog/2026-12-15--%E6%8A%8A-Agent-%E4%BC%9A%E8%AF%9D%E5%AF%BC%E5%87%BA-Langfuse-%E7%9A%84%E8%AF%BB%E5%86%99%E5%AE%9E%E7%8E%B0%E6%94%B6%E8%BF%9B%E6%A1%86%E6%9E%B6-edges-observe/INDEX.md>) — 把各客户端会话导出到 Langfuse 的读写实现收进框架包，挂在 edges\-observe 下，并按客户端列出读取兼容方式；方案页已发布，待用户拍板。
- [dream\_以节省人的注意力为目标减少长任务中的打断](<backlog/2026-12-17--dream-%E4%BB%A5%E8%8A%82%E7%9C%81%E4%BA%BA%E7%9A%84%E6%B3%A8%E6%84%8F%E5%8A%9B%E4%B8%BA%E7%9B%AE%E6%A0%87%E5%87%8F%E5%B0%91%E9%95%BF%E4%BB%BB%E5%8A%A1%E4%B8%AD%E7%9A%84%E6%89%93%E6%96%AD/INDEX.md>) — dream 可能还要以节省人的注意力为目标：以长任务为例，找出用户通常因为什么事情被打断，让未来这类打断尽可能减少。
- [配置\_ai\_news\_data\_的\_pages\_dispatch\_token\_并合并\_ai\_news\_data37让数据仓合并后自动重建站点](<backlog/2026-12-22--%E9%85%8D%E7%BD%AE-ai-news-data-%E7%9A%84-PAGESDISPATCHTOKEN-%E5%B9%B6%E5%90%88%E5%B9%B6-ai-news-data37%E8%AE%A9%E6%95%B0%E6%8D%AE%E4%BB%93%E5%90%88%E5%B9%B6%E5%90%8E%E8%87%AA%E5%8A%A8%E9%87%8D%E5%BB%BA%E7%AB%99%E7%82%B9/INDEX.md>) — 2026\-12\-18 决定让 ai\-news\-data 合并后自动触发站点重建；ai\-news\-data\#37 已开、CI 通过，但跨仓触发所需 secret 尚未配置，PR 仍未合并。
- [在\_minigtr\_和\_4070ts\_win11\_上补装\_orca](<backlog/2026-12-22--%E5%9C%A8-minigtr-%E5%92%8C-4070ts-win11-%E4%B8%8A%E8%A1%A5%E8%A3%85-Orca/INDEX.md>) — 2026\-12\-21 要求三台机器安装 Orca，Mac mini 已装好，minigtr 与 4070ts\-win11 因连接或离线未装上。
- [在公开大脑创建\_bots\_文件夹存放各种\_bot\_的定义文件](<backlog/2026-12-20--%E5%9C%A8%E5%85%AC%E5%BC%80%E5%A4%A7%E8%84%91%E5%88%9B%E5%BB%BA-bots-%E6%96%87%E4%BB%B6%E5%A4%B9%E5%AD%98%E6%94%BE%E5%90%84%E7%A7%8D-bot-%E7%9A%84%E5%AE%9A%E4%B9%89%E6%96%87%E4%BB%B6/INDEX.md>) — 在 VirusPC/edges\-brain\-viruspc 新建 bots/ 文件夹，集中存放各种 bot 的定义文件；位置与定义文件格式待与用户确认。
- [参考个人\_sop\_skill\_约定整体约束受控\_skill\_的复杂度](<backlog/2026-12-27--%E5%8F%82%E8%80%83%E4%B8%AA%E4%BA%BA-SOP-skill-%E7%BA%A6%E5%AE%9A%E6%95%B4%E4%BD%93%E7%BA%A6%E6%9D%9F%E5%8F%97%E6%8E%A7-skill-%E7%9A%84%E5%A4%8D%E6%9D%82%E5%BA%A6/INDEX.md>) — 以个人 SOP skill 的约定（加 viruspc\- 前缀、尽量简单、重点是目标而非过程、不要过度约束）为参照，整体约束受控 skill 的复杂度。
<!-- edges-entries-local:end -->

<!-- edges-migrated-task-default:start -->
## 原未分组任务说明

# Default

Ungrouped tasks that have not been assigned a named Task Project.

## 本层内容
<!-- edges-migrated-task-default:end -->
