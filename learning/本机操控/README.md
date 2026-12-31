# 本机操控

本篇是本机操控旁路域的索引。读完可了解 `services/computer-use-mcp` 与桌宠内置 Computer Use / 终端工具写在哪篇。本域不是陪聊 Agent，也不是 Channel 桥。

> 阅读位置：**旁路**（端壳桌宠后再跟更顺）。
> 研究线：`services/computer-use-mcp` + 桌宠内置。
> 本机确定性执行基板（MCP stdio）与桌宠 Computer Use / 终端工具。不是陪聊 Agent，也不是 Channel 桥。

## 入口

1. [学习路径](./学习路径.md)
2. [边界与定位](./边界与定位.md)
3. [宿主接入](./宿主接入.md)（桌宠附着 + 审批）
4. [Auto审批策略](./Auto审批策略.md)（auto 模式两阶段）
5. [终端泳道](./终端泳道.md)（exec / PTY）

## 专题

| 文档 | 内容 |
|------|------|
| [学习路径](./学习路径.md) | 跟读顺序与命令 |
| [边界与定位](./边界与定位.md) | 控制面 vs 执行面；与 Bot / 游戏域对照 |
| [宿主接入](./宿主接入.md) | 内置工具 · `mcp-servers` · overlay · 审批 |
| [Auto审批策略](./Auto审批策略.md) | fast / thinking · 失败关闭 |
| [终端泳道](./终端泳道.md) | exec / PTY / self-acquire / release gate |

## 边界

| 管什么 | 不管什么 |
|--------|----------|
| computer-use MCP 工具面、桌宠内置审批 / Auto approval | Discord / TG / Satori → 通道 / 独立 Agent |
| 桌宠侧附着与 `pty_session` 语义 | Minecraft / Photon 等 → [世界接入](../世界接入/) |
| macOS 执行后端（`macos-local`）主叙事 | 把本包当成「鼠标玩具」或独立 LLM loop |

## 源码锚点

| 层 | 路径 |
|----|------|
| 服务 | `services/computer-use-mcp`（`@proj-airi/computer-use-mcp`） |
| 包内真相 | `README.md` · `AGENTS.md` · `src/support-matrix.ts` |
| 宿主附着 | `apps/stage-tamagotchi/src/main/services/airi/mcp-servers` |
| 审批 UI | `apps/stage-tamagotchi/src/renderer/modules/computer-use-approval.ts` |
