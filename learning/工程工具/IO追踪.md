# IO 追踪

本篇说明产品 / 回合级 Trace 工作台。读完可了解时间线 UI、桌宠自动落盘 jsonl，以及它不是 FPS 探查。包图见 Trace 与时间线；分析落盘见 skill `analyze-io-traces`。

> **工程旁路。** 对照：`v0.17.2`。产品 / 回合级 Trace 工作台，**不是** FPS 探查。
> 包图 → [Trace与时间线](../共享包图/Trace与时间线.md)。分析落盘 → skill `analyze-io-traces`。

## 能力

| 能力 | 门槛 / 旁路 | 关掉怎样 |
|------|-------------|----------|
| Trace 时间线 / Devtools UI | 已实现 | 难排「这一轮」慢断错 |
| 桌宠自动落盘 jsonl | 可启用（设置开） | 无文件可给 skill |

## 结构

```text
beginSpan / trackPath（Hearing、streaming…）
  → use-trace collector → Devtools 时间线
桌宠：System → Developer → Record IO traces → userData/io-traces/*.jsonl
```

## 入口

| 改动 | 入口 |
|------|------|
| 记录形状 | `packages/trace-kit` |
| UI | `ui-trace` · `features/trace/io-tracer/` |
| 装配 | `use-trace.ts` · `stores/devtools/io-tracer*` |
| 分析 | `.agents/skills/analyze-io-traces` |

## 跟读

1. trace-kit 记录形状
2. 跟一条 `beginSpan`
3. 桌宠开自动录制 → skill 读 jsonl
4. ≠ PostHog / Langfuse / 账本
