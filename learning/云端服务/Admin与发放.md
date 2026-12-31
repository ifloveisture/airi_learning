# Admin 与发放

本篇说明账本发放语义与本仓 Admin 边界。读完可了解 `creditFlux` / `setFlux` 落在哪，以及本仓 api-server 不挂专用 Admin HTTP / UI。

> **旁路。** 前置：[计费与Flux](./计费与Flux.md)。
> 账本语义在 `BillingService`；**本仓 api-server 不挂专用 Admin HTTP / UI**。

## 能力

| 能力 | 门槛 / 旁路 | 关掉怎样 |
|------|-------------|----------|
| `creditFlux` / `setFlux` 服务层 | 已实现 | 无程序化发放 |
| 本仓 `/admin*` | **404**（有测试断言） | 不找本仓 Admin 页 |
| Stripe / RC 用户入账 | 已实现 | 见计费文 |

## 结构

```text
认账本 API，不认本仓 Admin 页面
外置 Admin/脚本（若有）→ creditFlux(type:promo) / setFlux
购买路径 → payment 域 → creditFlux（非 admin 路由）
```

## 入口

| 改动 | 入口 |
|---------|--------|
| 发放 / 改余额 | `billing-service.ts` |
| 购买入账调用方 | `services/domain/payment` |
| 确认无 Admin 路由 | `app.test.ts` 对 `/admin*` 的 404 |

## 跟读

1. `creditFlux` · `setFlux`
2. payment 如何调 `creditFlux`
3. 404 断言
4. 删号另见 [内部边界与账号删除](./内部边界与账号删除.md)
