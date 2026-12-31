# Histoire 与 Devtools

本篇说明改通用 Stage UI 优先 Histoire，需要真实麦/窗再开端上 Devtools。读完可了解故事配置、Web / 桌宠 Devtools 路径，以及 IO 慢断错另见 IO 追踪。

> **工程旁路。** 前置默认路径。
> 改通用 Stage UI 优先 Histoire；需真实麦/窗再开端上 Devtools。

## 能力

| 能力 | 门槛 / 旁路 | 关掉怎样 |
|------|-------------|----------|
| Histoire 看组件变体 | 改 stage-ui 门槛 | 每次起全栈 |
| 端上 Devtools 实验页 | 可启用 | 无音频/动捕/IO 实验面 |

## 结构

```text
纯 UI 变体 → pnpm dev:ui（Histoire）
真实 Provider / 麦 / 窗 → Web 或桌宠 pages/devtools/
IO 慢断错 → IO追踪（≠ FPS）
```

## 入口

| 改动 | 入口 |
|------|------|
| 故事 / 配置 | `packages/stage-ui/histoire.config.ts` · `stories/` |
| Web Devtools | `apps/stage-web/src/pages/devtools/` |
| 桌宠 Devtools | `renderer/pages/devtools/`（部分 exclude 共享页） |
| 流式嵌组件 | [组件调用实验壳](./组件调用实验壳.md) |

路由 meta 常 `layout: settings`。

## 跟读

1. `pnpm dev:ui` 开一条 story
2. 需要全端时再进对应 Devtools
3. Tracer → [IO追踪](./IO追踪.md)
