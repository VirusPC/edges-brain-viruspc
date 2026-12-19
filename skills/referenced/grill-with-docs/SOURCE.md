# grill-with-docs 来源说明

本目录安装的是外部第三方 skill `grill-with-docs`，按「把 managed skill 依赖的外部第三方 skill 收进 `skills/referenced/`」的要求放入本仓 `skills/referenced/grill-with-docs/`，不是本仓自研维护的 managed skill。除本文件 `SOURCE.md` 和从上游仓库根目录复制的 `LICENSE` 外，本目录其余文件均为上游原样文件（`SKILL.md`、`agents/openai.yaml`），未修改 `SKILL.md` 正文，也不包含 `.git`。

- 上游仓库：<https://github.com/mattpocock/skills>
- 上游 skill 路径：`skills/engineering/grill-with-docs/`
- 安装 commit：`6634aff3416b6cd9cc6ac825ab68349096ff35eb`（上游 `main`，2026-12-19 北京时间；安装时的最新发布 tag `v1.3.2` 指向 `d1478fcb140db0b93c0c8df17bcfd311844749d0`，该目录在 `v1.3.2` 与此 commit 之间没有变化）
- 该目录在安装 commit 上的最后一次变更：`447ca70872026d5b79d6073a546dac082117fed7`（2026-08-16 北京时间）
- 许可证：MIT（上游仓库根目录 `LICENSE`，Copyright (c) 2026 Matt Pocock；上游 `package.json` 同标 MIT）
- 安装日期：2026-12-20
- 引入原因：本仓 `skills/managed/grill-plan-and-publish/` 依赖它按轮 grill。

## 依赖

上游 `SKILL.md` 正文只有一句：分别调用 `grilling` 与 `domain-modeling` 两个 skill。这两个依赖同样收在本仓 `skills/referenced/grilling/` 与 `skills/referenced/domain-modeling/`。

## 许可证

上游 `skills/engineering/grill-with-docs/` 目录内没有 `LICENSE` 文件。本目录顶层的 `LICENSE` 是把上游仓库根目录 `LICENSE`（MIT 许可原文）原样复制而来。`SOURCE.md` 与 `LICENSE` 是本仓附加的来源与许可说明文件，不属于上游 `skills/engineering/grill-with-docs/` 内容。

## 安装方式

1. 克隆上游仓库并检出安装 commit `6634aff3416b6cd9cc6ac825ab68349096ff35eb`。
2. 执行 `git archive 6634aff3416b6cd9cc6ac825ab68349096ff35eb skills/engineering/grill-with-docs LICENSE` 导出 `skills/engineering/grill-with-docs/` 与根目录 `LICENSE`。
3. 把 `skills/engineering/grill-with-docs/` 的全部内容原样拷入 `skills/referenced/grill-with-docs/`，再把 `LICENSE` 复制到 `skills/referenced/grill-with-docs/LICENSE`。
4. 新增本文件 `SOURCE.md`；上游文件未作任何改动。已逐文件与该 commit 的 git tree 比对一致。

## 同步上游

在本仓根目录、且已核验当前任务自己的 worktree 与分支后执行（把 `REF` 改为目标 commit 或发布 tag）：

```bash
REF=6634aff3416b6cd9cc6ac825ab68349096ff35eb
UPSTREAM_DIR=/tmp/mattpocock-skills-upstream
SRC=skills/engineering/grill-with-docs
DEST=skills/referenced/grill-with-docs

if [ -d "$UPSTREAM_DIR/.git" ]; then
  git -C "$UPSTREAM_DIR" fetch --tags origin
else
  git clone https://github.com/mattpocock/skills "$UPSTREAM_DIR"
fi

TMP_DIR="$(mktemp -d)"
git -C "$UPSTREAM_DIR" archive "$REF" "$SRC" LICENSE | tar -x -C "$TMP_DIR"

# 清空旧的上游文件但保留本仓 SOURCE.md 与顶层 LICENSE，再原样拷入新版
find "$DEST" -mindepth 1 -maxdepth 1 ! -name SOURCE.md ! -name LICENSE -exec rm -rf {} +
cp -R "$TMP_DIR/$SRC/." "$DEST/"
cp "$TMP_DIR/LICENSE" "$DEST/LICENSE"
rm -rf "$TMP_DIR"

git -C "$UPSTREAM_DIR" rev-parse "$REF^{commit}"
```

同步后：

1. 用输出的新 SHA 更新本文件与 `skills/referenced/README.md` 手工登记小节中的 commit 和安装日期。七个来自同一上游的目录（`grill-with-docs`、`domain-modeling`、`research`、`grilling`、`prototype`、`handoff`、`loop-me`）一起同步到同一个 commit。
2. 若上游 `skills/engineering/grill-with-docs/` 以后自带了 `LICENSE`，先人工核对再调整保留清单。
3. 用 `git diff` 检查改动，确认没有 `.git` 或真实密钥混入。
