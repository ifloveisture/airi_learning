# core-character 契约

本篇说明 `@proj-airi/core-character` 的形象引用契约。读完可了解稳定字段与各格式 config 落在哪；它不是对话编排核，也不跑 TTS / 口型 / 切段。

> **主体配套 · 包图。** 前置：[角色卡片](../角色对话/角色卡片.md) · [展示模型](../舞台呈现/展示模型.md)。
> `@proj-airi/core-character` = 形象引用契约（类型 + 稳定字段）。**不是**对话编排核，也不跑 TTS / 口型 / 切段。

## 能力

| 能力 | 门槛 / 旁路 | 关掉怎样 |
|------|-------------|----------|
| `AvatarModelType` + 引用字段 | 卡扩展门槛 | 形象挂不上卡 |
| 各格式 `config` | Live2D 有专型；VRM/MMD/Spine 现多为占位 | 见舞台域 |

## 结构

```text
core-character 定「引用长什么样」
stage-ui-live2d 等定「该类型 config」
airi-card store 读写 avatarModels
```

## 入口

| 改动 | 入口 |
|---------|--------|
| 稳定字段 | `packages/core-character/src/avatar-model.ts` |
| Live2D config | `stage-ui-live2d/.../avatar-model.ts` |
| 工厂 / 卡扩展 | `stage-ui/.../avatar-model.ts` · `airiCard.ts` · `airi-card` store |

## 跟读

1. 包 README
2. `createAvatarModelReference`
3. 卡上 `AiriExtension.avatarModels` 读写
