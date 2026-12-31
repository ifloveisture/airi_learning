# Trace 与时间线

本篇说明 AIRI 回合 / 管线活动的记录、投影、时间线 UI 和停靠窗格。读完可了解 Trace 族包落在哪，以及它与 Channel、云端 OTel 账本的分工。

> **工程旁路 · 包图。** 对照：`v0.17.2`。产品跟读 → [IO追踪](../工程工具/IO追踪.md)。
> 回合 / 管线记录与时间线 UI；不是 Channel，也不是云端 OTel 账本。

## 定位

AIRI 回合 / 管线活动的 **记录、投影、时间线 UI、停靠窗格**。给 Stage Devtools 与桌宠落盘分析用，不是 Channel 协议，也不是云端 OTel 账本。

## 真源（按频率，见总表 §11）

| 目录 | npm | 依赖数 | 触及文件 | 一句话 |
|------|-----|--------|----------|--------|
| `trace-kit` | `@proj-airi/trace-kit` | 5 | 66 | Trace 记录、时钟、采集与投影 |
| `timeline-canvas` | `@proj-airi/timeline-canvas` | 3 | 27 | 时间线行 canvas 渲染 |
| `ui-timeline` | `@proj-airi/ui-timeline` | 2 | 18 | 无头时间线 + AIRI 时间线 |
| `ui-trace` | `@proj-airi/ui-trace` | 1 | 6 | Trace 时间线、面板、工具栏、泳道模型 |
| `ui-panes` | `@proj-airi/ui-panes` | 1 | 4 | 停靠工作台窗格 |

## 怎么用

```text
业务 beginSpan / trackPath（trace-kit）
  → TraceCollector / profiles（agent · voice）
  → ui-trace 时间线 + panels
  →（可选）桌宠 hub 落盘 jsonl
```

- 在页面里**很少**直接 `new` canvas；经 `stage-ui` 的 `use-trace` / `features/trace/io-tracer`
- 改记录 schema：先 `trace-kit`，再 UI 与 export
- 与 `stream-kit` 相邻但职责不同：stream-kit 是通用队列；trace-kit 是观测事件流

## 演示入口

| 方式 | 说明 |
|------|------|
| Devtools | 各端 settings/devtools 下 IO Tracer 页 |
| 落盘 | 桌宠 Developer「Record IO traces」 |
| Histoire | 一般不覆盖完整 Tracer 运行时 |

## 跟读

1. [包索引总表](./包索引总表.md) §11
2. `packages/trace-kit` README
3. [IO追踪](../工程工具/IO追踪.md)
4. `stage-ui/composables/use-trace.ts`

## 边界

- **不是** PostHog。
- **不是** [性能探查](../工程工具/性能探查.md) 的 FPS 页。
- **不是** `core-agent` 编排本身（编排可埋 span，但真源仍在 chat store）。
