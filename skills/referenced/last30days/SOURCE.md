# last30days 来源说明

本目录安装的是外部第三方 skill `last30days`，由用户明确指定放在本仓 `skills/referenced/last30days/`，不是本仓自研维护的 managed skill。除本文件 `SOURCE.md` 和从上游仓库根目录复制的 `LICENSE` 外，本目录其余文件均为上游原样文件（包括 `.skillignore` 与 `scripts/lib/vendor/`），未修改 `SKILL.md` 正文，也不包含 `.git`。

- 上游仓库：<https://github.com/mvanhorn/last30days-skill>
- 上游 skill 路径：`skills/last30days/`
- 安装版本（tag）：`v5.0.1`（`SKILL.md` frontmatter 版本同为 `5.0.1`）
- 安装 commit：`38a6cfb52081aa77c3bf9264cc254bc959d3903a`（已用 `git rev-parse v5.0.1^{commit}` 核对一致）
- 许可证：MIT（上游仓库根目录 `LICENSE`，Copyright (c) 2026 Matt Van Horn）
- 安装日期：2026-12-19

## 许可证

上游 `skills/last30days/` 目录内本身没有根级 `LICENSE` 文件（只有随依赖附带的 `scripts/lib/vendor/bird-search/LICENSE`，已作为上游原样文件保留）。本目录顶层的 `LICENSE` 是把上游仓库根目录 `LICENSE`（MIT 许可原文）原样复制而来。`SOURCE.md` 与 `LICENSE` 是本仓附加的来源与许可说明文件，不属于上游 `skills/last30days/` 内容。

## 安装方式

从上游 tag `v5.0.1` 用 `git archive` 导出后原样拷贝 `skills/last30days/`，并排除 `assets/`：

1. 在上游 clone（`/workspace/last30days-install/upstream`）确认 `v5.0.1` 指向上述 commit。
2. 执行 `git -C <上游仓库> archive v5.0.1 skills/last30days LICENSE | tar -x -C <临时目录>` 导出到临时目录（本次为 `/tmp/l30-v501`）。
3. 上游 `.gitattributes` 已将 `assets/` 标为 `export-ignore`，因此 `git archive` 结果中本就不含 `assets/`；已核对除 `assets/` 外，`skills/last30days/` 下其余文件与 tag 中的 git tree 完全一致，无符号链接。
4. 把临时目录中 `skills/last30days/` 的全部内容拷入 `skills/referenced/last30days/`，再把导出的上游根目录 `LICENSE` 复制到 `skills/referenced/last30days/LICENSE`。
5. 新增本文件 `SOURCE.md`；`SKILL.md` 及其他上游文件未作任何改动。

## 未拷贝的内容及原因

- `skills/last30days/assets/`：5 个演示媒体文件（4 张图片和 1 个 mp3，合计约 14 MB）。上游 `.gitattributes`（`export-ignore`）与 `.skillignore` 均排除 `assets/`，skill 运行时也不引用它（目录内仅 `.skillignore` 提到 `assets/`），故不拷入本仓以免无谓增大仓库体积。
- 上游仓库根目录及 `skills/last30days/` 以外的文件（如仓库级 `README.md`、文档、CI 配置、根级 `scripts/build_skill.py` 等）：不属于上游 skill 目录本身，未拷贝。注意 `skills/last30days/scripts/build-skill.sh` 作为上游原样文件保留了，但它调用的仓库根级 `scripts/build_skill.py` 未拷贝；该脚本仅用于上游源码树打包 `.skill` 文件，skill 运行不引用它。
- `.git/`：版本库元数据，不随 skill 拷贝。
- 上游 `.skillignore` 中列出的其他开发/评测辅助文件（如 `scripts/build-skill.sh`、`scripts/test_device_auth.py` 等）属于 git tree 的一部分，本次按「其余文件原样保留」要求保留在本目录中，仅 `.skillignore` 供 Hermes 等安装扫描器忽略它们。

## 运行前提

以本目录 `SKILL.md` 与 `references/runtime.md`、`references/setup-wizard.md` 为准，要点如下：

