# 运营 Runbook

本篇是 Telegram / Satori 独立 Agent 的实跑清单。读完可了解进程内 LLM loop 本地跑通要齐哪些依赖，以及无回复、记忆不命中时先查哪一层。

> **旁路。** 前置：[对照总览](./对照总览.md)。
> Telegram / Satori **独立 Agent** 实跑清单（进程内 LLM loop）。

## 能力

| 能力 | 门槛 / 旁路 | 关掉怎样 |
|------|-------------|----------|
| TG / Satori 本地跑通 | 可启用 | 无法验证独立 loop |

## 结构

```text
TG：Postgres + token + embed → 私聊测 actions
Satori：上游 server-satori → 指向上游 → session 增长
```

## 入口

| 线 | 真源 |
|----|------|
| Telegram | `integrations/telegram-bot/` · [Telegram专章](./Telegram专章.md) |
| Satori | `integrations/satori-bot/` · [Satori专章](./Satori专章.md) · [Koishi桥接坑点](./Koishi桥接坑点.md) |

## 步骤（摘）

**Telegram：** 迁库 → env → 按 scripts 启动 → 测消息进 actions → 需记忆时查 embed/DB。

**Satori：** 起 Koishi+server-satori → 配 satori-bot → 看 context → 平台坑先查桥。

## 常见失败

| 现象 | 先查 |
|------|------|
| 无回复 | 模型 key、单飞/队列、硬顶 |
| 记忆不命中 | **仅 TG** 有向量 |

## 跟读

按线跑通一步；失败对上表。
