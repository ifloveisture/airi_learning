# core-character 契约

## 定位

`@proj-airi/core-character` 提供**角色定义可挂载的形象引用契约**（类型 + 稳定字段）。
它不是对话编排核，也不跑 TTS / 口型 / 切段。

## 真源

| 项 | 路径 |
|----|------|
| 包入口 | `packages/core-character/src/index.ts` → 再导出 `avatar-model` |
| 核心契约 | `packages/core-character/src/avatar-model.ts` |
| 包说明 | `packages/core-character/README.md` |
| Live2D `config` | `packages/stage-ui-live2d/src/types/avatar-model.ts` |
| Character 联合类型 | `packages/stage-ui/src/types/avatar-model.ts` |
| 工厂 | `packages/stage-ui/src/services/avatar-model.ts`（`createAvatarModelReference`） |
| 卡扩展挂载 | `packages/stage-ui/src/types/airiCard.ts`（`AiriExtension.avatarModels`） |
| 读写 | `packages/stage-ui/src/stores/modules/airi-card.ts` |

## 契约参数

### `AvatarModelType`（`avatarModelTypes`）

| 值 | 含义 | 今日 `config` 谁定 |
|----|------|-------------------|
| `live2d` | Live2D | `stage-ui-live2d`：`Live2DAvatarModelConfig` |
| `vrm` | VRM | Stage：`Record<string, never>` 占位 |
| `mmd` | MMD（PMX/PMD） | 同上占位 |
| `spine` | Spine | 同上占位 |
| `tachie` | 立绘 zip | 同上占位 |

### `AvatarModelReference<TType, TConfig>`

| 字段 | 类型 | 含义 |
|------|------|------|
| `id` | `string` | 角色内稳定 id（工厂用 `nanoid()`） |
| `displayModelId` | `string` | 指向展示模型库资源 |
| `type` | `AvatarModelType` | 选定配置族；**创建后不可改成另一 type** |
| `config` | `TConfig` | 该 type 专有配置；编辑器可换内容，不可换 type |

### Live2D `config`（`Live2DAvatarModelConfig`）

| 字段 | 类型 | 含义 |
|------|------|------|
| `controls.disabledExpressions` | `string[]` | 禁止的表情名（精确匹配） |
| `controls.disabledMotions` | `string[]` | 禁止的动作文件名（精确匹配） |

新建 Live2D 引用时工厂默认：`disabledExpressions` / `disabledMotions` 皆 `[]`。

### 卡上挂载（`AiriExtension`，非本包字段，但消费本契约）

| 字段 | 含义 |
|------|------|
| `avatarModels` | `CharacterAvatarModelReference[]` |
| `defaultAvatarModelId` | 激活角色时选用的引用 `id` |

`CharacterAvatarModelReference` = Live2D 引用 ∪ 其余四型的空 config 引用。

### `DisplayModelFormat` → `type`（工厂）

| `DisplayModelFormat` | `type` |
|----------------------|--------|
| `Live2dZip` · `Live2dDirectory` | `live2d` |
| `VRM` | `vrm` |
| `SpineZip` | `spine` |
| `TachieZip` | `tachie` |
| `PMXDirectory` · `PMXZip` · `PMD` | `mmd` |

## 跟读

1. `core-character` `avatar-model.ts`：四字段 + type 表
2. `stage-ui-live2d` `types/avatar-model.ts`：Live2D controls
3. `stage-ui` `types/avatar-model.ts`：联合类型
4. `services/avatar-model.ts`：format → type → 默认 config
5. `airi-card.ts`：`avatarModels` 增删、默认项、Live2D policy 更新

## 现状

| 项 | 状态 |
|----|------|
| 共享引用契约 | **已实现** |
| Live2D controls 编辑 / 持久化 | **已实现**（卡扩展） |
| VRM/MMD/Spine/tachie 专有 config | **占位**（空对象） |
| 角色表现运行时（切段 / 情绪 / TTS 管线） | **不在本包**；见链 E（`pipelines-audio` + speech） |

## 边界

| 是 | 不是 |
|----|------|
| 角色→展示模型的类型契约 | `core-agent` 对话编排 |
| Live2D 禁用表配置形状 | Cubism / Three 渲染实现 |
| 卡扩展里的引用列表 | 展示模型文件存储本身（display-models） |
