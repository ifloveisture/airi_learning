# VS Code 集成

> IDE 把编辑上下文推给 AIRI Channel，不是云端 Auth/API。  
> 状态用语：[本库用法](../本库用法.md)。总索引：[游戏与操控](./游戏与操控.md)。

## 两个包（别混）

| 包 | 路径 | 状态 | 角色 |
|----|------|------|------|
| `vscode-airi` | `integrations/vscode/vscode-airi` | **可启用**（preview） | VS Code 扩展：sdk 连 Hub，推 `context:update` |
| `airi-plugin-vscode` | `integrations/vscode/airi-plugin-vscode` | **未实现（代码缺口）** | 宿主侧 Host 插件位；`activate` / `deactivate` 仅 TODO |

**学习主路径只跟 `vscode-airi`。** `airi-plugin-vscode` 不是半成品可配面，是未落实的占位。

### `airi-plugin-vscode` 定义

| 是 | 不是 |
|----|------|
| 仓内 Host 插件目录占位 | 已实现的 AIRI↔VS Code 宿主桥 |
| 代码缺口（空 `activate`） | 「进行中、差一点就能用」 |
| README 意向描述 | 可跟读的运行时逻辑 |

## 连接方式（`vscode-airi`）

```text
VS Code 扩展 (vscode-airi)
  → @proj-airi/server-sdk Client
  → ws://localhost:6121/ws   # 默认；桌宠 Channel Hub 或 pnpm dev:server
  → 客户端名例：proj-airi:plugin-vscode
  → context:update（ReplaceSelf）
  → Stage context-bridge → 可进聊天编排
```

Hub：桌宠 `main/services/airi/channel-server`（端口 `SERVER_CHANNEL_PORT` 或 **6121**），或 `pnpm dev:server`。
**不是** `pnpm -F @proj-airi/api-server dev`。

## 推什么

| 项 | 事实 |
|----|------|
| 触发 | 存盘、切编辑器、周期轮询（`sendInterval`，默认约 3000ms） |
| 内容 | 可读文本：路径 / 文件名 / 光标行 / 前后文（`ContextCollector`） |
| 策略 | `ContextUpdateStrategy.ReplaceSelf` |
| 配置 | `airi-vscode.enabled` · `contextLines` · `sendInterval` |

源码：`integrations/vscode/vscode-airi/src/airi.ts` · `context-collector.ts`。

## 本地怎么跑

```bash
pnpm -F vscode-airi build    # 或 dev = tsdown --watch
# VS Code：从扩展输出目录 Load Unpacked
# 同时起 Channel Hub：桌宠 或 pnpm dev:server
```

## 跟读

1. 本页分清两包状态
2. `vscode-airi/src/airi.ts`
3. [模块通道](../插件扩展/模块通道.md) 的 `context:update`
4. （可选）`airi-plugin-vscode/src/index.ts`：确认仍是未实现后离开
5. （可选）对照 Discord 桥 → [Discord竖切](../通道机器人/Discord竖切.md)

## 边界

| 是 | 不是 |
|----|------|
| `vscode-airi` 推编辑上下文 | 云端 Auth / 计费 |
| Channel Hub 本机 WS | 把 `airi-plugin-vscode` 当已交付 Host 插件 |
