# impeccable 来源说明

本目录安装的是外部第三方 skill `impeccable`，按用户要求收进本仓 `skills/referenced/impeccable/`，不是本仓自研维护的 managed skill。除本文件 `SOURCE.md` 和从上游仓库根目录复制的 `LICENSE`、`NOTICE.md` 外，本目录其余文件均为上游原样文件，未修改 `SKILL.md` 正文，也不包含 `.git`。

- 上游仓库：<https://github.com/pbakaus/impeccable>
- 上游 skill 路径：`.claude/skills/impeccable/`（上游按客户端分别生成 `.claude/`、`.cursor/`、`plugin/` 等目录下的 skill 副本；本机安装的是 Claude 版）
- 安装 commit：`0a4e72a254f3b175c95b36b82e5f2e60fa63f116`（2026-09-15 北京时间，`skill-v4.3.1` 之后的 `main` 提交，`git describe` 为 `skill-v4.3.1-48-g0a4e72a25`）
- skill 版本：`SKILL.md` frontmatter 标 `version: 4.3.1`；`scripts/VERSION` 为 `0.1.5`，是附带引擎程序的版本号，不是 skill 版本
- 核对：本目录 52 个上游文件与该 commit 的 `.claude/skills/impeccable/` 逐文件比对，内容与文件模式一致。发布 tag `skill-v4.3.1`（`cd12f866`）的同目录有 7 个文件与本机安装版本不同，且没有 `reference/generate.md`，因此按 `0a4e72a2` 收录。收录时上游最新 skill tag 为 `skill-v4.13.19`（`6df22262`）
- 许可证：Apache License 2.0（上游仓库根目录 `LICENSE`；`SKILL.md` frontmatter 标 `license: Apache 2.0`；上游 `package.json` 标 `Apache-2.0`）
- 安装日期：2026-12-20
- 引入原因：按用户要求收进 `skills/referenced/`；本仓 `skills/managed/0-to-1-rd-flow/` 在视觉交互设计与优化版本两步把它列为可选参考。

## 二进制文件

上游 `.claude/skills/impeccable/` 目录本身不含平台二进制。`scripts/impeccable` 是 POSIX shell 启动脚本，运行时才在本机查找或下载引擎二进制（缓存在用户目录，或放在 `scripts/bin/`），不随仓库分发。本目录只保留上游仓库里的脚本与文档，已确认没有二进制文件。

## 许可证

上游 `.claude/skills/impeccable/` 目录内没有 `LICENSE` 文件。本目录顶层的 `LICENSE` 是把上游仓库根目录 `LICENSE`（Apache License 2.0 原文）原样复制而来；`NOTICE.md` 是把上游仓库根目录 `NOTICE.md`（第三方声明，涉及 `reference/ios.md` 与 `reference/android.md`）原样复制而来。`SOURCE.md`、`LICENSE` 与 `NOTICE.md` 是本仓附加的来源与许可说明文件，不属于上游 `.claude/skills/impeccable/` 内容。

## 安装方式

1. 克隆上游仓库并检出安装 commit `0a4e72a254f3b175c95b36b82e5f2e60fa63f116`。
2. 执行 `git archive 0a4e72a254f3b175c95b36b82e5f2e60fa63f116 .claude/skills/impeccable LICENSE NOTICE.md` 导出。
3. 把 `.claude/skills/impeccable/` 的全部内容原样拷入 `skills/referenced/impeccable/`，再把 `LICENSE` 与 `NOTICE.md` 复制到 `skills/referenced/impeccable/`。
4. 新增本文件 `SOURCE.md`；上游文件未作任何改动。

## 同步上游

在本仓根目录、且已核验当前任务自己的 worktree 与分支后执行（把 `REF` 改为目标 commit 或 `skill-v*` 发布 tag）：

```bash
REF=0a4e72a254f3b175c95b36b82e5f2e60fa63f116
UPSTREAM_DIR=/tmp/impeccable-upstream
SRC=.claude/skills/impeccable
DEST=skills/referenced/impeccable

if [ -d "$UPSTREAM_DIR/.git" ]; then
  git -C "$UPSTREAM_DIR" fetch --tags origin
else
  git clone https://github.com/pbakaus/impeccable "$UPSTREAM_DIR"
fi

TMP_DIR="$(mktemp -d)"
git -C "$UPSTREAM_DIR" archive "$REF" "$SRC" LICENSE NOTICE.md | tar -x -C "$TMP_DIR"

# 清空旧的上游文件但保留本仓 SOURCE.md、顶层 LICENSE 与 NOTICE.md，再原样拷入新版
find "$DEST" -mindepth 1 -maxdepth 1 ! -name SOURCE.md ! -name LICENSE ! -name NOTICE.md -exec rm -rf {} +
cp -R "$TMP_DIR/$SRC/." "$DEST/"
cp "$TMP_DIR/LICENSE" "$DEST/LICENSE"
cp "$TMP_DIR/NOTICE.md" "$DEST/NOTICE.md"
rm -rf "$TMP_DIR"

git -C "$UPSTREAM_DIR" rev-parse "$REF^{commit}"
```

同步后：

1. 用输出的新 SHA 更新本文件与 `skills/referenced/README.md` 手工登记小节中的 commit、版本和安装日期。
2. 检查 `scripts/` 下没有下载来的引擎二进制（如 `scripts/bin/`），有就不提交。
3. 用 `git diff` 检查改动，确认没有 `.git` 或真实密钥混入。
