# 桌宠端

> 只写 **`apps/stage-tamagotchi`**（Electron）**壳**：窗、穿透、托盘、Island、同步。  
> 浮窗磁吸 / 会话轨产品面 → [主路径旅程/桌宠会话壳](../../主路径旅程/桌宠会话壳.md)。  
> 网页见 [网页端](../网页端/)；移动见 [移动端](../移动端/)。

## 从这里开始

→ [学习路径](./学习路径.md)

## 专题（均仅桌宠壳）

| 文档 | 内容 |
|------|------|
| [学习路径](./学习路径.md) | 桌宠跟读清单 |
| [启动与配置](./启动与配置.md) | electron-vite · 路由合并 · layouts · Defines |
| [桌宠宿主](./桌宠宿主.md) | injeca · Eventa · 托盘 · Channel/插件/MCP/Godot |
| [窗口地图](./窗口地图.md) | 各 BrowserWindow 路由与标志 |
| [舞台与穿透](./舞台与穿透.md) | 主舞台 · 点击穿透 · Overlay |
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

包名：`@proj-airi/stage-tamagotchi`。类型检查：`pnpm -F @proj-airi/stage-tamagotchi typecheck`。
