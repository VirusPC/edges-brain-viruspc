---
name: grill-plan-and-publish
description: 当用户要先把一个方案或任务细化清楚再动手时使用，例如说「先 grill 一下」「出个方案」「细化这个任务」。按顺序做：先检索记忆，再按轮 grill，适时调研；每轮的问题和建议做成中文 html-plan 并发布链接；每轮的决定先写进 ADR 和术语表，再进入下一轮或开工。
---

# grill-plan-and-publish

本 skill 把「检索记忆 → 按轮 grill → 适时调研 → 中文 html-plan → 发布 → 落文档」的固定流程收成一个入口，按下面顺序执行。

## 依赖

开始前逐个检查下表，缺哪个就在线装哪个；装不上就停下，说明原因。

| 依赖 | 检查 | 在线安装 |
| --- | --- | --- |
| edges-memory-ask | 当前 Agent 能加载 edges-memory-ask skill，或能按工作范围的 AGENTS.md 索引检索记忆 | 随 edges 提供；缺 edges 命令时先装 edges CLI（见 edges-onboarding 行） |
| grill-with-docs | 当前 Agent 能加载 grill-with-docs skill，或本脑仓有 `skills/referenced/grill-with-docs/` | 用本脑仓 `skills/referenced/grill-with-docs/`；在线安装：`npx skills@1.7.2 add mattpocock/skills --skill grill-with-docs --skill domain-modeling --skill research --skill grilling -y` |
| domain-modeling | 当前 Agent 能加载 domain-modeling skill，或本脑仓有 `skills/referenced/domain-modeling/` | 用本脑仓 `skills/referenced/domain-modeling/`；在线安装同上一条命令 |
| research | 当前 Agent 能加载 research skill，或本脑仓有 `skills/referenced/research/` | 用本脑仓 `skills/referenced/research/`；在线安装同上一条命令 |
| html-plan | 当前 Agent 能加载 html-plan skill，且其目录下有 `runtime/pack.mjs`；或本脑仓有 `skills/referenced/html-plan/`（含 `runtime/pack.mjs` 与 `SOURCE.md`） | `npx skills@1.7.2 add https://github.com/anthropics/claude-plugins-community/tree/06ec7b6a0a82bdc4bec44bd82d4368c42f20d7c1/html-plan --skill html-plan -y` |
| grilling | 当前 Agent 能加载 grilling skill，或本脑仓有 `skills/referenced/grilling/`（grill-with-docs 会调用它） | 用本脑仓 `skills/referenced/grilling/`；在线安装同 grill-with-docs 一条命令 |
| node | `node -v` | 按运行环境安装 Node.js |
| edges CLI | `edges --version`；发布还要 `edges artifacts publish --help` | 读取 https://raw.githubusercontent.com/VirusPC/edges/main/packages/skills/edges-onboarding/SKILL.md （edges-onboarding），按其中的 CLI 安装步骤执行 |

- grill-with-docs、domain-modeling、research、grilling 来自同一仓库 mattpocock/skills，缺几个就用同一条命令一起装。grill-with-docs 会调用 grilling，所以上面的安装命令也带上 `--skill grilling`。本脑仓 `skills/referenced/` 下已收有这四个 skill 的上游原样副本，来源见各自的 `SOURCE.md`，可直接用。
- html-plan 用 Thariq 的版本，来源是 anthropics/claude-plugins-community。URL 固定到 commit `06ec7b6a0a82bdc4bec44bd82d4368c42f20d7c1`，与本脑仓 `skills/referenced/html-plan/SOURCE.md` 记录的拷贝 commit 一致。该上游仓库已标弃用。本脑仓 `skills/referenced/html-plan/` 是同一上游的原样副本，可直接用。skills.sh 上同名的 plannotator/effective-html 的 html-plan 是另一个 skill。
- 安装器统一用 `skills@1.7.2`。

## 流程

1. **检索记忆**：开始前按 edges-memory-ask 检索工作范围和主题 Project 的已有记忆，把命中的记忆带进 grill。
2. **按轮 grill**：用 grill-with-docs 按轮提问，每轮只问前置条件已定的问题，每题编号并给推荐答案；它会调用 domain-modeling 写 ADR 和术语表。
3. **调研**：在以下时机调用 research skill，调研结果作为依据：
   - grill 中某个问题要靠事实回答（现有方案怎么做、某个工具支不支持等），而记忆和仓库里查不到。去调研，不问用户。
   - 一轮 grill 结束、范围定下之后，出 html-plan 之前。任务流程是 grill → research → plan。
   - 用户明确要求调研时。

   只确认一个小事实时，直接查，不单独跑调研。
4. **中文 html-plan**：把每一轮的问题、选项和建议做成一页 html-plan，决策点放在它影响的那条论断上。页面正文用中文（html-plan 默认英文），代码、路径和标识符保持原样，页面写 `<html lang="zh-CN">`。用 html-plan 的 `runtime/pack.mjs` 打包：`node <html-plan 目录>/runtime/pack.mjs <plan>.html --root <仓库根>`，得到 `<plan>.packed.html`。
5. **发布**：用 `edges artifacts publish <plan>.packed.html` 发布，打开发布命令返回的链接，确认能打开；把链接和有效期交给用户，提醒用户点 Respond、Copy response，再把回答贴回对话。每轮都交付发布链接，聊天正文或本地 HTML 不算交付。
6. **落文档**：每轮决定定下后，先按 domain-modeling 把 ADR 和术语表写进仓库，叠在同一个分支和 PR 上，然后才进入下一轮或开工。多轮 grill 在整场结束后一起合并；合并等用户说「合并」。
