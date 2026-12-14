# Eventa 与 injeca

> **工程旁路。** 先修：[桌宠宿主](../多端应用/桌宠端/桌宠宿主.md)。
> 桌宠 main：**injeca** 装配服务图；**Eventa** 定义跨进程 RPC/事件。两条正交。库细节 → `.agents/skills/eventa`。

## 能力

| 能力 | 门槛 / 旁路 | 关掉怎样 |
|------|-------------|----------|
| injeca 构造 main 服务图 | 桌宠门槛 | 主进程起不来 |
| Eventa invoke / 事件契约 | 桌宠 IPC 门槛 | 无类型化跨进程面 |
| Web 主路径 | 旁路 | Web 无 injeca main 图 |

## 先建立心智

```text
injeca = 构造顺序与依赖（不管 Pinia 业务）
Eventa = 契约与传输（不管 Channel server-sdk 协议）
```

## 改功能从哪进

| 你想改… | 先打开 |
|---------|--------|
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
3. 勿与 Channel Hub WS 混成一条「桌宠框架」
