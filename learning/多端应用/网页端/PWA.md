# PWA（Web）

本篇说明 Web 端 Service Worker 与更新提示。读完可了解 PWA 旁路落在哪。本页不写完整离线产品设计。

> **端壳旁路（薄）。** 前置：[启动与配置](./启动与配置.md)。
> Service Worker / 更新提示。不写完整离线产品设计。

## 能力

| 能力 | 门槛 / 旁路 | 关掉怎样 |
|------|-------------|----------|
| 可更新时提示刷新，含下载进度 | 旁路 | 不挡首屏；无更新提示 |
| HF Space 目标不注册更新流 | 已实现 | — |

## 结构

```text
registerSW →（可）检查新构建 → onNeedRefresh → toast → 用户确认 updateSW()
```

本页**不**承诺离线可玩全套 Stage。Pocket 另有 `modules/pwa.ts`，主叙事是 Capacitor。

## 入口

| 改动 | 入口 |
|---------|--------|
| 更新提示逻辑 | `apps/stage-web/src/stores/pwa.ts` |
| SW 注册 | `src/modules/pwa.ts` |
| Vite PWA 插件 | `vite.config.ts` PWA 段 |
| Toast UI | `stage-ui` `ToasterPWAUpdateReady` |

挂载：`App.vue` 启动时触达 `usePWAStore()`。

## 行为要点（L1）

| 条件 | 行为 |
|------|------|
| `VITE_APP_TARGET_HUGGINGFACE_SPACE` | **不**注册 PWA 更新流 |
| SSR | store 直接 return |

## 跟读

1. `stores/pwa.ts`
2. `vite.config.ts` PWA 键
3. 用 preview / 部署环境验更新提示（dev 难完整验 SW）
