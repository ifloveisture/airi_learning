# 桌宠端

本篇是桌宠端壳的索引。读完可了解 `apps/stage-tamagotchi` 的窗、穿透、托盘、Island 和同步写在哪篇。主体业务见角色对话、语音交互、舞台呈现。

> 脊梁位置：**端壳后置**。
> 前置：[整体架构](../../整体架构.md) + [角色对话](../../角色对话/学习路径.md)。
> 只写 **`apps/stage-tamagotchi`**（Electron）**壳**：窗、穿透、托盘、Island、同步。
> 浮窗磁吸 / 会话轨产品面见 [主路径旅程/桌宠会话壳](../../主路径旅程/桌宠会话壳.md)。
> 主体业务见 [角色对话](../../角色对话/) / [语音交互](../../语音交互/) / [舞台呈现](../../舞台呈现/)。

## 入口

学习路径见 [学习路径](./学习路径.md)。

## 专题（均仅桌宠壳）

| 文档 | 内容 |
|------|------|
| [学习路径](./学习路径.md) | 桌宠跟读清单 |
| [启动与配置](./启动与配置.md) | electron-vite · 路由装配 · layouts · Defines |
| [桌宠宿主](./桌宠宿主.md) | injeca · Eventa · 托盘 · Channel/插件/MCP/Godot |
| [窗口地图](./窗口地图.md) | 各 BrowserWindow 路由与标志 |
| [舞台与穿透](./舞台与穿透.md) | 主舞台窗 · 点击穿透 · Overlay |
| [桌宠壳能力](./桌宠壳能力.md) | Glass · 全屏 Workspace · 天气/widgets · MCP HTTP |
| [控制岛](./控制岛.md) | Controls Island 壳 |
| [Kirie宿主](./Kirie宿主.md) | Godot+Kirie 旁路宿主（薄） |
| [多窗同步](./多窗同步.md) | chat-sync BroadcastChannel |
| [备忘](./备忘.md) | 易混点速查 |

## 命令

```bash
pnpm install
pnpm dev:tamagotchi
```
