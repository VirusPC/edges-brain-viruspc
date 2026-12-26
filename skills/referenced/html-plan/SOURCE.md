# html-plan 来源说明

本目录安装的是外部第三方 skill `html-plan`，由用户明确指定放在本仓 `skills/referenced/html-plan/`，不是本仓自研维护的 managed skill。除本文件 `SOURCE.md` 和从上游仓库根目录复制的 `LICENSE` 外，本目录其余文件均为上游原样拷贝，未改动内容。

- 上游仓库：<https://github.com/anthropics/claude-plugins-community>（Anthropic 社区插件市场的只读镜像）
- 上游 skill 路径：`html-plan/skills/html-plan/`（插件 `html-plan`，作者 Thariq Shihipar）
- 拷贝时的上游 commit：`06ec7b6a0a82bdc4bec44bd82d4368c42f20d7c1`（该目录最后一次变更：`88003be1129c09381d27100b37a8fdc21b3214bf`）
- 许可证：Apache License 2.0（上游仓库根目录 `LICENSE`）。上游插件 `plugin.json` 另标 `"license": "MIT"`，但上游仓库没有 MIT 许可文本；按仓库根 `LICENSE` 保留。
- 原安装方式（Claude Code）：`claude plugin install html-plan@claude-community`
- 未拷贝：插件外壳 `html-plan/.claude-plugin/plugin.json` 与插件级 `html-plan/README.md`
- 迁移记录：2026-12-20 从 `skills/managed/html-plan/` 迁到 `skills/referenced/html-plan/`，原 `UPSTREAM.md` 改名为本文件 `SOURCE.md`，上游文件未改动。

## 使用注意

- `SKILL.md` 按 Claude Code 斜杠命令写：`/html-plan <要做的事>`，正文用 `$ARGUMENTS` 接参数。其他 Agent 没有这个替换时，把 `$ARGUMENTS` 理解为用户的需求描述。
- 打包需要 `node`：`node <skill 目录>/runtime/pack.mjs plan.html --root <repo>`，生成 `plan.packed.html`。
- `--artifact` 与「Artifact tool」只在有对应工具的客户端可用。

## 同步上游

在本仓根目录、且已核验当前任务自己的 worktree 与分支后执行：

```bash
git clone --depth 1 https://github.com/anthropics/claude-plugins-community /tmp/cpc
rsync -a --delete --exclude SOURCE.md --exclude LICENSE /tmp/cpc/html-plan/skills/html-plan/ skills/referenced/html-plan/
cp /tmp/cpc/LICENSE skills/referenced/html-plan/LICENSE
git -C /tmp/cpc rev-parse HEAD
```

同步后更新本文件的 commit。本 skill 在脑仓根 `skills/referenced/`，不单独发版，也不再打 `shared-extensions@*`。
