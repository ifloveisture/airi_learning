# MAGIC 与触控

> 对照：`v0.16.0`。Live2D 动势驱动与舞台触控；模型加载仍见 [Live2D与VRM](./Live2D与VRM.md)。

## 定位

在 Live2D 主路径上，**MAGIC** 负责姿态 / 视线 / 说话混合等动势；用户点击、摸头等触控会驱动姿态，而不是只播固定 motion 文件。

## 真源

| 层 | 路径 |
|----|------|
| MAGIC 核心 | `packages/motion-driver-magic` |
| Live2D 桥 | `packages/model-driver-magic-live2d`（`Pose` · `neutralPose` · `poseAxes`） |
| 场景开关 | `stage-ui-live2d`：`Live2DMotionDriver = 'magic' \| 'universal'` |
| 运动控制 | `stage-ui-live2d/src/stores/motion-control.ts` |
| 焦点 / 弹簧 | `composables/live2d/focus-bias.ts` · `motion-control-spring.ts` |
| 场景挂载 | `components/scenes/Live2D.vue`（`magicMotionEnabled`、eye tracking） |
| 触控 / pat | `composables/live2d/motion-manager.ts`（pat 等叠加姿态；注释写清加法而非覆盖） |

Beat Sync 等仍可与 MAGIC 同钟，细则跟 motion-manager / beat-sync。

## 跟读

1. `Live2D.vue`：何时 `live2dMotionDriver === 'magic'`
2. `motion-control.ts`：`setPose` / `release` 与广播
3. `model-driver-magic-live2d` 的 Pose 形状
4. motion-manager 里 pat / 触控如何叠参数
5. （可选）说话时 blend 到 speaking profile（以现码 / i18n 开关为准）

## 现状

| 项 | 状态 |
|----|------|
| MAGIC 驱动 Live2D | **已实现**（可选 driver） |
| 焦点 / 光标向 | **已实现**（与 eye tracking 设置相关） |
| tap / head-pat 类触控 | **已实现**（Live2D 侧） |

## 边界

- **不是** VRM/Three 主口型路径。
- **不是** MediaPipe 动捕 → [视觉动捕](./视觉动捕.md)。
- **不是** 展示模型文件格式枚举 → [展示模型](./展示模型.md)。
