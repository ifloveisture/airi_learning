# 外围进程全景

本篇把 Bot、游戏和本机 MCP 按架构归类。读完可了解独立 Agent、通道、本机操控、世界接入各覆盖哪些服务，以及选型表从哪打开。

> **旁路。** 选型总表 → [外部接入/接入选型总览](../外部接入/接入选型总览.md)。
> Bot/游戏在 `integrations/`；本机 MCP 在 `services/computer-use-mcp`。

## 能力

| 能力 | 门槛 / 旁路 | 关掉怎样 |
|------|-------------|----------|
| 按表选「桥 / 独立 / MCP / 游戏」 | 选型门槛 | 进错域 |

## 结构

```text
独立 Agent = 进程内自己跑 LLM loop（TG、Satori）
通道 = 感官，大脑在 Stage（Discord）
本机操控 = MCP 执行基板 + 桌宠审批
世界接入 = 游戏 / Photon / Twitter 余量
```

## 入口

| 服务 | 文档域 | 入口 |
|------|--------|------|
| Discord | [通道机器人](../通道机器人/) | `integrations/discord-bot` |
| Telegram | [Telegram专章](./Telegram专章.md) | `bots/telegram/index.ts` |
| Satori | [Satori专章](./Satori专章.md) | `core/loop/` · `docs/HANDLER.md` |
| Computer Use | [本机操控](../本机操控/) | 包 `AGENTS.md` |
| Minecraft | [世界接入](../世界接入/游戏与操控.md) | `src/cognitive/` |
| Photon | [IM-Photon](../外部接入/IM-Photon/) | 包 README |

## 总表（摘）

| 服务 | server-sdk | 认知在哪 |
|------|-----------|----------|
| Discord | 是 | Stage |
| Telegram / Satori | **否** | **本进程** |
| Computer Use | 否 | Stage 规划；本包执行 |
| Minecraft | 是 | 本进程认知 + Channel 回 Stage |

## 跟读

按选型进对应域学习路径；独立 Agent 线优先 TG → Satori。
