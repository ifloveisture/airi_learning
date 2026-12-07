# Twitter服务

> 对照：`v0.16.0`。**产品设置页已撤**；本页只登记源码余量，勿当可启用产品承诺。

## 定位

`integrations/twitter-services`：Playwright 驱动 Twitter/X 浏览器自动化；可选 AIRI Channel adapter 或 MCP adapter。独立进程，**不是** Stage 设置里的模块。

v0.16.0 起官方移除 X（Twitter）模块设置页与产品集成。读码或自托管可跟本包；用户产品路径以当前设置页为准。

## 真源

| 项 | 路径 |
|----|------|
| 包根 | `integrations/twitter-services/` |
| 入口 | `src/main.ts` |
| Adapter | `src/adapters/airi-adapter.ts` · `mcp-adapter.ts` |
| 配置 | `.env.example` / `.env.local` |
| 设计笔记 | `docs/architecture-20250304.md` |

旧笔记若写 `services/twitter-services`，路径已迁到 **`integrations/`**。

## 跟读

1. 确认设置里已无 Twitter / X 模块页
2. 若仍要跑余量包：`main.ts` bootstrap → config / feature flag
3. adapter 如何进出事件
4. 浏览器会话 / auth 相关 core

## 命令 / env

```bash
pnpm -F @proj-airi/twitter-services dev
# 需 .env.local；首次 playwright install chromium
```

概念变量：`AIRI_URL` · `MCP_PORT` · `ENABLE_AIRI` · `ENABLE_MCP`

## 现状

| 面 | 状态 |
|----|------|
| Stage 模块设置 / 产品集成 | **已移除**（v0.16.0） |
| 仓内包 | 仍在 `integrations/twitter-services`（余量 / 自托管） |

## 边界

- 控的是 **浏览器自动化**，不是 Twitter 官方 API SDK 主路径。
- 与浏览器扩展：扩展推页面上下文；本包专攻 X 操作（若你自启）。
- 勿与桌宠 Computer Use MCP 执行基板混谈。
