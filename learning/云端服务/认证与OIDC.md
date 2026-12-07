# 认证与OIDC

## 定位

**`server/apps/auth`**（`@proj-airi/auth-server`）用 Better Auth（**^1.7**）做用户认证后端，并作为 OIDC Provider（PKCE）。

终端用户会话有两条传输：

| 传输 | 谁用 | 凭证落点 |
|------|------|----------|
| **HttpOnly cookie** | Web BFF（`VITE_AUTH_MODE=bff`） | 浏览器 cookie；JS 不持 refresh |
| **Bearer JWT** | 桌宠主进程、Pocket / 静态 OIDC 回退 | 主进程 `safeStorage` 或端侧 OIDC store |

资源 API（`server/apps/api`）**不**实例化 Better Auth。它校验 Bearer，或在无 Bearer 时经内部接口解析 cookie 会话。内部还用 Ed25519 等（以现码与 ADR 为准）。升级部署需跑迁移 `0037_better_auth_1_7.sql`。

Stage 侧契约是 **`AuthSessionBackend`**：各运行时在 Pinia 挂载前 `registerAuthSessionBackend`。注册后 `setupSynced` **跳过** `auth` 的跨窗同步；`useAuthStore` 只镜像后端快照。

## 真源

| 项 | 路径 |
|----|------|
| Auth 进程 | `server/apps/auth/src/`（`auth.ts` · `routes.ts` · `server.ts` · `main.ts`） |
| BFF 会话交接插件 | `server/apps/auth` 内 `bff-session-exchange`（`/api/auth/bff/authorize` · `exchange`） |
| Cookie → 内部会话 | Auth `GET /internal/auth/session`；API `libs/request-auth.ts` |
| Cookie → 短 JWT | Auth `POST /api/auth/session-jwt`（给 `/cloud/*` 等 Bearer-only 面） |
| OIDC / 会话边界 ADR | `server/docs/ai/adr/2026-09-20-oidc-jwt-session-boundary.md` |
| Cookie + session-jwt ADR | `server/docs/ai/adr/2026-12-02-cookie-session-and-session-jwt-boundary.md` |
| BFF 交接 ADR | `server/docs/ai/adr/2026-12-02-bff-session-exchange-handoff.md` |
| 平台自持认证 ADR | `docs/ai/adr/2026-12-02-platform-owned-authentication.md` |
| 共享 schema | `server/packages/auth-shared` |
| API 侧鉴权 | `sessionMiddleware` / `authGuard` · `request-auth.ts` |
| Stage 契约 | `packages/stage-ui/src/libs/auth-backend.ts` · `stores/auth.ts` |
| Web BFF 后端 | `apps/stage-web/src/libs/web-bff-auth-backend.ts`（`main.ts` 按 `VITE_AUTH_MODE` 注册） |
| 桌宠主进程 | `apps/stage-tamagotchi/src/main/services/airi/auth-manager.ts`（`ElectronMainAuthManager`） |
| 桌宠渲染适配 | `apps/stage-tamagotchi/src/renderer/libs/electron-auth-backend.ts` |
| 认证 SPA | `apps/ui-server-auth` → [鉴权界面](./鉴权界面.md) |

旧路径 `apps/server/src/libs/auth*` / `docs/ai-context/auth-and-oidc.md` **已迁走**；以本表与 ADR 为准。

## 三端谁持凭证

| 运行时 | 模式 | Owner | 凭证 |
|--------|------|-------|------|
| `stage-web`（Workers / `VITE_AUTH_MODE=bff`） | `cookie` | Cloudflare Worker BFF + Better Auth | 第一方 HttpOnly session cookie；同域 `/api/*` · `/ws/*` · `/cloud/*` |
| `stage-tamagotchi` | `token` | `ElectronMainAuthManager` | OS keychain（`safeStorage`）；渲染只收无 refresh/id 的快照 |
| Pocket / 静态宿主（如 HF Space，`VITE_AUTH_MODE=oidc`） | `token` | 端侧 OIDC 回退 | PKCE token；Bearer 打 API / Cloud |

Web 登录主路径（BFF）：浏览器进 **`/api/auth/login`** → Worker 存短时 PKCE cookie → Auth `bff/authorize` → 认证 SPA → **`/api/auth/callback`** → Worker `bff/exchange` 转发 `Set-Cookie`。细节以 BFF ADR 为准。

## 跟读

1. 平台 ADR `2026-12-02-platform-owned-authentication.md`（三端表）
2. Cookie / session-jwt ADR + BFF 交接 ADR
3. Auth `routes.ts` + BFF 插件：authorize / exchange / session-jwt / internal session
4. API `request-auth.ts`：Bearer 优先，否则 cookie + Origin
5. Stage `auth-backend.ts` → Web `web-bff-auth-backend` 或桌宠 `electron-auth-backend` + `auth-manager.ts`

## 命令 / env（摘）

```bash
pnpm -F @proj-airi/auth-server dev
pnpm -F @proj-airi/api-server dev   # 验证受保护 API 时
```

常见：`AUTH_GOOGLE_*` / `AUTH_GITHUB_*` · `OIDC_CLIENT_ID_WEB|ELECTRON|POCKET` · `AUTH_UI_URL` · `ADDITIONAL_TRUSTED_ORIGINS` · Web `VITE_AUTH_MODE=bff|oidc`；以 Auth `env` schema 与各端 vite 为准。

## 现状

已实现：Auth / API 分进程；cookie + Bearer；Better Auth 1.7；Web BFF 与桌宠主进程自持会话。

## 边界

- **认证 SPA**（`apps/ui-server-auth`）：登录/注册页与 Electron 回调中继，不是 API 账本。
- **Flux 余额**：鉴权通过后另走 API 计费；会话校验不读账本。
- **Discord/Telegram bots**：独立 service 身份，不走终端用户 OIDC。
- **账户页用量 / 收据**：产品 UI 拆分，见 [计费与Flux](./计费与Flux.md)。
- **删号 / S2S / Streams**：见 [内部边界与账号删除](./内部边界与账号删除.md)。
