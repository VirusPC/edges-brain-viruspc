# Manus Flex 不支持接入国内模型

2026-12-14，macOS Manus Desktop，Manus Flex。

## 现象

Manus Flex 不支持使用国内模型（及自定义接入国内模型提供商的 API Key）。

## 实际影响

用户已持有国内模型厂商的订阅会员（订阅自带可用 API Key），但无法在 Manus Flex 中复用已有订阅额度，只能额外消费 Manus 自身额度或其他受支持模型，增加重复付费成本。

## 预期

支持在 Manus Flex 中配置国内主流模型及 OpenAI/Anthropic 兼容端点 + 自定义 API Key，允许用户复用已有国内模型订阅赠送的 API Key（具体是否受厂商订阅条款/端点/白名单约束，由用户按对应厂商规则自行评估）。

## 关联记录

- 国内模型订阅制 API Key 整理：[订阅制下的 api key](<../_eval_api/%E8%AE%A2%E9%98%85%E5%88%B6%E4%B8%8B%E7%9A%84%20api%20key/INDEX.md>)（整理了 MiniMax、Kimi、GLM 等订阅赠送 API Key 的数量、端点与条款差异）。
