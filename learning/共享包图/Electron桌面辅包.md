# Electron 桌面辅包

> **端壳 · 包图。** 先修：[桌宠宿主](../多端应用/桌宠端/桌宠宿主.md)。
> IPC 契约、VueUse 风格助手、屏捕、原生 glass。网页上没法演示。

## 能力

| 包 | 满足什么 |
|----|----------|
| `electron-eventa` | Electron 侧 Eventa 契约 / updater |
| `electron-vueuse` | 渲染 invoke / 窗口 composable |
| `electron-screen-capture` | 屏捕 |
| `electron-native-backdrop` | 原生 glass |

## 先建立心智

```text
业务 IPC 名真源：apps/stage-tamagotchi/src/shared/eventa/
辅包 = 通用 Electron 能力；桌宠业务契约在应用 shared
```

## 改功能从哪进

| 你想改… | 先打开 |
|---------|--------|
| 业务事件名 | `stage-tamagotchi/src/shared/eventa/` |
| 渲染 invoke 模式 | `electron-vueuse` |
| glass | `electron-native-backdrop` · 桌宠 `use-window-backdrop` |

## 跟读

1. 任务速查 Electron 段
2. 包 README 示例 invoke
3. 对照桌宠某条 Eventa 业务契约
