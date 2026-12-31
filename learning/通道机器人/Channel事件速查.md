# Channel 事件速查（Bot）

本篇列出 Bot 经 Hub 进 Stage 的握手与 input/output 事件。读完可了解 Stage 消费点、桌面 Hub 路径，以及哪些服务走 Channel。模块 Channel 与云端 Auth/API 不是同一条栈。

> **旁路。** 前置主体；模块通道详解 → [模块通道](../插件扩展/模块通道.md)。
> **模块 Channel ≠ 云端 Auth/API。** Hub：`pnpm dev:server` 或桌宠内嵌（常见 `ws://localhost:6121/ws`）。

## 能力

| 能力 | 门槛 / 旁路 | 关掉怎样 |
|------|-------------|----------|
| Bot 经 Hub 进 Stage `ingest` | Channel 样本门槛 | 外消息进不了聊天 |
| 独立 Agent（TG/Satori） | **不走**本表 | 见 [独立Agent](../独立Agent/) |

## 结构

```text
Bot Client → announce → ready
  send input:text* → Hub → Stage context-bridge → 编排
  Stage output:gen-ai:chat:* → Hub → Bot 回平台
```

## 入口

| 改动 | 入口 |
|------|------|
| Stage 消费 / 回写 | `context-bridge.ts` · `channel-server.ts` |
| 配置下发 | `configurator.ts`（`ui:configure`） |
| 桌面 Hub | `stage-tamagotchi/.../channel-server/` |
| Discord 样本 | [Discord竖切](./Discord竖切.md) |

## 事件名

| 阶段 | 事件 |
|------|------|
| 握手 | `module:authenticate*` · `extension:module:announce*` |
| 配置 | `ui:configure` → `module:configure` |
| 入 | `input:text` / `input:text:voice` / `input:voice` |
| 出 | `output:gen-ai:chat:message` 等 |
| 消费注册 | `module:consumer:register` / `unregister` |

## 谁走 Channel

| 服务 | Channel |
|------|---------|
| discord-bot | **是**（首选） |
| telegram / satori | **否** |
| twitter 余量 | 可选；产品设置已撤 |

## 跟读

1. 本表事件名
2. `context-bridge`：`input:text` → ingest
3. Discord 竖切实跑
