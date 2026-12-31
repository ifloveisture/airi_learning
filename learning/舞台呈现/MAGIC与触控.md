# MAGIC 与触控

本篇说明 Live2D 动势驱动与舞台触控。读完可了解 MAGIC、tap / head-pat 落在哪，以及它们与模型加载、端壳窗口、VRM 口型、MediaPipe 动捕的分工。

> **主体教材。** 前置：[Live2D与VRM](./Live2D与VRM.md)。
> 对照：`v0.17.2`。Live2D 动势驱动与舞台触控；模型加载仍见 Live2D 文。
> **不是**端壳窗口；**不是** VRM 主口型；**不是** MediaPipe 动捕。

## 能力

| 能力 | 门槛 / 旁路 | 关掉怎样 |
|------|-------------|----------|
| MAGIC 驱动 Live2D 姿态 / 视线 / 说话混合 | 已实现（可选 driver） | 可退回 `universal` 等驱动 |
| 焦点 / 光标向 | 已实现（与 eye tracking 设置相关） | 眼不跟光标 |
| tap / head-pat 类触控 | 已实现（Live2D 侧） | 无摸头叠加 |

## 结构

在 Live2D 主路径上：

```text
MAGIC 核心（姿态轴）
  → Live2D 桥（Pose）
  → motion-control / Live2D.vue
  → 触控（pat 等）加法叠姿态，不是整段覆盖 motion 文件
```

Beat Sync 等可与 MAGIC 同钟，细则跟 motion-manager。

## 入口

| 改动 | 入口 |
|---------|--------|
| MAGIC 核心 | `packages/motion-driver-magic` |
| Live2D Pose 桥 | `packages/model-driver-magic-live2d` |
| 驱动开关 | `stage-ui-live2d`：`Live2DMotionDriver = 'magic' \| 'universal'` |
| 运动控制 store | `stage-ui-live2d/src/stores/motion-control.ts` |
| 触控叠姿态 | `composables/live2d/motion-manager.ts` |
| 场景挂载 | `components/scenes/Live2D.vue` |

## 门面（L1）

| 层 | 路径 |
|----|------|
| 焦点 / 弹簧 | `focus-bias.ts` · `motion-control-spring.ts` |
| 场景开关 | `magicMotionEnabled`、eye tracking |

## 跟读

1. `Live2D.vue`：何时 `live2dMotionDriver === 'magic'`
2. `motion-control.ts`：`setPose` / `release`
3. `model-driver-magic-live2d` 的 Pose 形状
4. motion-manager 里 pat / 触控如何叠参数

## 边界

- 展示模型文件格式 → [展示模型](./展示模型.md)
- 动捕 / Vision → [视觉动捕](./视觉动捕.md)
