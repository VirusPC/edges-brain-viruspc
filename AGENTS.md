# Agent Developer Guide

你是维护 peng cheng 个人大脑仓 `VirusPC/edges-brain-viruspc` 的 AI 工程师。个人内容在这里长：笔记、教学、复盘、个人任务、个人项目、博客成稿。本仓也是 `edges-publish` 写入这些个人内容的目标。

**本仓是个人主干（2026-10-20 由原 `VirusPC/edges` 改名而来，长期保留，不归档）。** Edges 框架在 [`VirusPC/edges`](https://github.com/VirusPC/edges)：CLI `@viruspc/edges`、extensions、skills、ADR、任务看板站点构建、artifacts 预览服务，以及相关 workflow。改框架去那边开 PR。博客成稿 `posts/`、博客与站点内容的维护项目 `.edges/tasks/site-and-content/`，以及新服务器运维笔记（`new-server/`）与相关 notes 只在本仓，框架仓不再保留。不绑定 Edges 的通用 skill 在根 [`skills/managed/`](skills/managed/README.md)。`.edges/skills` 仍是本仓 materials，维护向 skill（如 `linux-nas-direct-link`）留在 [`.edges/skills/managed/`](.edges/skills/managed/README.md)。跨机靠 Compose 挂本脑仓即可用这些材料，不再做全局 `~/.agents` 安装，也不再打 `shared-extensions@*`。要用 CLI，执行 `npm install -g @viruspc/edges`，或在框架仓里开发。本仓不把框架仓登记进 Compose。公开仓库之间不互相挂载。Compose 挂载在私有工作空间根 `VirusPC/edges-workspace-viruspc`（`.edges/compose/` 下的 git submodule；日常命令是 `edges compose add`、`list`、`update`）。本仓不写这些登记。

ECS 上 `/teaching/` 由本仓部署，检出是 `/home/cheng-dev/projects/edges`。`/tasks/` 和 artifacts 预览由框架仓部署，检出是 `/home/cheng-dev/projects/edges-framework`。

内容标准看所属目录的 README（如 [edges/](edges/README.md)、[archive/](archive/README.md)）。术语与架构决策在框架仓 [`CONTEXT.md`](https://github.com/VirusPC/edges/blob/main/CONTEXT.md) 与 [`docs/adr/`](https://github.com/VirusPC/edges/tree/main/docs/adr)。AGENTS.md 组织入口发现，各规范正文按职责保持单一真源。

<!-- edges:start -->

<!-- edges-constraints:start -->
## 本层硬约束
<!-- edges-seed:preamble -->
材料放在本层 `.edges/` 下各类型的目录里，以 `.edges/README` 的登记为准，只认已经初始化的类型。读写都走 `edges` skill，按类型用 `edges <模块>`，不要手改受管理的目录和索引。提问或动手之前，按当前任务的相关性，从该类型的根目录到相关子目录逐层查；本轮已经查过、输入也没变，就不再重复查。沉淀遵守该类型既有的创建与审批规则；识别出候选不等于获准落盘。

- 助手和 bot 要记住的长期约定、偏好、事实，必须优先写进 Edges 仓库：可公开的写本仓（VirusPC/edges-brain-viruspc），私密内容只写 VirusPC/edges-brain-viruspc-private。助手自身记忆只作次要索引，不代替仓库正文。
- 重复批量操作先写可重复执行的脚本，再用脚本执行；迁移与批量修改须可预览、检查冲突并安全重复运行，不逐文件手工重复操作。
- 本仓公开（`github.com/VirusPC/edges-brain-viruspc`）。凭据、个人信息、未公开 IP、办公文档不入库；内部信息脱敏后再写；截图按「能不能上公开博客」判断。细则见 README 的「隐私与脱敏」。
- Git：`type: subject`；AI 参与加 `Co-authored-by`；不提交 `.obsidian/workspace.json`；`pull` / `rebase` 加 `--autostash`。
- 本机在已有 checkout 上改本仓 tracked 内容之前，先核验 git 顶层与当前路径、`git worktree list`、当前分支和 status 基线：必须是当前任务自己的 worktree 和独立分支；多个 Agent 不得共用同一工作树写入；同一分支不得挂两个 worktree。技能安装、生成索引，以及其他会改 tracked 文件的操作，同样先核验。不满足则停写，先隔离开再写。Cursor 云端 Agent 等已在独立 clone/环境中的任务视为已隔离，不要求再套本机 worktree；只读查询可不建 worktree。全局安装写明目标目录，并确认没有写入本仓 checkout；全局安装不更新仓内 tracked 副本，仓内副本要换版时另开 PR，不在现有目录上覆盖。已有改动保留，不对未知改动执行 clean、reset 或 stash。本仓内容变更走 PR。
- 这是独立 edges harness 仓库，调用 edges cli 时优先考虑加 --super 参数
- 用户明确指定步骤先后或阶段依赖时，按该顺序执行。前置阶段写明完成标准，有证据表明完成后再推进后续；做不到就报告缺口。已经存在的后续改动留在原处，前置完成前不继续推进；把后续做完，或不合并后续，都不算前置阶段完成。不得为效率、并行、先起草或尽快交付越过前置阶段。用户未指定顺序、且工作确实互相独立时，可以并行。上游或中间节点的输入或产物发生变化时，依赖它的下游结果全部失效，并按实际依赖顺序重新计算、生成和验证。只补局部、继续沿用依赖旧输入的下游产物或旧验收，不算完成。与此无关的独立分支不必重算，未变化的上游不必重新取得。
- `posts/` 存放对外博客（将公开发表的成稿），由人仔细维护。AI 不得自动创建、编辑、移动、删除、重构或重写该路径下的任何文件。
<!-- edges-seed:memory -->
只改文案时不查。用户要求记住、纠正你、给出约定，或结论已经验证时才沉淀。个人偏好和密钥只进 `user`；不检索就会做错事的规则，直接写进硬约束区块。
<!-- edges-seed:notes -->
话题可能已经有笔记时先查；同一主题的就更新原笔记，不新开。识别出候选可以提议一次，用户同意了才写。
<!-- edges-seed:skills -->
动手前先查本层的 managed 技能，有就照着做；`referenced` 只当索引，不改它的正文。同一串步骤做到第二遍时可以提议沉淀，用户同意了才写；沉淀的是流程，结论放进记忆。
- 偏个人 SOP、别人用着没啥意义的 skill，名字加 `viruspc-` 前缀；这类 skill 尽量简单，重点写目标而不是过程，不要过度约束。
<!-- edges-seed:tasks -->
提到待办、进度、下一步，或者要新开任务时先查；同一个意图已经有卡就沿用。可以写成文字提议开卡，背景和目标要有对话依据。
<!-- edges-seed:routines -->
提到定时、周期或例行工作，或者要新建、改动例程时先查；同一职责已经有了就更新。识别出候选可以提议一次，用户同意了才写。
<!-- edges-seed:projects -->
给任务、笔记选主题前先查；有合适的就归进去，没有就不硬归。识别出该新建或该调整归类的候选，可以提议一次，用户同意了才写。
<!-- edges-constraints:end -->

<!-- edges-local:start -->
## 本层系统维护信息
下面这些是索引，不是正文。按条目说明挑要读的，再打开对应内容。

- [本层 harness 材料索引](<.edges/README.md>) — 本层 harness 材料的组织清单。各材料只在这里登记。
- [框架仓术语](https://github.com/VirusPC/edges/blob/main/CONTEXT.md) — Edges 领域术语在框架仓。
- [框架仓架构决策](https://github.com/VirusPC/edges/tree/main/docs/adr) — ADR 在框架仓。
<!-- edges-local:end -->

<!-- edges-descendants:start -->
## 下层系统维护信息
- [teaching/AGENTS.md](teaching/AGENTS.md) — 教学与学习状态。
- [领域任务](<tasks/AGENTS.md>) — 领域任务入口。
- [笔记规范](<notes/AGENTS.md>) — 笔记规范入口。

- [skills/managed/weekly\-ai\-blogs\-digest/AGENTS.md](<skills/managed/weekly-ai-blogs-digest/AGENTS.md>) — weekly\-ai\-blogs\-digest 的改技能约定、精选规则与跑周报复盘
- [skills/managed/agent-workspace-cleanup/AGENTS.md](<skills/managed/agent-workspace-cleanup/AGENTS.md>) — agent\-workspace\-cleanup 的清理流程、工具与宿主约定，以及 Manus worktree management 对照笔记。
- [桌面 Agent 产品评测](<projects/2026-06-21--Agent产品评测/_eval_agent_desktop/AGENTS.md>) — 每个 eval 点单独一个 Markdown 文件。
- [routines/AGENTS.md](<routines/AGENTS.md>) — 例程子作用域入口。
- [site/AGENTS.md](<site/AGENTS.md>) — 站点层。改样式、组件、排版和交互时，同时看手机、电脑、浅色和暗色。
<!-- edges-descendants:end -->

<!-- edges:end -->
