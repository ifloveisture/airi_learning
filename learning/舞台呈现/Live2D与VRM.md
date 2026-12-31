# Live2D 与 VRM

本篇说明 Live2D 与 VRM 两大主路径形象画在哪个包。读完可了解渲染包分工，以及何时挂哪套场景仍由 `stage-ui` 的 `Stage.vue` 决定。

> **主体教材（形象舞台）。** 前置：[场景组装](./场景组装.md)。

## 能力

| 能力 | 门槛 / 旁路 | 关掉怎样 |
|------|-------------|----------|
| Live2D 画布 / zip 加载 / 动作 | 门槛（主路径之一） | 可改用 VRM 或 disabled |
| VRM / Three 场景 | 门槛（主路径之一） | 可改用 Live2D 或 disabled |
| Spine / MMD | 可启用（实验） | 不影响两大主路径 |
| 口型接到播放 | 已实现 | 嘴不跟；形象仍可显示 |
| Live2D 跟随平滑 / 头眼动作 | 已实现 | 光标跟随偏快或偏硬 |

## 结构

| 改动 | 入口包 |
|----------|----------|
| Live2D 画布 / zip / 动作 | `packages/stage-ui-live2d` |
| VRM / Three 场景 | `packages/stage-ui-three` |
| 何时挂哪套场景 | `stage-ui` 的 `Stage.vue` + `stage-model`（**不在**渲染包里开网页） |
| 口型公式 / 阈值 | [口型驱动](../算法主线/口型驱动.md)（后置）；渲染侧接法见下 |

依赖方向（硬约束）：渲染包依赖 `stage-shared` / `ui`，**不**反向依赖 `stage-ui` 业务编排。

## 包与核心导出（L1）

| 包 | 入口 | 核心 |
|----|------|------|
| `@proj-airi/stage-ui-live2d` | `packages/stage-ui-live2d/src/index.ts` | `Live2DScene`、`Live2DCanvas`、`Live2DModel`；zip/OPFS loaders |
| `@proj-airi/stage-ui-three` | `packages/stage-ui-three/src/index.ts` | `ThreeScene`；`VRMModel.vue`；`useModelStore` |
| `@proj-airi/stage-ui-mmd` / `spine` | 各包 | 实验场景 |

技术底座：Live2D → Pixi + `pixi-live2d-display`；VRM → Three.js + `@pixiv/three-vrm` + TresJS。

## 入口

| 改动 | 入口 |
|---------|--------|
| Live2D 场景组件 / loader | `stage-ui-live2d/src`（先看 `index.ts` 导出） |
| VRM 模型组件 | `stage-ui-three/.../Model/VRMModel.vue` |
| 首页如何出现角色 | [场景组装](./场景组装.md) → 端 `pages/index`（端壳后置） |
| 触控 / MAGIC 动势 | [MAGIC与触控](./MAGIC与触控.md) |
| 跟随平滑 / 头眼幅度 | `stage-ui-live2d` 的 `live2d.focus-smoothing` 等；设置 Animation |
| 口型接法 | Live2D：`@proj-airi/model-driver-lipsync`；VRM：`stage-ui-three/.../lip-sync.ts` |

## 口型（渲染侧指针）

| 方向 | 路径 |
|------|------|
| Live2D | `model-driver-lipsync`；Stage 可 `createLive2DLipSync` |
| VRM / MMD | 各渲染包内 `lip-sync.ts` |

总览 → [视觉动捕](./视觉动捕.md)；公式 → [口型驱动](../算法主线/口型驱动.md)。

## 跟读

1. 对应包 `src/index.ts`
2. 对照 [场景组装](./场景组装.md) 的分支表
3. `pnpm dev:web` 换 Live2D / VRM 各看一次
4. 需要口型 / 动捕再读 [视觉动捕](./视觉动捕.md)
