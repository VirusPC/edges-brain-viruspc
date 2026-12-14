---
description: 持续记录与追踪 Manus 日常使用中的产品体验问题、复现上下文与改进观察。
---
# Manus 产品体验问题

持续记录与追踪 Manus（含 Desktop、Web、Sandbox、Cloud Computer、Connectors 与 Cue 等）日常使用中的产品体验问题、复现上下文、影响与改进观察。2026-12-14 建立。

## 目的

将使用 Manus 过程中遇到的交互摩擦、功能缺陷、性能/稳定性问题与反直觉设计沉淀为结构化记录，便于后续复盘、对照其他 Agent 产品，以及追踪官方迭代是否修复。

## 记录范围

- **桌面端与本地工作模式（Work Locally）**：工作区绑定、文件预览/编辑、审批交互、权限提示、环境切换
- **Agent 执行与工具链**：长任务稳定性、上下文压缩/续接、工具调用体验、终端/浏览器/MCP 交互
- **产品形态与核心工作流**：多任务管理、Projects/Skills/Connectors、Sandbox 与本机协同、Cue 等
- **性能与可靠性**：启动与响应延迟、超时/中断恢复、额度消耗透明度

## 记录约定

- 每条体验问题单独记为一篇 Note（通过 `edges --scope <仓>/@external-target --project <本项目> notes create` 落盘），写清**场景/版本/端、现象与复现步骤、预期行为、实际影响**。
- 本仓公开（`VirusPC/edges-brain-viruspc`）：凭据、个人信息、敏感项目/文件内容、未脱敏截图与私有 ID 不入库。

<!-- edges-entries-local:start -->
## 本层内容

- [notes](<notes/README.md>) — 笔记内容叶子的组织清单。
<!-- edges-entries-local:end -->
