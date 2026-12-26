---
metadata:
  edges-type: task
  edges-updated-at: '2026-12-22T21:29:52.784Z'
  edges-title: 配置 ai-news-data 的 PAGES_DISPATCH_TOKEN 并合并 ai-news-data#37，让数据仓合并后自动重建站点
  edges-tasks-status: backlog
  edges-task-priority: medium
name: 配置_ai_news_data_的_pages_dispatch_token_并合并_ai_news_data37让数据仓合并后自动重建站点
description: >-
  2026-12-18 决定让 ai-news-data 合并后自动触发站点重建；ai-news-data#37 已开、CI 通过，但跨仓触发所需
  secret 尚未配置，PR 仍未合并。
---
**背景：**
2026-12-18 处理 AI 资讯周报自动上线时，发现 VirusPC/ai-news-data 合并进 main 后只跑数据校验，不会自动触发站点仓 VirusPC/edges-brain-viruspc 的 pages-site.yml 重新构建。用户当时决定安排「数据仓合并后自动触发站点重建」。随后开了 ai-news-data#37，在数据仓校验 workflow 里加了跨仓触发步骤（dispatch-pages），validate 已通过。跨仓触发不能用默认 GITHUB_TOKEN，需要在 ai-news-data 配置名为 PAGES_DISPATCH_TOKEN 的 Fine-grained PAT（只授权 VirusPC/edges-brain-viruspc 的 Actions: Read and write）。当天下午用户选定这个名字后，录入没有完成，secret 和 ai-news-data#37 一直停着。
2026-12-22 19:23（北京时间），用户在「Grok Bot」里问「背景是啥」，助手复述了上述经过，并说明如果方便配置可以再发起录入，或用户直接在 GitHub Secrets 里填好后说「合并」。截至 2026-12-23 本次复盘，ai-news-data#37 仍为 OPEN，窗口内没有后续进展记录。公开脑 main 与仍开放的日复盘 PR 中没有同一意图的任务卡。

**目标：**
ai-news-data 的 main 更新后能自动触发站点仓 pages-site.yml 重建，不再依赖例程或手动 dispatch。

**动作：**
- 在 VirusPC/ai-news-data 添加 secret PAGES_DISPATCH_TOKEN（Fine-grained PAT，最小权限）。
- 合并 ai-news-data#37。
- 在下一次数据仓 main 更新后，核对 dispatch-pages 成功，并在站点仓看到一次 workflow_dispatch 触发的 pages-site.yml。

**完成标准：**
- [ ] ai-news-data 已配置 PAGES_DISPATCH_TOKEN。
- [ ] ai-news-data#37 已合并。
- [ ] 数据仓 main 更新后，站点仓出现由 workflow_dispatch 触发的 pages-site.yml 构建。
