# 认证与OIDC

## 定位

**`server/apps/auth`**（`@proj-airi/auth-server`）用 Better Auth（**^1.7**）做用户认证后端，并作为 OIDC Provider（PKCE）。

客户端可走：

- **Bearer** access / session token（桌面、部分 API 调用）
- **HttpOnly cookie 会话**（Web 浏览器路径；并行 refresh 不再误登出）

资源 API（`server/apps/api`）**不**实例化 Better Auth；校验 JWT / 会话，并支持 cookie 会话与内部 Ed25519 等（以现码与 ADR 为准）。升级部署需跑迁移 `0037_better_auth_1_7.sql`。

## 真源

| 项 | 路径 |
|----|------|
| Auth 进程 | `server/apps/auth/src/`（`auth.ts` · `routes.ts` · `server.ts` · `main.ts`） |
| OIDC / 会话边界 ADR | `server/docs/ai/adr/2026-09-20-oidc-jwt-session-boundary.md` |
| 共享 schema | `server/packages/auth-shared` |
| API 侧鉴权 | `server/apps/api` 的 `sessionMiddleware` / `authGuard`（包内 middlewares） |
| Stage 客户端 | `packages/stage-ui/src/libs/auth-oidc.ts` · `stores/auth.ts` |
| 桌宠登录 | 主进程处理 sign-in（可靠性路径，以 tamagotchi main 为准） |
| 认证 SPA | `apps/ui-server-auth` → [鉴权界面](./鉴权界面.md) |

旧路径 `apps/server/src/libs/auth*` / `docs/ai-context/auth-and-oidc.md` **已迁走**；以本表与 ADR 为准。

## 跟读

1. ADR `2026-09-20-oidc-jwt-session-boundary.md`
2. Auth `auth.ts` + `routes.ts`（cookie / bearer）
3. API 侧 middleware：会话如何进 context
4. Stage `auth-oidc.ts` + `stores/auth.ts`
5. （可选）邮件 / 注销 / refresh reuse window

## 命令 / env（摘）

```bash
pnpm -F @proj-airi/auth-server dev
pnpm -F @proj-airi/api-server dev   # 验证受保护 API 时
```

常见：`AUTH_GOOGLE_*` / `AUTH_GITHUB_*` · `OIDC_CLIENT_ID_WEB|ELECTRON|POCKET` · `AUTH_UI_URL`（指向认证 SPA）；以 Auth `env` schema 为准。

## 现状

已实现（Auth / API 分进程；cookie + Bearer；Better Auth 1.7）。

## 边界

- **认证 SPA**（`apps/ui-server-auth`）：用户看得见的登录/注册页与 Electron 回调中继，不是 API 账本。
- **Flux 余额**：鉴权通过后另走 API 计费；会话校验不读账本。
- **Discord/Telegram bots**：独立 service 身份，不走终端用户 OIDC。
- **账户页用量 / 收据**：产品 UI 拆分，见 [计费与Flux](./计费与Flux.md)。
