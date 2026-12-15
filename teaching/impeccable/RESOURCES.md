# Impeccable Resources

## Knowledge

### 主来源：本机已安装的 Impeccable 4.3.1
- 本机安装的 Impeccable 4.3.1，对应上游 [SKILL.md（skill-v4.3.1）](https://github.com/pbakaus/impeccable/blob/skill-v4.3.1/.claude/skills/impeccable/SKILL.md)
  命令总表和路由规则。写明 `init` 是「Capture durable product context in PRODUCT.md」，`document` 是「Generate DESIGN.md from existing project code」；也写明 `teach` 是 `init` 的别名。Use for: 确认有哪些命令、各自一句话做什么。
- 本机安装的 Impeccable 4.3.1，对应上游 [skill/reference/init.md（skill-v4.3.1）](https://github.com/pbakaus/impeccable/blob/skill-v4.3.1/skill/reference/init.md)
  init 的完整流程。写明 init 只写 PRODUCT.md，不发明视觉世界，也不写 DESIGN.md；init 阶段不问审美方向、颜色、字体和风格；给出 PRODUCT.md 的模板。Use for: PRODUCT.md 管什么、init 怎么问。
- 本机安装的 Impeccable 4.3.1，对应上游 [skill/reference/document.md（skill-v4.3.1）](https://github.com/pbakaus/impeccable/blob/skill-v4.3.1/skill/reference/document.md)
  document 的完整流程。写明 DESIGN.md 遵循 Google 的 DESIGN.md 格式；默认 scan 模式从现有代码提取；seed 模式用于还没实现的项目。Use for: DESIGN.md 的格式和两种生成方式。
- 本机安装的 Impeccable 4.3.1，对应上游 [skill/reference/new-work.md（skill-v4.3.1）](https://github.com/pbakaus/impeccable/blob/skill-v4.3.1/skill/reference/new-work.md)
  新界面或替换视觉世界的流程。开头写明「PRODUCT.md owns product truth. DESIGN.md owns durable visual decisions.」；第 5 节写明新视觉世界的 DESIGN.md 在收尾时根据做出来的样子写。Use for: 生成顺序，以及为什么 DESIGN.md 放在做出来之后。

核对结果：本机这四份文件与上游标签 `skill-v4.3.1` 的对应文件内容一致。差别只在安装时替换的占位符（例如脚本路径、提问工具的说法）和上游源文件里的规则注释。

### 上游对照
- [GitHub: pbakaus/impeccable](https://github.com/pbakaus/impeccable)
  Impeccable 的源仓库。2026-12-15 查看时约 12.7 万颗星，最新 skill 标签是 `skill-v4.13.17`，比本机的 4.3.1 新很多。Use for: 看上游最新说法。
- [上游 main 的 init](https://github.com/pbakaus/impeccable/blob/main/skill/reference/init.md)、[document](https://github.com/pbakaus/impeccable/blob/main/skill/reference/document.md)、[new-work](https://github.com/pbakaus/impeccable/blob/main/skill/reference/new-work.md)
  2026-12-15 对照过：本课的四个要点在上游 main 上仍然成立（init 不写 DESIGN.md、init 不问审美；DESIGN.md 遵循 Google 格式；新视觉世界的 DESIGN.md 在收尾时根据做出来的样子写；document 有 seed 模式）。上游还多了一些本机版本没有的细节，例如 seed 出来的 DESIGN.md 会带 `world` 标记，第一次构建后自动刷新。Use for: 以后升级本机 skill 后复核本课。

### 格式规范
- [Google Labs: DESIGN.md 格式规范](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md)
  DESIGN.md 格式本身的规范：文件由给人读的 markdown 说明和机器读的 YAML 设计变量组成，设计变量是准的，说明文字解释怎么用。Impeccable 的 document.md 链接的就是这份规范。Use for: 想细看 DESIGN.md 格式时。

## Wisdom (Communities)
- 暂未找到专门讨论 Impeccable 用法的高质量社区，先不列。用户也没有表达是否愿意加入社区。

## Gaps
- 本课没有实际在一个新项目里跑 init 和 document，所以没有真实生成的 PRODUCT.md 和 DESIGN.md 样例可以对照。以后可以在练习课时补上。
- 本机版本 4.3.1 与上游差距较大，命令细节以后可能变化。本课以本机版本为准。
