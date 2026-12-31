# Channel 与插件协议

本篇说明本机模块 Channel 与 Extension 协议包。读完可了解 Hub、Client、插件 SDK 和事件类型落在哪；它不是云端账号 API。

> **旁路 · 包图。** 前置：主体课。产品桥样本 → [通道机器人](../通道机器人/)。
> 本机模块 Channel + Extension 协议。**不是**云端账号 API。

## 能力

| 包 | 满足什么 |
|----|----------|
| `server-runtime` | Channel Hub |
| `server-sdk` | `Client` 连 Hub |
| `plugin-sdk` / `plugin-sdk-tamagotchi` | 插件生命周期 / 桌宠叠层 |
| `plugin-protocol` · `extension-protocol` | 事件 / 权限类型 |
| `better-ws` | WS 客户端/服务端辅助 |

## 结构

```text
pnpm dev:server → Hub
  → server-sdk Client announce
  → Stage context-bridge / 插件 kit
```

## 入口

| 改动 | 入口 | 深链 |
|---------|--------|------|
| Hub | `server-runtime` | [模块通道](../插件扩展/模块通道.md) |
| Bot 客户端 | `server-sdk` Client | [Discord竖切](../通道机器人/Discord竖切.md) |
| 插件作者 | `plugin-sdk` | [插件扩展](../插件扩展/) |
| 事件名 | `plugin-protocol` | [Channel事件速查](../通道机器人/Channel事件速查.md) |

## 跟读

1. `pnpm dev:server`
2. 链 B：[最短调用链](./最短调用链.md)
3. Discord 或扩展作者入门
