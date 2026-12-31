# 计费与 Flux

本篇说明计费账本与入账闭环。读完可了解两桶、Stripe、RevenueCat Capacitor。真源在 `server/apps/api`；产品订阅 UI 链 Stage 设置。

> **旁路。** 前置：[路由与能力](./路由与能力.md)。
> 真源在 **`server/apps/api`**。产品订阅 UI 链 Stage 设置；本页写账本与入账闭环。
> ADR：`2026-10-04-subscription-credits` · RevenueCat sandbox · Stripe checkout 等。

## 能力

| 能力 | 门槛 / 旁路 | 关掉怎样 |
|------|-------------|----------|
| Flux 两桶账本 | 已实现 | 无官方额度 |
| Stripe 入账购买 Flux | 可启用（缺 Key→503） | 无法充值买断 |
| RevenueCat → Capacitor | 可启用 | 无订阅配额 |
| Official 网关扣费 | 已实现 | 托管 LLM/TTS 不计费或不放行 |
| tiktoken 精细计价 | Phase/WIP | 以 ADR 为准 |

## 结构

```text
同一钱包两桶：flux（购买/发放，不过期）+ capacitor_flux（订阅周期）
扣费：先 Capacitor，再按策略扣购买 Flux
入账：Stripe → 购买 Flux；RevenueCat webhook/sync → Capacitor
```

## 入口

| 改动 | 入口 | 深链 |
|---------|--------|------|
| 账本写 | `billing-service.ts` | — |
| 扣费中间件 | `routes/openai/.../billing.ts` | — |
| Stripe / RC 路由 | `routes/stripe/` · `revenuecat/` | — |
| Stage 订阅 UI | `use-subscription.ts` | 设置页 · [控制岛](../多端应用/桌宠端/控制岛.md) |
| 日签到 Flux | — | [日签到与公告](../角色对话/日签到与公告.md) |

## 两桶与钱流（摘要）

微 Flux；1 Flux = 1_000_000 micro。
查余额 `GET /api/v1/flux`；扣费 settle / `postFluxUsage`（幂等）。
RevenueCat：**本库不**存订阅行；权威在 RC；`syncCapacitor` 对账。

| Stripe | 作用 |
|--------|------|
| packages / checkout / webhook / portal | 套餐 · 结账 · 入账 · 门户 |

## 跟读

1. 两桶 + 两路入账
2. Capacitor / sandbox ADR
3. `billing-service` + 一条 openai billing
4. `routes/stripe` · `revenuecat`
