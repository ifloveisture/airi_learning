# WIP 插件索引

本篇列出 Channel 向周边插件的现状。读完可了解哪些可启用、哪些是代码缺口、HA 产品面在 Stage 桌宠工具。这不是 Host gamelet 清单。

> **旁路。** Channel 向周边插件**状态清单**（非 Host gamelet）。用语 → [本库用法](../本库用法.md)。

## 能力

| 能力 | 门槛 / 旁路 | 关掉怎样 |
|------|-------------|----------|
| 按现状列判断能不能跑 | 选型门槛 | 把 WIP 当产品承诺 |

## 结构

```text
「WIP / 未实现」= 代码缺口或未闭合，不是文档薄写
HA 产品面在 Stage 桌宠工具；Channel HA 包已撤
```

## 入口

| 包 | 现状 | 备注 |
|----|------|------|
| `airi-plugin-web-extension` | 可启用 | [浏览器扩展](./浏览器扩展.md) |
| `airi-plugin-claude-code` | 可启用 CLI | hook → sdk |
| `airi-plugin-homeassistant` | **已撤** | HA → [对话工具](../角色对话/对话工具.md) |
| `airi-plugin-bilibili-laplace` | 入口 WIP | 不当承诺 |
| `airi-plugin-game-chess` | 几乎仅 package | Host 跟做 / 测试 fixture |

## 跟读

1. 先看「现状」列
2. 可启用项开 README / `src`
3. 连 Hub 的插件要 Channel 可达
