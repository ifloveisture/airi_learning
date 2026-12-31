# Provider 分层

本篇说明运行时中立的 `provider-inference` 与产品注册表 `stage-ui/libs/providers` 如何分层。读完可了解协议、厂商条目和运行时实例各落在哪。

> **主体配套 · 包图。** 前置：[模型提供商](../角色对话/模型提供商.md)。
> 对照：`v0.17.2`。分清 **`provider-inference`**（运行时中立）与 **`stage-ui/libs/providers`**（产品注册表）。

## 能力

| 层 | 满足什么 |
|----|----------|
| `provider-inference` | GenerationProvider / 协议选项 / 部分本地 STT·TTS 辅助 |
| `stage-ui/libs/providers` | defineProvider、设置里出现哪家、onboarding 字段 |
| `stores/providers` | 凭证、实例 cache、`getProviderInstance` |

## 结构

```text
设置选 activeProvider
  → getProviderInstance
  → metadata.createProvider（libs/providers）
  → GenerationProvider（inference）
```

## 入口

| 改动 | 入口 |
|---------|--------|
| 协议 / 请求形状 | `packages/provider-inference` |
| 设置里厂商条目 | `libs/providers/providers/` |
| 运行时装配 | `stores/providers/provider.ts` |

## 跟读

1. [模型提供商](../角色对话/模型提供商.md) 产品门面
2. `libs/providers/providers/index.ts`
3. `getGenerationProvider` 装配
