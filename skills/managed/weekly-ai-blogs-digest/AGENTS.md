# weekly-ai-blogs-digest

<!-- edges:start -->

<!-- edges-constraints:start -->
## 本层硬约束
<!-- edges-seed:preamble -->
材料放在本层 `.edges/` 下各类型的目录里，以 `.edges/README` 的登记为准，只认已经初始化的类型。读写都走 `edges` skill，按类型用 `edges <模块>`，不要手改受管理的目录和索引。提问或动手之前，按当前任务的相关性，从该类型的根目录到相关子目录逐层查；本轮已经查过、输入也没变，就不再重复查。沉淀遵守该类型既有的创建与审批规则；识别出候选不等于获准落盘。

- 修改本 skill 的流程、契约、数据产物或站点渲染前，必须先按本层项目记忆「每次修改本 skill 要考虑的点」逐项检查。
- 本技能的版本号永远只升 patch（+0.0.1），不得升高 minor 或 major。
<!-- edges-constraints:end -->

<!-- edges-local:start -->
## 本层系统维护信息

下面这些是索引，不是正文。按条目说明挑要读的，再打开对应内容。

- [本层 harness 材料索引](.edges/README.md) — 本层 harness 材料的组织清单。各材料只在这里登记。
- [每次修改本 skill 要考虑的点](.edges/memory/projects/project_when_changing_this_skill/INDEX.md) — 修改本 skill 的流程、契约、数据或站点时必读：以技能为主体、不做兼容层、契约先行、下游重算、新的智能体重跑、订阅以 OPML 为准、站点联动、严格按顺序、一路做到上线。
- [本周概览已在 0.0.8 落地](.edges/memory/projects/project_weekly_overview_wait_for_two_tracks/INDEX.md) — 本周概览已写成独立的 summary/overview.json。架构仍以 CONTEXT.md 和 docs/adr 为准，不要和编排重构或 GitHub Trending 改动混进同一个变更。
- [本技能只升 patch 版本](.edges/memory/projects/project_version_patch_only/INDEX.md) — 改本技能版本号时打开：永远只升 patch（+0.0.1），不得升高 minor 或 major；即使行为或契约变化，也不按通用约定去升 0.1.0 或 1.0.0。
- [术语表](CONTEXT.md) — 本周概览、本周总结、主线、词云、overview、引用、条目 ID、模型主线、latest.json、一键订阅、复制订阅提示词按钮、说明页、已上线期等用语。
- [架构决策](docs/adr/README.md) — 本周概览产物与接入、第一章先词云后总结并采用条目 ID 锚点、GitHub Trending 只采用每周总榜、先主线后关键词且每条主线一枚 tag、一键订阅只读已上线 latest.json 并推送本周概览正文、AI 资讯 routine 在 CI 绿后自动合并并要部署成功且线上 latest.json 指向新期才算结束、一键订阅用复制按钮且说明页在 /ai-news/subscribe/、Summary 卡片只存结构化字段且已发布各期用机械抽取迁移。
<!-- edges-local:end -->

<!-- edges:end -->
