# Telegram 独立 Agent

本篇说明 `integrations/telegram-bot` 的进程内自主 Agent。读完可了解未读池、JSON Action 链、向量回忆，以及 attention / interruption 尚未接入主循环。它不经 Channel。

> **旁路。** 前置：[对照总览](./对照总览.md)。
> 路径：`integrations/telegram-bot`。进程内自主 Agent（grammy + xsAI + Postgres/pgvector）。**不**经 Channel。
> 调度 / 记忆公式 → [Agent调度](../算法主线/Agent调度.md) · [记忆检索](../算法主线/记忆检索.md)。

## 能力

| 能力 | 门槛 / 旁路 | 关掉怎样 |
|------|-------------|----------|
| 未读池 + arrival / 60s tick | 已实现 | 不回或回慢 |
| JSON Action 链 | 已实现 | — |
| 向量回忆 | 已实现 | 只靠最近消息 |
| attention / interruption | **主循环未接** | 不当现网 |

## 结构

```text
onMessageArrival（单飞）→ interpret → 落库+embedding → unread（~100）
  → 立刻 loopIteration → imagineAnAction → dispatch → 链式续跑
另：每 60s loopPeriodic
```

## 入口

| 改动 | 入口 |
|------|------|
| 入队 / loop | `bots/telegram/index.ts` |
| JSON 决策 | `llm/actions.ts` |
| Action 实现 | `bots/telegram/agent/actions/` |
| schema / 向量 | `db/schema.ts` · `models/chat-message.ts` |
| Prompt | `prompts/`（Velin；非 Stage 角色卡） |

## Action 一览（摘）

| action | 行为 | 续跑 |
|--------|------|------|
| `read_unread_messages` | 最近 + 向量回忆；清未读 | 是 |
| `send_message` | 拆句发送 | 是 |
| `send_sticker` / list_* | 贴纸 / 列表 | 视实现 |
| `continue` / `break` / `sleep` | 等待 / 清空 / ~30s | 视实现 |
| `search_google` 等 | **dispatch 未实现** | — |

## 跟读

1. `index.ts` 启动 → `startTelegramBot`
2. `onMessageArrival` 单飞与截断
3. `imagineAnAction` JSON 容错
4. `read_unread` → 记忆检索公式
5. [运营Runbook](./运营Runbook.md) 实跑
