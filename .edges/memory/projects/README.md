<!-- edges-memory-type:start -->
name: project
module: memory
writable: true
gitignore: false
format: ordinary
<!-- edges-memory-type:end -->

# PROJECT — 项目上下文

> 记：进行中的工作、关键时间点，以及无法从代码或 git 历史推导出来的决策及其原因，还有项目内的规范。
> 不记：架构、目录结构、文件路径、调试过程——这些直接读代码更准。
> 怎么写：正文先一句结论，再跟 `**Why:**`（为什么，便于以后判断边界情况）和 `**How to apply:**`（具体怎么做）。相对日期换成绝对日期。
> 本文件只是索引，条目区块由脚本重算，正文写在 `projects/project_<slug>/index.md` 里。

<!-- edges-entries-local:start -->
## 本层内容

- [posts 对外展示，Astro 博客 + Actions CI](project_posts_public_astro_blog/INDEX.md) — posts 面向对外展示；后续以 posts 为数据用 Astro 搭博客，并用 GitHub Actions 在服务器做 CI
- [沉淀以工作区根为入口（顶层 git submodule）](<project_workspace_is_deposit_entry/INDEX.md>) — 助手要记下长期约定、偏好、事实，或沉淀笔记、任务、记忆、日复盘、周复盘前打开：正文写进公开脑或私密脑，助手自身记忆只作次要索引；入口仍是工作区根 AGENTS.md
- [在用户机器上操作 edges 前先对齐 npm 最新版](<project_use_latest_edges_cli_on_machines/INDEX.md>) — 在用户机器上 edges init、重装 skill 或其他 edges 操作前打开：先对比本机版本与 npm latest，落后先升级；main 未发版的改动先说明再让用户选
- [派云端 Agent 验证：验收写具体，不提示答案](<project_cloud_agent_blind_verification/INDEX.md>) — 派云端 Agent 验证约定或功能能否被自然用对时打开：写清产出、要点和交付形式，不提示期望落点或参数
- [个人仓是长期主干，系统往外拆](<project_personal_repo_is_trunk/INDEX.md>) — 本仓（原 VirusPC/edges）是个人主干，长期保留不归档；系统只往外拆成新仓，旧 PR 链接用新仓名引用
- [长期 AI 问题写成稳定定义，用定时追踪看解法演进](<project_enduring_ai_problems_timed_tracking/INDEX.md>) — 要把记忆管理、多 agent、评估等长期问题时打开：先写成稳定问题定义，再用 Routines 定时扫公开进展，对照本仓实践记差异
- [Langfuse 历史 trace 不可改 environment/model，脏数据保留](<project_langfuse_traces_immutable_keep_dirty/INDEX.md>) — 自建 Langfuse 上已写入的 environment 与 model 不可事后 PATCH；命名规范落地前的脏数据保留，不按同 id 重灌；同 id 重复写入不要按 id 删（会两份一起删），后台合并后再核对。
- [Langfuse 数据在 named volume，停机不丢；down \-v / 擦盘才会丢](<project_langfuse_data_named_volumes_survive_restart/INDEX.md>) — 自建 Langfuse 数据在宿主 Docker named volume；正常停容器或关机不丢；compose down \-v、删 volume 或擦系统盘会丢；查数优先走 Langfuse API 而非直连库。
- [Grok Bot box 上 Tailscale 重建后可能静默丢失，按台账重装](<project_grok_bot_box_tailscale_silent_loss/INDEX.md>) — Grok Bot 云电脑曾多次出现 Tailscale 装过又丢；再断时先对 IT 台账确认该装，再重装验收，hostname 用 grok\-bot。
- [Langfuse 标注字段优先级（专用 → metadata → tags → attributes）](<project_langfuse_annotation_fields_priority/INDEX.md>) — 给 Langfuse / OTEL 上报选标注字段时打开：先专用字段，再可过滤的 metadata，再枚举式 tags，其余才挂裸 attributes
- [Harness 记忆实验的频率与并行约定](<project_harness_memory_ablation_cadence/INDEX.md>) — 规划记忆消融跑批时打开：不必日更全量；真实 harness、题库先对齐；用户要求 trial 并行，资源预检后固定并发并披露时延条件
- [Pi 沙箱不等于文件系统隔离](<project_pi_sandbox_not_fs_isolation/INDEX.md>) — 在 Pi 或本机 Agent 上跑实验/消融前打开：Pi 自带沙箱主要是本地执行权限，文件系统未真正隔离；要 FS 隔离再套 Docker/干净 worktree 或自托管 E2B
- [minigtr 公网入口优先 Cloudflare Tunnel](<project_prefer_cloudflare_tunnel_over_nginx_minigtr/INDEX.md>) — 给 minigtr 上自托管 HTTP 服务做公网入口时打开：长期维护优先 Cloudflare Tunnel，不优先单独上 nginx 扛公网
- [随包 skill 默认一个 edges 总入口，特殊才拆](<project_edges_skill_default_one_entry/INDEX.md>) — 规划或新增 Edges 随包 skill 时打开：默认并进总入口 edges；只有必须单独加载的能力才拆独立 skill，不要按一模块一 skill 拆
- [合 PR 须经用户审，Agent 不自行 merge](<project_pr_merge_needs_user_review/INDEX.md>) — 准备合入任何 VirusPC PR 前打开：除非用户当轮明确点名要合并，否则只开 PR、保持打开，不要自行 gh pr merge
- [grill 前先 memory ask，动手前先 html\-plan](<project_grill_memory_ask_then_html_plan/INDEX.md>) — 细化 Edges/脑仓任务卡时打开：先 memory ask，再 grill，达成共识后出中文 html\-plan 并 publish，用户确认后再改代码
- [自建 Langfuse 已升到 v4.71.0；项目 open\-grokbot 仍在](<project_self_hosted_langfuse_at_v4_71/INDEX.md>) — 谈自建 Langfuse 版本或 open\-grokbot 可观测时打开：截至 2026\-10\-29 已是 v4.71.0（原 v4.38.0）；项目 open\-grokbot 仍在；升因 SDK 6 需 ≥4.59
- [AI 周报上脑仓 Astro 站，不进 VirusPC/blog](<project_ai_news_section_on_brain_site/INDEX.md>) — 把 AI 资讯周报做成可浏览页面时打开：做在脑仓 site/ 的 /ai\-news/，不要改 VirusPC/blog。
- [周报缺项写入 notes，Arena 用窗口结束日前最近榜](<project_ai_news_gap_notes_and_arena_window/INDEX.md>) — 写或回改 AI 资讯周报时打开：缺了的小节省略，原因进同名 .notes.md；Arena 用窗口结束日前最近一份榜。
- [站点页脚 GitHub 指向公开个人大脑仓](<project_site_footer_github_is_brain_repo/INDEX.md>) — 改站点页脚或「本站源码」链接时打开：GitHub 文字链指向 edges\-brain\-viruspc，不是用户主页。
- [栏目叫「AI 资讯」，稿件文件名用 ai\-news](<project_ai_news_column_name/INDEX.md>) — 写周报、改站点或任务卡时打开：栏目名是「AI 资讯」，稿件是 ai\-news/YYYY\-MM\-DD\-ai\-news.md；导航仍是 AI News，路径仍是 /ai\-news/。
- [Harbor 用同一批任务加多份 agent 配置切换组件](<project_harbor_agents_list_switches_components/INDEX.md>) — 在 Harbor 做记忆消融或组件开关时打开：同一批 tasks 配多个 agents 即可切换；记忆若在任务环境文件里则需任务变体。
- [合并日复盘 PR 用普通 merge commit，不要 squash](<project_daily_retro_pr_use_merge_commit/INDEX.md>) — 用户要求合并本仓日复盘 PR 时打开：使用普通 merge commit（merge\_method=merge），不要 squash。
- [派编码任务优先用 MiniMax Code（M4），其次 Kimi Code，然后 Codex](<project_dispatch_minimax_code_m4_first/INDEX.md>) — 给编码任务选执行方，或要核对 MiniMax Code 默认模型和优先级时打开：用户要求用 M4，并且优先级高于 Kimi Code 和 Codex；2026\-12\-04 已在用户 Mac 和 Grok Bot 电脑上切过。
- [Mac 上 dsh 命令行已装 dsh\-context，桌面应用要在应用内自装](<project_mac_dsh_context_plugin/INDEX.md>) — 在用户的 Mac 上用 dsh（DeepSeek Harness）看上下文构成、装或排查 dsh\-context 插件时打开：已装在命令行 web 配置里，桌面应用没装，只读展示不压缩。
- [Codex 子代理点对点通信靠 multi_agent_v2，默认关闭，消息进 mailbox](<project_codex_multi_agent_v2_mailbox/INDEX.md>) — 在 Codex 里要用子代理彼此通信或收发结果时打开：点对点通信在 multi_agent_v2，默认关闭； send_message 进对方 mailbox，不会立刻开新一轮。
- [Mac 上现行 Codex CLI 是 Homebrew 0.172.0](<project_mac_codex_cli_is_homebrew_01720/INDEX.md>) — 在用户的 Mac 上调用或排查 Codex CLI 时打开：现行可用的是 Homebrew 安装的 0.172.0；旧的独立安装和 npm 全局安装已删，避免抢 PATH。
- [仓库之外的 harness 目标用 \-\-scope @external\-target](<project_scope_external_target_replaces_super/INDEX.md>) — 调用 edges CLI 时打开：harness 目标在仓库之外，用保留值 \-\-scope @external\-target；不要再把 \-\-super 当主写法，它只是已废弃别名。
- [截至 2026\-12\-01，@viruspc/edges@0.9.0 的随包技能集合](<project_edges_090_bundled_skills/INDEX.md>) — 谈 2026\-12\-01 当天的随包技能或安装 0.9.0 时打开：公开技能是 edges 0.6.3、edges\-onboarding 0.7.6、edges\-observe、edges\-dream、edges\-create\-dream\-routine；edges\-langfuse\-agent\-tracing 已硬切。
- [手机续接 Codex 会话被电脑端写入锁挡住时要重启后台服务](<project_codex_phone_resume_blocked_by_desktop_writer/INDEX.md>) — 手机续接 Codex 会话提示 already has an active writer 时打开：电脑端 Codex 后台服务还握着写入锁，只退出终端会话不够，要重启后台服务。
- [ChatGPT / Codex 订阅已升级到 Pro 500](<project_chatgpt_codex_subscription_is_pro_500/INDEX.md>) — 判断 ChatGPT / Codex 的订阅档位、额度或 Fast / Ultrafast 可用范围时打开：截至 2026\-12\-30，用户已升级到 Pro 500。
<!-- edges-entries-local:end -->
