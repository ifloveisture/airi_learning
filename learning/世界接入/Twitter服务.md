# Twitter 服务

本篇登记 Twitter / X 的源码余量。读完可了解产品设置页已撤、Playwright 自动化仍在 `integrations/twitter-services`，以及它不是可启用产品承诺。

> **旁路。** 对照：`v0.17.2`。**产品设置页已撤**；只登记源码余量，不当可启用产品承诺。

## 能力

| 能力 | 门槛 / 旁路 | 关掉怎样 |
|------|-------------|----------|
| Playwright 自动化 X | 余量源码 | 无产品设置入口 |
| 可选 Channel / MCP adapter | 自托管 | 其 MCP ≠ 本机操控基板 |

## 结构

```text
integrations/twitter-services = 独立进程
v0.16 起官方移除设置页；读码/自托管可跟包
```

## 入口

| 改动 | 入口 |
|------|------|
| 入口 | `src/main.ts` |
| Adapter | `airi-adapter.ts` · `mcp-adapter.ts` |
| env | `.env.example` |

```bash
pnpm -F @proj-airi/twitter-services dev
# playwright install chromium；AIRI_URL / ENABLE_AIRI / ENABLE_MCP 等
```

## 跟读

1. 确认设置里已无 X 模块
2. 若跑余量：bootstrap → adapter
3. 回 [游戏与操控](./游戏与操控.md)
