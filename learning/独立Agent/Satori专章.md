# Satori 独立 Agent

本篇说明 `integrations/satori-bot` 如何经 Satori 协议与 Koishi 桥独立运行。读完可了解 Adapter / Capabilities 为保留向、`src/core/` 是 temporary Mini-Core，以及调度硬顶与无向量回忆。它不经 Channel。

> **旁路。** 前置：[对照总览](./对照总览.md)。
> 路径：`integrations/satori-bot`。经 Satori 协议 + Koishi 桥的独立进程；`src/core/` 是 **temporary Mini-Core**。**不**经 Channel。
> 调度常数 → [Agent调度](../算法主线/Agent调度.md)。桥坑 → [Koishi桥接坑点](./Koishi桥接坑点.md)。

## 能力

| 能力 | 门槛 / 旁路 | 关掉怎样 |
|------|-------------|----------|
| Adapter + Capabilities（保留向） | 已实现 | 无多平台入 |
| Loop / Planner（临时） | 将删除叙事 | 认知将来交回主 Core |
| 频道级锁 + 硬顶 5 | 已实现 | — |
| 向量回忆 | **无**主路径 | 不套 TG 记忆文 |

## 结构

```text
永久：adapter/satori · capabilities
临时：core/loop · core/planner（占位认知）
平台事件 → 未读 → scheduler → imagineAnAction → dispatch
```

## 入口

| 改动 | 入口 |
|------|------|
| WS/HTTP 适配 | `adapter/satori/` |
| 调度 / 硬顶 | `core/loop/scheduler.ts` · `constants.ts` |
| Action | `capabilities/actions/` |
| 持久化 | `lib/`（PGlite） |
| 端到端叙事 | 包内 `docs/HANDLER.md` |

## 关键常数（摘）

| 常数 | 值 |
|------|-----|
| `PERIODIC_LOOP_INTERVAL_MS` | 60000 |
| `LOOP_CONTINUE_DELAY_MS` | 2500 |
| `MAX_LOOP_ITERATIONS` | 5 |
| `MAX_UNREAD_EVENTS` | 100 |

## 跟读

1. README「永久 vs 临时」
2. `docs/HANDLER.md`
3. `scheduler.ts` + constants
4. Koishi 桥坑（QQ 等）先查桥，不先改 Core
