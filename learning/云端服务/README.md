# 云端服务

本篇是云端旁路域的索引。读完可了解 `server/apps/auth` 与 `server/apps/api` 的账号、同步、计费、网关、认证 UI、Admin、可观测和 ADR 导读写在哪篇。本机 Channel Hub 是另一条栈。

> 脊梁位置：**旁路**（先走 [默认学习路径](../默认学习路径.md) 主体课）。
> 覆盖：`server/apps/auth` + `server/apps/api` 账号、同步、计费、网关、认证 UI、Admin、可观测 / ADR 导读。
> 范围外：本机 Channel Hub（`pnpm dev:server`）是另一条栈；Stage 本地 IDB 会话在角色对话域。

可只跑本地 Stage、完全不启云端。本域专题尽量自洽；深水细节以 `server/apps/*/README`、`server/docs/ai/adr/`、`server/AGENTS.md` 为权威。

**旧单体 `apps/server` / `@proj-airi/server` 已拆掉** → 先读 [与通道边界](./与通道边界.md)。

## 入口

学习路径见 [学习路径](./学习路径.md)。

## 专题

| 文档 | 内容 |
|------|------|
| [学习路径](./学习路径.md) | 跟读与本地启动 |
| [与通道边界](./与通道边界.md) | Auth · API · Channel 三套分清 |
| [本地启动](./本地启动.md) | compose · 两进程 · 易混命令 |
| [路由与能力](./路由与能力.md) | 路由组 · Chat WS · 网关面 |
| [认证与OIDC](./认证与OIDC.md) | Better Auth · OIDC · AuthSessionBackend · BFF / cookie |
| [内部边界与账号删除](./内部边界与账号删除.md) | Ed25519 S2S · Streams · `POST /api/v1/account/delete` |
| [鉴权界面](./鉴权界面.md) | `apps/ui-server-auth` |
| [计费与Flux](./计费与Flux.md) | 两桶 · Stripe · RevenueCat Capacitor |
| [Admin与发放](./Admin与发放.md) | 账本 `creditFlux` / `setFlux`；本仓无 Admin HTTP |
| [可观测与分析](./可观测与分析.md) | OTel · Langfuse · PostHog |
| [服务端文档导读](./ai-context导读.md) | ADR / README 怎么用（旧 ai-context 目录已迁；文件名暂保留） |
