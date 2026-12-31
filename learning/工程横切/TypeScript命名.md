# TypeScript 命名

本篇梳理 `.ts` 的文件、符号、类型与 API 面习惯。读完可了解新代码跟邻域目录对齐。不含样式类名、`.vue` 文件名。

> **工程旁路。** 前置默认路径。
> 梳理 `.ts` 实际习惯：文件 / 符号 / 类型 / API 面。新代码**跟邻域目录对齐**。不含样式类名、`.vue` 文件名。

## 能力

| 能力 | 门槛 / 旁路 | 关掉怎样 |
|------|-------------|----------|
| kebab 文件与目录 | 贡献门槛 | 邻域不一致 |
| API 面跟既有 Eventa / Kit / 路由 | 按面 | 自造第三套名 |

## 结构

```text
四层：文件与目录 → 变量/函数 → 类型/接口 → HTTP·Eventa·Kit
改哪面就打开哪面邻域 1～2 个同层文件对照
```

## 入口

| 改动 | 入口 |
|------|------|
| Stage 业务 TS | `packages/stage-ui/src/` |
| 编排 | `packages/core-agent/src/` |
| 云端路由 | `server/apps/api/src/routes/` · ADR naming |
| 桌宠 IPC | `apps/stage-tamagotchi/src/shared/eventa/` |
| Kit | `plugin-sdk` / `plugin-sdk-tamagotchi` README |

## 文件与目录（默认）

| 项 | 约定 | 示例 |
|----|------|------|
| 目录 / `.ts` | kebab-case | `chat-sync/` · `ws-client.ts` |
| 入口桶 | `index.ts` | 包 / 功能夹出口 |
| 同域拆分 | `types` · `schema` · `constants` · `route` | server 路由夹 |

符号：函数/变量 camelCase；类型 PascalCase；常量 UPPER_SNAKE 或邻域既有。
Eventa / Kit 名跟既有 `defineInvokeEventa` / `create*Kit` 模式，不另造。

## 跟读

1. 扫本页四层
2. 将改邻域打开对照
3. 云端再读 server naming ADR；IPC 对照 `shared/eventa/`
