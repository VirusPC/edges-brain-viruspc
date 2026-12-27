# subagent-driven-development 来源说明

本目录安装的是外部第三方 skill `subagent-driven-development`，按用户要求收进本仓 `skills/referenced/subagent-driven-development/`，不是本仓自研维护的 managed skill。除本文件 `SOURCE.md` 和从上游仓库根目录复制的 `LICENSE` 外，本目录其余文件均为上游原样文件（`SKILL.md`、`implementer-prompt.md`、`re-review-prompt.md`、`task-reviewer-prompt.md`、`references/`、`scripts/`），未修改 `SKILL.md` 正文，也不包含 `.git`。

- 上游仓库：<https://github.com/obra/superpowers>
- 上游 skill 路径：`skills/subagent-driven-development/`
- 安装版本（tag）：`v7.1.0`
- 安装 commit：`522986dabe61efd8bee711a6ffe30df679cf6195`（`v7.1.0` 与上游默认分支同一提交，2026-12-12 北京时间；已用 `git rev-parse v7.1.0^{commit}` 核对一致）
- 该目录在安装 commit 上的最后一次变更：`522986dabe61efd8bee711a6ffe30df679cf6195`（2026-12-12 北京时间）
- 许可证：MIT（上游仓库根目录 `LICENSE`，Copyright (c) 2025 Jesse Vincent）
- 安装日期：2026-12-24
- 引入原因：按用户要求收进 `skills/referenced/`。

## 许可证

上游 `skills/subagent-driven-development/` 目录内没有 `LICENSE` 文件。本目录顶层的 `LICENSE` 是把上游仓库根目录 `LICENSE`（MIT 许可原文）原样复制而来。`SOURCE.md` 与 `LICENSE` 是本仓附加的来源与许可说明文件，不属于上游 `skills/subagent-driven-development/` 内容。

## 安装方式

1. 克隆上游仓库并确认 tag `v7.1.0` 指向上述 commit。
2. 执行 `git archive v7.1.0 skills/subagent-driven-development LICENSE` 导出 `skills/subagent-driven-development/` 与根目录 `LICENSE`。
3. 把 `skills/subagent-driven-development/` 的全部内容原样拷入 `skills/referenced/subagent-driven-development/`，再把 `LICENSE` 复制到 `skills/referenced/subagent-driven-development/LICENSE`。
4. 新增本文件 `SOURCE.md`；上游文件未作任何改动。已逐文件与该 tag 的 git tree 比对一致。

## 同步上游

在本仓根目录、且已核验当前任务自己的 worktree 与分支后执行（把 `TAG` 改为目标发布 tag）：

```bash
TAG=v7.1.0
UPSTREAM_DIR=/tmp/superpowers-upstream
SRC=skills/subagent-driven-development
DEST=skills/referenced/subagent-driven-development

if [ -d "$UPSTREAM_DIR/.git" ]; then
  git -C "$UPSTREAM_DIR" fetch --tags origin
else
  git clone https://github.com/obra/superpowers "$UPSTREAM_DIR"
fi

TMP_DIR="$(mktemp -d)"
git -C "$UPSTREAM_DIR" archive "$TAG" "$SRC" LICENSE | tar -x -C "$TMP_DIR"

# 清空旧的上游文件但保留本仓 SOURCE.md 与顶层 LICENSE，再原样拷入新版
find "$DEST" -mindepth 1 -maxdepth 1 ! -name SOURCE.md ! -name LICENSE -exec rm -rf {} +
cp -R "$TMP_DIR/$SRC/." "$DEST/"
cp "$TMP_DIR/LICENSE" "$DEST/LICENSE"
rm -rf "$TMP_DIR"

git -C "$UPSTREAM_DIR" rev-parse "$TAG^{commit}"
```

同步后：

1. 用输出的新 SHA 更新本文件与 `skills/referenced/README.md` 手工登记小节中的 tag、commit 和安装日期。六个来自同一上游的目录（`writing-plans`、`test-driven-development`、`subagent-driven-development`、`using-git-worktrees`、`finishing-a-development-branch`、`requesting-code-review`）一起同步到同一个 tag。
2. 若上游 `skills/subagent-driven-development/` 以后自带了 `LICENSE`，先人工核对再调整保留清单。
3. 用 `git diff` 检查改动，确认没有 `.git` 或真实密钥混入。
