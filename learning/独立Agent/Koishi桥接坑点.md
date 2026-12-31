# Koishi 桥接坑点

本篇说明接 QQ 等平台时，责任主要在 Koishi 一侧，不在 `satori-bot`。读完可了解三截链路各自管什么。安装附录见 Koishi 接入教程。

> **旁路。** 前置：[Satori专章](./Satori专章.md)。
> 接 QQ 等时，**坑主要在 Koishi 一侧**，不在 `satori-bot`。安装附录 → [Koishi接入教程](./Koishi接入教程.md)。

## 能力

| 能力 | 门槛 / 旁路 | 关掉怎样 |
|------|-------------|----------|
| 分清三截责任 | 选型门槛 | 在 Mini-Core 里改 QQ 风控会对错层 |

## 结构

```text
QQ 协议实现 → Koishi 适配器 → server-satori → satori-bot
AIRI 仓几乎不写前两截；bot 假定上游已标准化成 Satori 事件
```

## 入口

| 层 | 谁负责 |
|----|--------|
| QQ 登录 / 风控 / 群权限 | 协议端 + Koishi 适配器 |
| `server-satori` 端口 / Token / path | Koishi 配置（对齐 AIRI `/satori` 默认） |
| IDENTIFY → 未读 → Action | `satori-bot`（主教材） |

## 跟读

1. 责任边界表能复述
2. 教程 M2：与 AIRI 默认对齐
3. 平台不通时先查桥日志，不先改 loop
