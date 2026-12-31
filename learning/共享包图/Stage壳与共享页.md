# Stage 壳与共享页

本篇说明多端共用的业务核、布局组件、共享设置页和跨端小工具。读完可了解 `stage-ui`、`stage-layouts`、`stage-pages`、`stage-shared` 的分工，以及改聊天、角色、Provider、听写、形象业务为何常落到 `stage-ui`。

## 定位

> **主体包教材。** 配合 [角色对话](../角色对话/) / [语音交互](../语音交互/) / [舞台呈现](../舞台呈现/) 读。
> 前置：[整体架构](../整体架构.md)。本文不是全库入门首页。

多端共用的**业务核 / 布局组件 / 共享设置页 / 跨端小工具**。改聊天、角色、Provider、听写、形象业务，多数落在 `stage-ui`（及渲染包）。
不改包源码时：端壳挂载 + 从约定 `exports` import。挂载细节属**端壳后置**，见下文第 1 节短链。

## 能力

| 包 | 满足什么 |
|----|----------|
| `stage-ui` | **主体**：聊天 / 角色 / Provider / Hearing 等业务状态与组件 |
| `stage-layouts` | 页壳组件：Header、ChatArea、背景、布局（被端壳页面引用） |
| `stage-pages` | 共享设置（与部分 devtools）路由页；**不是** Web 舞台首页 |

`stage-shared`：跨端小工具（超时、auth 辅助等），不放业务 store。

## 查阅

| 要找 | 去 |
|------|-----|
| 任务→文件 | [任务速查](./任务速查.md)（舞台 / 设置段） |
| 端到包 | [最短调用链](./最短调用链.md) · 链 A（聊天）· A′（云同步）· 链 C（路由） |

## 真源（按频率）

| 目录 | npm | 依赖数 | 触及文件 | 入口 |
|------|-----|--------|----------|------|
| `stage-ui` | `@proj-airi/stage-ui` | 8 | 286 | 多入口 `exports`（components / stores / composables…） |
| `stage-shared` | `@proj-airi/stage-shared` | 11 | 176 | `src/index.ts` |
| `stage-layouts` | `@proj-airi/stage-layouts` | 4 | 24 | `layouts/`、`components/Layouts/` |
| `stage-pages` | `@proj-airi/stage-pages` | 2 | 21 | `pages/`（进路由） |

## 怎么用（不改包源码）

### 1. 端壳如何挂上 pages / layouts（后置摘要）

架构课已讲：本端 pages ≠ `stage-pages`；Web 首页只在本端。
端壳装配短链（Web 为例；桌宠看 `electron.vite.config`）：

```text
VueRouter({ routesFolder: [本端 pages, stage-pages] })
Layouts({ layoutsDirs: [stage-layouts] })
  → auto-routes + generated-layouts
main：setupLayouts(routes) → createRouter
```

完整链 → [网页端/启动与配置](../多端应用/网页端/启动与配置.md)「路由装配」（端壳课后读）。
新增共享设置页 → `stage-pages`；仅一端页 → 对应 `apps/.../pages`。

### 2. 在页面里用布局组件

```ts
import Header from '@proj-airi/stage-layouts/components/Layouts/Header.vue'
import InteractiveArea from '@proj-airi/stage-layouts/components/Layouts/InteractiveArea.vue'

import { useBackgroundStore } from '@proj-airi/stage-layouts/stores/background'
```

首页拼装可参考 `apps/stage-web/src/pages/index.vue`。

### 3. 用 stage-ui 的业务能力

按子路径 import（不假设只有一个桶导出）：

```ts
import { useChatOrchestratorStore } from '@proj-airi/stage-ui/stores/chat'
import { useChatSessionStore } from '@proj-airi/stage-ui/stores/chat/session-store'
import { useProvidersStore } from '@proj-airi/stage-ui/stores/providers'
```

发消息整链、路由挂载见上方「查阅」。

完整 `exports` 见 `packages/stage-ui/package.json`。常见面：

| 需求 | 从哪进 |
|------|--------|
| Provider / 模型 | `stores/providers`、`stores/settings` |
| 聊天编排 | `stores/chat`（`useChatOrchestratorStore`） |
| 会话 | `stores/chat/session-store` |
| 角色 / 展示模型 | `stores/character`、`stores/display-models` |
| 场景壳 | `components/scenes` |
| VAD worker | `workers/vad` |

### 4. stage-shared

跨端小工具（auth 辅助、快捷键、Godot、WebGPU 等）。端或 `stage-ui` 会依赖它；新增业务 store 不放入 shared。

**无响应超时**（`src/request-timeout.ts` → `fetchWithResponseTimeout`）：

| 常数 | 值 | 用途 |
|------|-----|------|
| `DEFAULT_RESPONSE_TIMEOUT_MS` | 15s | 等**响应头**；`auth-fetch` / auth-client 等 |
| `GENERATION_RESPONSE_TIMEOUT_MS` | 75s | Official 生成（聊天 / speech / transcription）；API 上游可试约 60s |

超时抛 `TimeoutError`；流式 body 可在头到达后继续。上传中的半双工可用 `startAfter` 推迟计时。消费方：`libs/auth-fetch.ts` · Official `providers/official/shared.ts`。

## 演示入口

| 方式 | 入口 |
|------|------|
| 整端 | https://airi.moeru.ai · 本地 `pnpm dev:web` / `pnpm dev:tamagotchi` |
| 组件故事 | https://airi.moeru.ai/ui/#/ · `pnpm dev:ui` |
| 包概述（慎用示例） | [Mintlify stage-ui](https://moeru-ai-airi.mintlify.app/api/packages/stage-ui) |

pages/layouts **没有**独立故事站：在完整端上点设置路由最直观。

## 跟读

1. `apps/stage-web/vite.config.ts` 的 `routesFolder` / `layoutsDirs`
2. `packages/stage-ui/package.json` → `exports`
3. `stage-ui/src/stores/modules/` 与 `stores/providers/`
4. 对照一端 `pages/settings` 与 `stage-pages` 同名路径

## 命令

```bash
pnpm dev:web
pnpm dev:ui
pnpm -F @proj-airi/stage-ui typecheck
```

## 现状

| 包 | 状态 |
|----|------|
| 四者 | 已实现；三端（及鉴权 UI）主路径 |

## 边界

| 是 | 不是 |
|----|------|
| 挂载与 import 用法 | 渲染实现（`stage-ui-*`） |
| pages/layouts 被 apps 消费 | stage-ui **不能**依赖 pages/layouts |
| Histoire 里的业务组件 | 完整聊天闭环仍要起端 + Provider |
