# 认证与OIDC

本篇说明 `server/apps/auth` 的 Better Auth 与 OIDC Provider。读完可了解凭证与后端边界。Stage 产品入口仍在主体/端壳。

> **旁路。** 前置：[与通道边界](./与通道边界.md)。
> **`server/apps/auth`** = Better Auth（^1.7）+ OIDC Provider。
> Stage 产品入口仍在主体/端壳；本页定凭证与后端边界。

## 能力

| 能力 | 门槛 / 旁路 | 关掉怎样 |
|------|-------------|----------|
| Auth 发会话；API 只校验 | 云登录门槛 | 无官方账号面 |
| Cookie（Web BFF）/ Bearer（桌宠·Pocket） | 已实现 | 混用必挂 |
| `AuthSessionBackend` 各端注册 | 门槛 | Pinia 乱同步 auth |

## 结构

```text
终端用户会话两条传输
  HttpOnly cookie  → Web BFF
  Bearer JWT       → 桌宠主进程 / Pocket OIDC
资源 API 不实例化 Better Auth；校验 Bearer 或内部解析 cookie
```

## 入口

| 改动 | 入口 |
|---------|--------|
| Auth 进程 | `server/apps/auth`（`auth.ts` · `routes.ts`） |
| Stage 契约 | `stage-ui/.../auth-backend.ts` · `stores/auth.ts` |
| Web BFF | `stage-web/.../web-bff-auth-backend.ts` |
| 桌宠 | `auth-manager.ts` · `electron-auth-backend.ts` |
| 登录 SPA | [鉴权界面](./鉴权界面.md) |

## 三端谁持凭证

| 运行时 | 模式 | 凭证 |
|--------|------|------|
| stage-web（`VITE_AUTH_MODE=bff`） | cookie | HttpOnly；同域 `/api`·`/ws`·`/cloud` |
| stage-tamagotchi | token | 主进程 `safeStorage` |
| Pocket / 静态 OIDC | token | PKCE Bearer |

ADR：`server/docs/ai/adr/` 下 OIDC / cookie / BFF 三篇 + 仓根 platform-owned-authentication。

## 跟读

1. 平台 ADR 三端表
2. Auth `routes.ts` + BFF authorize / exchange
3. API `request-auth.ts`
4. Stage `registerAuthSessionBackend`
