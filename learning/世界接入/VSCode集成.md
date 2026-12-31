# VS Code 集成

本篇说明 IDE 如何把编辑上下文推给 AIRI Channel。读完可了解主路径跟 `vscode-airi`，`airi-plugin-vscode` 是未实现缺口。这不是云端 Auth/API。

> **旁路。** 前置：[模块通道](../插件扩展/模块通道.md)。
> IDE 推编辑上下文给 AIRI Channel，**不是**云端 Auth/API。

## 能力

| 包 | 状态 | 角色 |
|----|------|------|
| `vscode-airi` | **可启用**（preview） | sdk 连 Hub，推 `context:update` |
| `airi-plugin-vscode` | **未实现（代码缺口）** | Host 占位；`activate` 仅 TODO |

**主路径只跟 `vscode-airi`。**

## 结构

```text
vscode-airi → server-sdk → Hub :6121
  → context:update（ReplaceSelf）→ Stage context-bridge
```

Hub：桌宠 channel-server 或 `pnpm dev:server`。**不是** api-server。

## 入口

| 改动 | 入口 |
|------|------|
| 推送 / 连接 | `integrations/vscode/vscode-airi/src/airi.ts` |
| 采集内容 | `context-collector.ts` |
| 确认缺口 | `airi-plugin-vscode/src/index.ts`（空 activate 后离开） |

触发：存盘、切编辑器、周期轮询（默认约 3000ms）。配置：`airi-vscode.enabled` · `contextLines` · `sendInterval`。

```bash
pnpm -F vscode-airi build
# VS Code Load Unpacked + 起 Channel Hub
```

## 跟读

1. 分清两包状态
2. `airi.ts`
3. 模块通道里的 `context:update`
