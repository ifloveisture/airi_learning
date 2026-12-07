# Provider 分层

> 对照：`v0.16.0`。分清 **`provider-inference`**（运行时中立定义）与 **`stage-ui/libs/providers`**（产品注册表）。

## 定位

改「某厂怎么请求 / 协议选项」时先看 inference 包；改「设置里出现哪家、凭证字段、onboarding」时看 stage-ui 注册表。
产品入口仍是 `stores/providers.ts` 的 `getProviderInstance`。

## 两层对照

| 层 | 包 / 路径 | 职责 |
|----|-----------|------|
| 运行时中立 | `@proj-airi/provider-inference` · `packages/provider-inference` | `GenerationProvider` / `GenerationRequest`、协议选项、部分本地 STT/TTS 辅助、Sherpaw 模型表 |
| 产品定义 | `packages/stage-ui/src/libs/providers/` | `defineProvider`、厂商 side-effect 注册、`listProviders`、校验与 onboarding 字段 |
| Pinia 运行时 | `stores/providers.ts` · `stores/providers/provider.ts` | 凭证、实例 cache、`getGenerationProvider` / `withReasoning` 等对 inference 的装配 |

```text
设置 / consciousness 选 activeProvider
  → getProviderInstance(id)          stage-ui stores
       → metadata.createProvider()   libs/providers 定义
            → GenerationProvider     provider-inference 类型与协议
```

## 真源（跟读锚点）

| 项 | 路径 |
|----|------|
| inference 导出 | `packages/provider-inference`（`package.json` exports） |
| stage-ui 类型桥 | `libs/providers/types.ts`（从 inference 再导出 / 扩展） |
| 官方厂定义 | `libs/providers/providers/official/` |
| 注册总表 | `libs/providers/providers/index.ts` |
| store 装配 | `stores/providers/provider.ts`（`getGenerationProvider`） |

## 跟读

1. `provider-inference` 的 `GenerationProvider` / `openAIProtocols` 一类导出
2. `libs/providers/types.ts`：产品定义如何叠在 core 类型上
3. `providers/index.ts`：注册了哪些厂
4. `stores/providers/provider.ts`：如何 `getGenerationProvider`
5. 回 [模型提供商](../角色对话/模型提供商.md) 看意识模块与 Official 默认

## 现状

| 项 | 状态 |
|----|------|
| 双层分工 | **已实现** |
| 产品注册入口 | **stage-ui `libs/providers`** |

## 边界

| 是 | 不是 |
|----|------|
| 推理协议与产品注册分层 | 云端 Flux 扣费实现 |
| `provider-inference` 类型 | Auth / OIDC |
| stage-ui 设置字段 | Channel bot 模型 |
