# 编排内核 core-agent

本篇说明 `core-agent` 的包边界，以及何时再深挖内核。读完可了解它与 Pinia 壳如何分工。

> **编排后置（薄版）。** 前置：[聊天编排](./聊天编排.md)。
> 改发消息 / 换 Provider 时，入口仍是主体门面。
> 判定常数摘要 → [算法主线/编排与上下文](../算法主线/编排与上下文.md)。

## 能力

| 能力 | 门槛 / 旁路 | 关掉怎样 |
|------|-------------|----------|
| 框架无关聊天编排运行时 | Stage 主路径依赖 | 无 FIFO / 流式编排核 |
| context registry / hooks / generation 作废 | 已实现 | — |
| spark-notify agent | 可后读 | 不影响主聊门面 |

## 结构

```text
stage-ui chat store（Pinia · IDB · UI）
  → createChatOrchestratorRuntime（注入 provider / session / analytics…）
  → packages/core-agent（无 Vue/Pinia/IDB）
```

| 层 | 职责 |
|----|------|
| **core-agent** | 编排、流式、上下文注册、generation 作废等纯逻辑 |
| **stage-ui chat** | Pinia、IDB 会话、云 sync、模块、UI |
| **core-character** | 形象引用契约；不是播控运行时 |

切段 / TTS / 口型**不在**本包。

## 入口

| 改动 | 入口 |
|---------|--------|
| 产品入口 ingest / 注入依赖 | `stage-ui/src/stores/chat.ts`（先） |
| 运行时队列 / compose / stream | `packages/core-agent/src/runtime/` |
| 公开 API | `packages/core-agent/src/index.ts` |
| 形象契约 | [core-character契约](../共享包图/core-character契约.md) |

## 门面（L1）

| 项 | 路径 |
|----|------|
| 导出 | `src/index.ts` |
| 运行时 | `src/runtime/`（orchestrator、llm-service、context-registry） |
| 契约 / 消息 | `src/contracts/` · `src/messages/` |
| Agent | `src/agents/spark-notify/` |

## 跟读（后置）

1. 已会 [聊天编排](./聊天编排.md) 的 `ingest`
2. `index.ts` 公开 API
3. `runtime/chat-orchestrator-runtime.ts`
4. 对照 `stores/chat.ts` 注入了哪些依赖

## 现状

已实现；Stage 主聊天路径依赖它。调参时与算法主线规则表对照，本页以包边界为准。
