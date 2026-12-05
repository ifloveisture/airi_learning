# IO 追踪

> 对照：`v0.15.4`。产品 / 回合级 Trace 工作台，不是 FPS 性能探查。

## 定位

排「这一轮聊天 / 语音为什么慢、断、错」时，看 **IO Tracer** 时间线与落盘 jsonl。包族在 `trace-kit` + `ui-trace` 等；分析落盘文件用 skill `analyze-io-traces`。

包分组索引 → [Trace与时间线](../共享包图/Trace与时间线.md)。

## 真源

| 层 | 路径 |
|----|------|
| 事件 / 时钟 / 投影 | `packages/trace-kit` |
| Tracer UI | `packages/ui-trace` · `ui-timeline` · `timeline-canvas` · `ui-panes` |
| Stage 装配 | `packages/stage-ui/src/composables/use-trace.ts` |
| Devtools store | `packages/stage-ui/src/stores/devtools/io-tracer*` |
| Devtools UI | `packages/stage-ui/src/features/trace/io-tracer/` |
| 业务埋 span 例 | Hearing / streaming-control 等 `beginSpan` / `trackPath` |
| 落盘分析 | `.agents/skills/analyze-io-traces/SKILL.md` |

桌宠设置：**System → Developer → Record IO traces automatically**；文件在 userData `io-traces/*.jsonl`。

## 跟读

1. `trace-kit` README / 记录形状（`span.begin` · `span.end` · `instant` · `state`）
2. `use-trace.ts`：agent / voice profile 如何挂 collector
3. Devtools：`io-tracer` store + `io-tracer-devtools` 页（时间线 / 面板）
4. 跟一条 `beginSpan`（如 hearing-transcriber 或 streaming-control）
5. （桌宠）打开自动录制 → 复现一轮 → skill 读 jsonl

## 现状

| 项 | 状态 |
|----|------|
| Trace 包族 + Stage 接线 | **已实现** |
| Devtools IO Tracer UI | **已实现** |
| 桌宠自动落盘 + flight 片段 | **已实现**（需开设置） |

## 边界

| 是 | 不是 |
|----|------|
| 回合 / 语音 / Agent 轨观测 | FPS / long task 探查 → [性能探查](./性能探查.md) |
| 开发者轨迹（可去敏感） | OpenPanel / PostHog 产品漏斗 → [可观测与分析](../云端服务/可观测与分析.md) |
| Tamagotchi 落盘为主分析面 | 替代账本 / Langfuse prompt 全文 |

## 阅读顺序

1. 本页
2. [Trace与时间线](../共享包图/Trace与时间线.md)
3. skill `analyze-io-traces`
4. 回业务域跟一条 span 埋点
