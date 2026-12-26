# correct 来源说明

本目录安装的是外部第三方 skill `correct`，由用户明确指定放在本仓 `skills/referenced/correct/`，不是本仓自研维护的 managed skill。`SKILL.md` 由本仓添加的 frontmatter 之后的中文「何时使用」与来源说明，加上逐字保留的上游原文组成；`SOURCE.md` 与 `LICENSE` 是本仓附加的来源与许可说明文件。

- 上游仓库：<https://github.com/cursor/plugins>
- 上游 skill 路径：`pstack/skills/correct/SKILL.md`（插件 `pstack`，作者 Lauren Tan）
- 上游文件：<https://github.com/cursor/plugins/blob/main/pstack/skills/correct/SKILL.md>
- 上游该文件最后一次变更：`e5136d82418d2db3165ea1050d17577cd618cc05`（2026-10-15，`pstack: restate four overspecified principles as reasoning, not rules (#633)`）；首次加入：`9511e60321f7e533a187d62854a3d53a53752874`（2026-10-03，`feat(pstack): add /correct skill (#494)`）
- 核对版本：上游 `main` 在 `37a77f767cd0a409a746e00bff005f6a9166d218`（2026-12-19 北京时间）时，`pstack/skills/correct/SKILL.md` 的 git blob 为 `c45e06f48a0982ae19f92c6e83a8cd05988097a3`，与 `e5136d82` 时一致；本目录 `SKILL.md` 中「# Correct」起的上游原文与该 blob 正文逐字一致。
- 原帖：Lauren Tan（@poteto）<https://x.com/poteto/status/2123208699309347294>（2026-11-19 08:16 北京时间），原话是 “there's also a /correct skill you can try that's a shortcut to make your agent reflect on its mistakes and then build the deterministic checks for you”，帖内链接指向上述上游文件。
- 许可证：MIT（上游 `pstack/LICENSE`，Copyright (c) 2026 Lauren Tan；`pstack/plugin.json` 与 `pstack/README.md` 的 license 一节同为 MIT）
- 入库记录：2026-12-15 经 PR #681 加入 `skills/managed/correct/`；2026-12-20 迁到 `skills/referenced/correct/`，并新增本文件与 `LICENSE`。

## 许可证

上游 `pstack/skills/correct/` 目录内没有 `LICENSE` 文件。本目录的 `LICENSE` 是把上游 `pstack/LICENSE`（MIT 许可原文）原样复制而来。

本目录 `SKILL.md` 的中文来源说明写有「上游未标明许可证」。这是入库时的记录；本次核对确认上游 `pstack/` 插件标明 MIT。`SKILL.md` 正文未随本次迁移改动。

## 同步上游

在本仓根目录、且已核验当前任务自己的 worktree 与分支后执行。`SKILL.md` 的结构是：上游 frontmatter、本仓添加的中文说明（「## 何时使用」到「以下为上游原文，逐字保留。」）、上游正文（「# Correct」起）。同步时保留中文说明，替换为新版上游 frontmatter 与正文：

```bash
UPSTREAM_DIR=/tmp/cursor-plugins-upstream
DEST=skills/referenced/correct

if [ -d "$UPSTREAM_DIR/.git" ]; then
  git -C "$UPSTREAM_DIR" fetch --depth 1 origin main
  git -C "$UPSTREAM_DIR" checkout -q FETCH_HEAD
else
  git clone --depth 1 https://github.com/cursor/plugins "$UPSTREAM_DIR"
fi

python3 - "$UPSTREAM_DIR/pstack/skills/correct/SKILL.md" "$DEST/SKILL.md" <<'PY'
import sys
up = open(sys.argv[1], encoding="utf-8").read()
local = open(sys.argv[2], encoding="utf-8").read()
# 本仓中文说明：本地文件中「## 何时使用」起到「# Correct」之前
note = local[local.index("## 何时使用"):local.index("\n# Correct\n") + 1]
# 上游正文：「# Correct」起到结尾
body = up[up.index("# Correct\n"):]
front = up[:up.index("\n---\n", 4) + len("\n---\n")]
open(sys.argv[2], "w", encoding="utf-8").write(front + "\n" + note + body)
PY

cp "$UPSTREAM_DIR/pstack/LICENSE" "$DEST/LICENSE"

git -C "$UPSTREAM_DIR" rev-parse HEAD
git -C "$UPSTREAM_DIR" rev-parse HEAD:pstack/skills/correct/SKILL.md
```

同步后：

1. 用上面输出的 commit 与 blob SHA 更新本文件的核对版本。
2. 用 `git diff` 检查 `SKILL.md` 中文说明是否完整、上游原文是否逐字一致，确认没有密钥混入。
