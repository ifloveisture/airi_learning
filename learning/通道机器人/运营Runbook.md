# 运营 Runbook

本篇是把 Discord Channel 桥跑到「能收消息并进 Stage」的检查清单。读完可了解 Hub、discord-bot、Stage 模块的联调顺序和常见失败。

> **旁路。** 前置：[Discord竖切](./Discord竖切.md)。
> 把 Discord Channel 桥跑到「能收消息并进 Stage」的检查清单。

## 能力

| 能力 | 门槛 / 旁路 | 关掉怎样 |
|------|-------------|----------|
| Hub + bot + Stage 联调 | 可启用 | 无法验证桥 |

## 结构

```text
Hub（桌宠内嵌或 pnpm dev:server）
  → discord-bot announce
  → Stage 模块开 → Discord 发消息 → Stage 有输入/回复
```

## 入口

排障时打开：`integrations/discord-bot/` · [Channel事件速查](./Channel事件速查.md) · [Discord竖切](./Discord竖切.md)。

## 步骤

1. 起 Hub，确认 WS
2. `pnpm -F @proj-airi/discord-bot start`（以 scripts 为准）
3. 日志看 announce / 握手
4. Stage 开模块
5. Discord 测频道发消息

## 常见失败

| 现象 | 先查 |
|------|------|
| 连不上 | Hub URL/端口；误连云端 API |
| 握手无业务 | 事件名版本；模块未启用 |

## 跟读

按步骤跑通一次；失败对上表。
