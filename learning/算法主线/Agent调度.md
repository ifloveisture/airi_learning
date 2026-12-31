# Agent 调度

本篇说明 Telegram / Satori 独立 Agent 的未读池与 loop 常数。读完可了解 arrival / tick / 单飞，以及它与 Stage `ingest` 正交。改 Bot 产品回独立 Agent。

> **编排后置 · 旁路 Bot。** 前置：主体课。与 Stage `ingest` **正交**。
> 改 Bot 产品先回 [独立Agent](../独立Agent/)；本篇写未读池与 loop 常数。
> 教材：[Telegram专章](../独立Agent/Telegram专章.md) · [Satori专章](../独立Agent/Satori专章.md)。

## 能力（决策面）

| 能力 | 门槛 / 旁路 | 关掉怎样 |
|------|-------------|----------|
| 未读池 + arrival / tick loop | 旁路 Bot | 不回或回太慢 |
| Telegram 全局单飞 | 已实现 | — |
| Satori 频道级锁 + 硬顶 | 已实现 | — |

## 结构

```text
消息到达 → 未读池（超限截断）
  → 未在跑则立即 loop；周期 tick 扫未读
  → imagineAnAction → dispatch → continue / break / sleep
```

TG 慢回不用 Stage FIFO 解释。Channel 机器人走 Stage，不在本篇。

## 入口

| 改动 | 入口 | 算法真源 |
|---------|--------|----------|
| Telegram 到达 / 周期 | [Telegram专章](../独立Agent/Telegram专章.md) | `telegram-bot/.../index.ts` |
| Satori 锁 / 硬顶 | [Satori专章](../独立Agent/Satori专章.md) | `constants.ts` · `scheduler.ts` |
| 回忆质量 | [记忆检索](./记忆检索.md) | 仅 TG |

## 共用对照

| 概念 | Telegram | Satori |
|------|----------|--------|
| 未读 | `unreadMessages[chatId]` | `unreadEvents[channelId]` |
| 单飞 | 全局 `processing` | **频道级** `isProcessing` |
| 周期 | `60s` | `PERIODIC_LOOP_INTERVAL_MS = 60s` |
| 未读上限 | ~**100** | `MAX_UNREAD_EVENTS = 100` |
| 硬顶 | while 链（无统一 5） | `MAX_LOOP_ITERATIONS = 5` |
| 记忆 | 有向量 | 无向量主路径 |

## Telegram：arrival 优先

`onMessageArrival`：若 `processing` 只入未读；否则落库 → 截断 → 立刻 `loopIterationForChat`。另有 60s periodic。
`interruption.ts` 公式在代码里，**主循环注释未接**——不当现网策略。

## Satori 常数

| 常数 | 值 | 作用 |
|------|----|------|
| `PERIODIC_LOOP_INTERVAL_MS` | 60000 | 周期扫 |
| `LOOP_CONTINUE_DELAY_MS` | 2500 | 同轮间隔 |
| `MAX_LOOP_ITERATIONS` | 5 | 硬顶 |
| `MAX_UNREAD_EVENTS` | 100 | 未读截断 |
| `MAX_ACTIONS_IN_CONTEXT` | 50 | actions 上限 |
| `ACTIONS_KEEP_ON_TRIM` | 20 | 超限保留 |
| `SLEEP_DURATION_MS` | 30000 | sleep 量级 |

`send_message` 可发 `[INTERRUPT]`：有新未读则中止，要求先 `read_unread_messages`。

## 跟读

1. [对照总览](../独立Agent/对照总览.md)
2. TG `onMessageArrival` / periodic
3. Satori `constants` → `scheduler`
4. 需要回忆 → [记忆检索](./记忆检索.md)

## 现状

| 项 | 状态 |
|----|------|
| Telegram 全局单飞 + 周期 tick | 已实现 |
| Satori 频道级锁 + 硬顶 | 已实现 |
| 与 Stage `ingest` 关系 | 正交（旁路 Bot） |
