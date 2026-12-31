# Eventa 与 injeca

本篇说明桌宠 main 里 injeca 装配服务图、Eventa 定义跨进程 RPC/事件。读完可了解两条正交，以及 provide / 契约 / handler 的入口。库细节见 `.agents/skills/eventa`。

> **工程旁路。** 前置：[桌宠宿主](../多端应用/桌宠端/桌宠宿主.md)。
> 桌宠 main：**injeca** 装配服务图；**Eventa** 定义跨进程 RPC/事件。两条正交。库细节 → `.agents/skills/eventa`。

## 能力

| 能力 | 门槛 / 旁路 | 关掉怎样 |
|------|-------------|----------|
| injeca 构造 main 服务图 | 桌宠门槛 | 主进程起不来 |
| Eventa invoke / 事件契约 | 桌宠 IPC 门槛 | 无类型化跨进程面 |
| Web 主路径 | 旁路 | Web 无 injeca main 图 |

## 结构

```text
injeca = 构造顺序与依赖（不管 Pinia 业务）
Eventa = 契约与传输（不管 Channel server-sdk 协议）
```

## 入口

| 改动 | 入口 |
|------|------|
| provide / start | `main/index.ts` |
| 契约名 | `shared/eventa/` |
| handler | main 某服务 `defineInvokeHandler` |
| 渲染 invoke | electron renderer adapters |

### 短链

```text
injeca.provide → injeca.start → config / channel / plugin-host / windows
defineInvokeEventa → defineInvokeHandler → renderer invoke 同名
```

## 跟读

1. `main/index.ts` provide 列表
2. 任选一条 `shared/eventa` 契约跟到 handler
3. 不与 Channel Hub WS 混成一条「桌宠框架」
