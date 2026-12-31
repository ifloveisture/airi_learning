# 插件扩展

本篇是插件扩展旁路域的索引。读完可了解 Channel 协议与 SDK、ExtensionHost、kits / gamelet 和跟做写在哪篇。Discord 竖切见通道机器人；云端 HTTP 见云端服务；MCP 见本机操控。

> 脊梁位置：**旁路**。
> 覆盖：Channel 协议与 SDK、ExtensionHost、kits / gamelet、跟做。
> 边界：Discord 竖切 → 通道机器人；云端 HTTP → 云端服务；MCP → 本机操控。

根脚本 `pnpm dev:server` = **Channel Hub（server-runtime）**，不是云端 `api-server`。

## 入口

学习路径见 [学习路径](./学习路径.md)。

## 专题

| 文档 | 内容 |
|------|------|
| [学习路径](./学习路径.md) | 协议链跟读 |
| [模块通道](./模块通道.md) | protocol → runtime ↔ sdk |
| [宿主扩展](./宿主扩展.md) | ExtensionHost · kits · gamelet |
| [Host扩展跟做](./Host扩展跟做.md) | manifest → mount 实操 |
| [扩展作者入门](./扩展作者入门.md) | Channel vs Host 选型 |
