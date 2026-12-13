# agent-workspace-cleanup

<!-- edges:start -->

<!-- edges-constraints:start -->
## 本层硬约束
<!-- edges-seed:preamble -->
材料放在本层 `.edges/` 下各类型的目录里，以 `.edges/README` 的登记为准，只认已经初始化的类型。读写都走 `edges` skill，按类型用 `edges <模块>`，不要手改受管理的目录和索引。提问或动手之前，按当前任务的相关性，从该类型的根目录到相关子目录逐层查；本轮已经查过、输入也没变，就不再重复查。沉淀遵守该类型既有的创建与审批规则；识别出候选不等于获准落盘。

- 本 skill 的 `scripts/residue-scan.py` 只读，任何改动都不能让它删除、移动或修改文件。
- 本 skill 正文与脚本不绑定具体宿主、具体仓库或具体 Agent 工具；宿主路径一律作为参数或 references 里的示例出现。
<!-- edges-constraints:end -->

<!-- edges-local:start -->
## 本层系统维护信息

下面这些是索引，不是正文。按条目说明挑要读的，再打开对应内容。

- [本层 harness 材料索引](.edges/README.md) — 本层 harness 材料的组织清单。各材料只在这里登记。
- [清理流程](SKILL.md) — 多 Agent 工作区清理的六步流程：分三类、扫描、worktree 安全门、独立克隆与一次性目录、例程用法、汇报格式。
- [工具与宿主约定](references/tool-and-host-conventions.md) — 各工具把 worktree 放在哪里、自带回收机制的差异，以及不同宿主上怎么调用只读扫描脚本。
<!-- edges-local:end -->

<!-- edges:end -->
