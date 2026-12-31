# Godot 旁路

本篇说明桌宠可选的渲染 sidecar。读完可了解它只换画布，不换聊天、Agent 和主 IPC；Web / Pocket 不走此进程。

> **主体旁路（桌宠实验）。** 前置：[场景组装](./场景组装.md)。
> 桌宠可选**渲染 sidecar**：只换画布，不换聊天 / Agent / 主 IPC。
> Web / Pocket 不走此进程。主路径仍见 [Live2D与VRM](./Live2D与VRM.md)。

## 能力

| 能力 | 门槛 / 旁路 | 关掉怎样 |
|------|-------------|----------|
| Godot 进程画 3D 场景 | 旁路（实验） | `restoreBuiltInStageModelRenderer` 回 Vue 场景 |
| WS 与 Electron 交换 scene/view | 旁路 | — |

## 结构

```text
设置开启 Godot
  → electronGodotStageStart
  → stageModelRenderer = 'godot'
  → Stage.vue 实验占位（不再挂 Vue Live2D/VRM 主画布）
  → 可选 VRM 字节 → WS host.scene.apply
停止 / 出错 → 恢复内置 renderer
```

| | Vue Live2D/VRM | Godot |
|--|----------------|-------|
| 职责 | 默认渲染主路径 | 旁路 3D 画布 |
| 编排 / 聊天 / TTS | stage-ui | **不**拥有 |

## 入口

| 改动 | 入口 |
|---------|--------|
| Electron 生命周期 / WS | `apps/stage-tamagotchi/.../godot-stage` |
| 载荷契约 | `packages/stage-shared/src/godot-stage/` |
| Renderer 开关 | `stage-model.ts` · `Stage.vue` |
| Godot 工程（C#） | `engines/stage-tamagotchi-godot` |
| UI | `model-settings/godot.vue` |

## 进程摘要（L1）

`createGodotStageManager().start()`：本机 H3 WS（`127.0.0.1` + token）→ Dev 用 `GODOT4` 指引擎，安装包跑 `resources/godot-stage` → Godot `StageBridge` 交换 `{ type, payload }`。

| 方向 | 类型例 |
|------|--------|
| Godot → Electron | `stage.ready` · `scene.applied` · `stage.fatal` |
| Electron → Godot | `host.scene.apply` · `host.view.patch` · `host.shutdown` |

环境：`GODOT4`（Dev 必填）；可选 `GODOT_STAGE_REMOTE_DEBUG` / `AIRI_GODOT_STAGE_DEV_MODE`。

## 跟读

1. 本页「只换画布」边界
2. `godot-stage/index.ts` 启动与 WS
3. `stage-shared/godot-stage` 类型
4. 引擎 `StageBridge` / README
5. 回 [桌宠宿主](../多端应用/桌宠端/桌宠宿主.md)（端壳后置）

引擎内 C# 风格见 skill `stage-tamagotchi-godot-csharp`（仅改该引擎时用）。
