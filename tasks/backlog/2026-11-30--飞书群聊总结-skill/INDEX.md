---
metadata:
  edges-type: task
  edges-updated-at: '2026-11-30T06:45:04.876Z'
  edges-title: 飞书群聊总结 skill
  edges-tasks-status: backlog
  edges-task-priority: none
name: 飞书群聊总结_skill
description: 飞书上的模型厂商群里有有用信息，但信息密度太低。需要一个可复用的 skill，按需或定期把指定群在某段时间内的消息提炼成高密度摘要，以节省注意力。
---
**背景：**
2026-11-30（Asia/Shanghai），peng cheng 先问有没有总结飞书群聊天内容的 skill。当时查过现有 skill 和连接器：没有能读飞书群消息的 skill，已装的飞书插件只有 Lark Base，只能读写多维表格。他接着让在网上搜现成方案，搜到的几条都依赖飞书官方 CLI `lark-cli`，需要用户身份扫码授权，读消息权限可能还要管理员审批。随后他要求把这件事记到公开脑：自己在飞书上加入了一些模型厂商的群，里面有有用信息，但信息密度太低，出于节省注意力的目的，需要这么一个 skill。

- 现状：助手这边还不能直接读飞书群聊；现成方案尚未在本机安装或授权。
- 预期收益：不用自己翻低密度群聊，就能看到模型厂商群里真正有用的信息。
- 关联：当时检索到的候选见下方动作。

**目标：**
有一个可复用的 skill，能定期或按需把指定飞书群（模型厂商群）在某段时间内的消息拉下来，提炼出有用信息，例如新模型和版本发布、价格或额度变化、活动和内测、API 变更，并过滤掉低价值内容。

**动作：**
- 现成方案都依赖飞书官方 CLI `lark-cli`，需要用户身份扫码授权；读消息权限可能还要管理员审批。
- 候选：
  - [miseon-stack/feishu-group-summary](https://github.com/miseon-stack/feishu-group-summary)：全量拉群消息、共享文档和附件，生成七章总结；项目很新，检索时 0 星。
  - [liangdabiao/lark-workflow-feishu-cli](https://github.com/liangdabiao/lark-workflow-feishu-cli) 里的 `lark-workflow-chat-digest`：按时间范围出日报，提取决策、待办、未解决问题和讨论热点；检索时 69 星。
  - [larksuite/cli 官方 lark-im skill](https://github.com/larksuite/cli/blob/main/skills/lark-im/SKILL.md)：搜群并翻页拉消息，上面两个都建立在它之上。
  - [EthanQC/feishu-user-plugin](https://github.com/EthanQC/feishu-user-plugin)：一个 MCP 连接器，自带 `/digest` 群聊总结指令。
- 可以考虑把它做成定时 routine。

**完成标准：**
- [ ] 能对指定的模型厂商群，产出一份高密度摘要。
