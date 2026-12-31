# Spine 与 MMD

本篇说明相对 Live2D/VRM 的可启用展示路径。读完可了解 Spine Zip 进入 `stage-ui-spine`、PMX/PMD 进入 `stage-ui-mmd`。

> **主体旁路（实验）。** 前置：[展示模型](./展示模型.md) · [场景组装](./场景组装.md)。
> 相对 Live2D/VRM 的可启用展示路径：Spine Zip → `stage-ui-spine`；PMX/PMD → `stage-ui-mmd`。

## 能力

| 能力 | 门槛 / 旁路 | 关掉怎样 |
|------|-------------|----------|
| Spine / PMX / PMD 导入并挂场景 | 可启用（实验） | 主路径仍用 Live2D + VRM |
| format → renderer 自动映射 | 已实现 | — |

## 结构

```text
display-models format（spine-zip / pmx-* / pmd）
  → resolveBuiltInStageModelRenderer
  → Stage.vue 挂 SpineScene / MMDScene
```

同一时间一种 renderer。Godot 是独立 sidecar，不走本页包。
口型/动捕覆盖弱于主路径，不默认全功能。

## 入口

| 改动 | 入口 |
|---------|--------|
| Spine 场景 | `packages/stage-ui-spine` |
| MMD 场景 | `packages/stage-ui-mmd` |
| format → renderer | `stores/settings/stage-model.ts` |
| 挂载分支 | `components/scenes/Stage.vue` |
| 模型库枚举 | `stores/display-models.ts` |

## 跟读

1. `DisplayModelFormat` 里 Spine / PMX / PMD
2. `resolveBuiltInStageModelRenderer`
3. `Stage.vue` 分支
4. 对应包 `src/index.ts`；设置里导入试一次

## 现状

可启用 / 实验体验；主推仍是 Live2D + VRM。
