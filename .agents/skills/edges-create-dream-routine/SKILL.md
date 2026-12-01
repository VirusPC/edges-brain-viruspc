---
name: edges-create-dream-routine
description: >-
  只创建 dream 例程：在仓库里添加一条绑定一台主机、一个时刻、一条路径（session 或
  langfuse）的例程，到点调用 edges-dream 复盘。创建时必须显式给出 host、时间和路径；
  路径没有默认值，拒绝 both，需要两条路径就再创建另一条例程。不是通用 routine
  书写入口，其他例程走 edges 的 routines 模块。复盘本身用 edges-dream，拉取痕迹用
  edges-observe。
version: 0.1.0
---

# Edges Create Dream Routine

在仓库里创建一条 dream 例程。只创建 dream 例程，不是通用 routine 书写器；其他例程走 `edges` 的 routines 模块。

## 创建前必须收齐三项

缺任何一项就先问，不要替用户选：

1. **host**：这条例程负责哪台主机。一条 dream 例程只覆盖一台主机。Session 路径只读本机会话，不跨主机收集；其他主机的 session 由各自主机上的例程处理。Langfuse 路径由这台主机读整体 Langfuse。
2. **时间**：schedule 与 timezone。框架建议的默认是主机本地 04:00，但创建时仍须显式写出，不接受「到点再说」。
3. **路径**：session 或 langfuse，二选一。没有路径默认值，不预选。用户要 both 时拒绝：需要两条路径就再创建另一条例程，用不同的路径、主机或时刻组合，不在同一条例程上同时打开两条。

同一仓库可以有多条 dream 例程（不同 host、时间、路径）。name 用 routines 模块已有的 name：小写 kebab-case，1 至 64 个字符，创建后不可更改，不另加新的名称字段；复盘运行目录 `.edges/dream/<name>/` 的第一层就是它。

## 创建

用 routines 模块落盘（先 `edges routines --help` 核对旗标）：

```bash
edges --scope <目录> routines create <name> \
  --description "<一句话：哪台主机、什么时间、走哪条路径的 dream 复盘>" \
  --body '<按下面模板填>'
```

模板（`<>` 处按用户显式给出的值填，不留空、不写 both）：

```markdown
# <标题，如：每日 dream 复盘（<host> / <path>）>

- platform: <目标平台>
- host: <主机短名>
- schedule: 每天 <HH:MM>
- timezone: <IANA 时区，如 Asia/Shanghai>
- path: <session 或 langfuse>
- skill: edges-dream（随 @viruspc/edges 发布的公开 skill，痕迹拉取经 edges-observe）

## 读取约定

每次运行前读取来源仓库默认分支最新的本记录，加载已发布版本的 edges-dream 与 edges-observe。
读不到记录或 skill 时停止本次并报告，不沿用旧副本。运行正文写到
`.edges/dream/<name>/<YYYY-MM-DDTHH-mm-ss+HH-mm>/`（本次运行开始时刻，主机本地时区带偏移，
冒号改成连字符）。
```

创建后向用户报告 name、host、时间、路径，并说明：到点触发由平台负责，仓库记录只是接入依据；维护记录本身不授权配置平台。变更日程后另行更新平台触发器。

## 不要用本 skill 的时候

- 创建非 dream 例程、改日程、删除例程：`edges` 的 routines 模块
- 复盘本身：`edges-dream`；接入或拉取痕迹：`edges-observe`