- **Python 3.12+（必需）**：运行任何引擎命令前须按 `references/runtime.md` 解析出 Python 3.12+ 解释器并保留 `LAST30DAYS_PYTHON=...`；不能用更低版本替代。若系统没有 3.12+ 但 PATH 上有 `uv`，上游 preflight 可自动安装托管的 CPython 3.12。
- **其他命令行工具**：`SKILL.md` 的 openclaw metadata `bins` 声明 `node` 与 `python3`（`node` 供 vendored X 客户端等使用）；部分数据源可选用 `yt-dlp` 等外部工具，详见 `SKILL.md` 与 setup 参考文档。
- **宿主工具**：`SKILL.md` 声明 `allowed-tools: Bash, Read, Write, AskUserQuestion, WebSearch`。宿主有 WebSearch 时会作为补充；无宿主 WebSearch 时本地引擎可按 `SKILL.md` 走 `--auto-resolve` 路线。
- **可选 API key / 凭据环境变量**：`SKILL.md` frontmatter 的 `requires.env` 为空，`optionalEnv` 全部是可选的，包括 `SCRAPECREATORS_API_KEY`（`primaryEnv`）、`OPENAI_API_KEY`、`XAI_API_KEY`、`X_BEARER_TOKEN`、`OPENROUTER_API_KEY`、`PERPLEXITY_API_KEY`、`PARALLEL_API_KEY`、`BRAVE_API_KEY`、`APIFY_API_TOKEN`、`AUTH_TOKEN`、`CT0`、`BSKY_HANDLE`、`BSKY_APP_PASSWORD`、`TRUTHSOCIAL_TOKEN`、`XIAOHONGSHU_API_BASE` 等；正文还提到 `DEEPLINE_API_KEY`、`TREG_API_KEY` 等按源启用的可选 key。缺少部分 key 时可使用免 key 来源或本地引擎底线，实际可用源以 `doctor --cached --json` / `--diagnose` 输出为准。
- **密钥安全**：不要把任何真实 API key、token 或 cookie 写入本目录或提交进本仓。运行期凭据由上游自己的配置机制管理（如环境变量或用户目录下的 `~/.config/last30days/.env`，见 `SKILL.md` 与 `references/runtime.md`）。

## 同步上游

在本仓根目录、且已核验当前任务自己的 worktree 与分支后执行（把 `TAG` 改为目标发布 tag；脚本不依赖 `rsync`）：

```bash
TAG=v5.0.1
UPSTREAM_DIR=/tmp/last30days-skill-upstream
DEST=skills/referenced/last30days

if [ -d "$UPSTREAM_DIR/.git" ]; then
  git -C "$UPSTREAM_DIR" fetch --tags https://github.com/mvanhorn/last30days-skill
else
  git clone https://github.com/mvanhorn/last30days-skill "$UPSTREAM_DIR"
fi

TMP_DIR="$(mktemp -d)"
git -C "$UPSTREAM_DIR" archive "$TAG" skills/last30days LICENSE | tar -x -C "$TMP_DIR"
# 兜底排除演示媒体目录（上游 .gitattributes 已将其 export-ignore）
rm -rf "${TMP_DIR:?}/skills/last30days/assets"

# 清空旧的上游文件但保留本仓 SOURCE.md 与顶层 LICENSE，再原样拷入新版
find "$DEST" -mindepth 1 -maxdepth 1 ! -name SOURCE.md ! -name LICENSE -exec rm -rf {} +
cp -R "$TMP_DIR/skills/last30days/." "$DEST/"
cp "$TMP_DIR/LICENSE" "$DEST/LICENSE"
rm -rf "$TMP_DIR"

git -C "$UPSTREAM_DIR" rev-parse "$TAG^{commit}"
```

同步后：

1. 用 `git -C "$UPSTREAM_DIR" rev-parse "$TAG^{commit}"` 输出的新 SHA 更新本文件与 `skills/referenced/README.md` 手工登记小节中的 tag、commit 和安装日期。
2. 若上游 `skills/last30days/` 以后自带了 `LICENSE` 或 `SOURCE.md`，或 `.gitattributes` 的 `export-ignore` 规则变化导致其他文件未导出，先人工核对再调整排除与保留清单。
3. 用 `git diff` 检查改动，确认没有 `.git`、`__pycache__`、`*.pyc`、`.env` 或真实密钥混入。
