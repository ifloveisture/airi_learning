# 服务端文档导读

本篇说明云端 ADR 与 app README 怎么用。读完可了解改高风险链路前读哪份上下文。旧 `apps/server/docs/ai-context/` 已迁走。learning 云端专题只是入门地图。

> **旁路。** 前置：[与通道边界](./与通道边界.md)。
> 旧 `apps/server/docs/ai-context/` **已迁走**。改高风险链路前读 ADR + 对应 app README。
> learning 云端专题只是入门地图。

## 能力

| 能力 | 门槛 / 旁路 | 关掉怎样 |
|------|-------------|----------|
| 按问题选 ADR / README | 改云前门槛 | 只靠 learning 易漏边界 |

## 结构

```text
权威 = server/apps/*/README·AGENTS + server/docs/ai/adr + server/AGENTS.md
learning = 入门与选题表，不复抄 ADR 全文
```

## 入口

| 问题 | 入口 |
|----------|------|
| Auth vs API vs Channel | [与通道边界](./与通道边界.md) |
| API 职责 / Redis / Streams | `server/apps/api/README.md` |
| OIDC / cookie / BFF | 对应 2026-09 / 12 ADR · [认证与OIDC](./认证与OIDC.md) |
| S2S / 删号 | 12-02 ADR · [内部边界与账号删除](./内部边界与账号删除.md) |
| Capacitor / Stripe / Flux | 计费相关 ADR · [计费与Flux](./计费与Flux.md) |
| ASR 遥测 | ASR observability ADR · [可观测与分析](./可观测与分析.md) |

完整列表：扫 `server/docs/ai/adr/` 与 `docs/ai/adr/` 文件名。

## 跟读

1. 与通道边界
2. API README 结论段
3. 按问题开 1–2 篇 ADR
4. 对照 `app.ts` 挂载
