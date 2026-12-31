# 开源初核与 Stage 对话面

本篇是演进卡。读完可了解为何浏览器 Stage 先长出来，以及业务如何抽到 `stage-ui` / pages / layouts / `core-agent`。本卡不讲现行怎么配、怎么跟读。现行入口见文末。

> **辅轴（演进卡）。** 记录：**为何**浏览器 Stage 先长出来，业务又抽到 `stage-ui` / pages / layouts / `core-agent`。
> **不**讲现行怎么配、怎么跟读。现行入口见文末。

## 定位

- 能力（人话）：开源后的浏览器 Stage（聊天 + 形象 + 设置），以及对话业务核如何从端壳抽到共享包
- 本卡只回答：为何长这样 / 落点怎么迁
- 不讲：现行怎么配置、怎么跟读实现（见文末入口）

## 代码落点变迁

| 阶段 | 目录 / 包 | 说明 |
|------|-----------|------|
| 出现 | `apps/stage-web` | 仓初始化即有 Web Stage；根脚本 `pnpm dev` 默认起网页版（见 `docs/README.zh-CN.md`） |
| 抽业务核 | `packages/stage-ui` | 端壳共用的 store / 组件；例：Live2D 设置从各端收进本包 |
| 抽页 / 布局 | `packages/stage-pages` · `packages/stage-layouts` | 共享设置页与布局；Vite `routesFolder` / `layoutsDirs` 双源合并 |
| 再下沉 | `packages/core-agent` | 纯编排逻辑从 `stage-ui` 抽出；`stage-ui` 留 Vue / Pinia 门面 |
| 删除或弃用 | （无） | 仍主路径 |

路径史（本地 `git log --diff-filter=A`）：

| 包 | 首次出现 | 锚 |
|----|----------|-----|
| `apps/stage-web` | `5b263caf8` / 更早 `init` | `chore: init`（2024-12） |
| `packages/stage-ui` | `acf0d63ae` | PR [#11](https://github.com/moeru-ai/airi/pull/11) |
| `packages/stage-layouts` | `18a765884` | PR [#852](https://github.com/moeru-ai/airi/pull/852) |
| `packages/stage-pages` | `e52efebd6` | `refactor(stage-*): move shared pages to stage-pages package`（2025-10-03；**无挂 PR**） |
| `packages/core-agent` | 见 #1524 | PR [#1524](https://github.com/moeru-ai/airi/pull/1524) |

## Issue / PR 锚

| 类型 | 链接 | 一句要点 |
|------|------|----------|
| 压力 Issue | （无单独压力 Issue） | 动机见落地 PR 正文；不用 DevLog 顶替 |
| 落地 PR | [#11](https://github.com/moeru-ai/airi/pull/11) | 立 `stage-ui` 专包，monorepo 按 `stage-` 前缀收拢 |
| 落地 PR | [#277](https://github.com/moeru-ai/airi/pull/277) | Live2D 设置 / store 从 `stage-web` 与桌宠收进 `stage-ui` |
| 落地 PR | [#852](https://github.com/moeru-ai/airi/pull/852) | 抽出 `stage-layouts`（背景、Header 等壳离开端目录） |
| 路径史 | `e52efebd6` | 共享设置页迁入 `stage-pages`（无 GitHub PR 关联） |
| 落地 PR | [#1524](https://github.com/moeru-ai/airi/pull/1524) | 从 `stage-ui` 抽出零 Vue 的 `core-agent` 运行时 |

## 废弃 / 换栈一句 why

> 未废弃，本卡记生长节点。

PR #1524 动机原文摘要：`stage-ui` 把纯 agent 算法与 Vue / Pinia / 浏览器适配混在一起，难单测、难在 Vue 外复用；故把可抽逻辑下沉到 `core-agent`，端侧保留同名门面。

抽 `stage-pages` / `stage-layouts` 的路径事实：设置页与布局从 `stage-web` / 桌宠目录搬到共享包，两端（后含 Pocket）用同一套路由 / 布局源，端上只留本端独有页。

## 现行跟读入口

| 要什么 | 去 |
|--------|-----|
| 纯网页主课 | [网页端/学习路径](../多端应用/网页端/学习路径.md) |
| 对话 / Provider / 编排 | [角色对话/学习路径](../角色对话/学习路径.md) |
| 现行 monorepo 分层 | [整体架构](../整体架构.md) |
