# Factorio 模块

> **旁路。** Stage 内 **gaming 模块 store 实验**。无对等 `services/factorio` 包。

## 能力

| 能力 | 门槛 / 旁路 | 关掉怎样 |
|------|-------------|----------|
| 设置里配地址/端口并下发 configure | **进行中** | 无独立 Factorio Agent 服务 |

## 先建立心智

```text
设置 Factorio 模块 → localStorage
  → Channel module:configure('factorio')
  →（若有外部监听）按地址连接
≠ Minecraft integrations 包；≠ Channel plugins/ 加载链
```

## 改功能从哪进

| 你想改… | 先打开 |
|---------|--------|
| Store / 默认端口 34197 | `gaming-factorio.ts` · `gaming-module-factory.ts` |
| 下发 | `useConfiguratorByModsChannelServer` |

## 跟读

1. store + factory
2. 设置页是否仍 WIP
3. 对照 [游戏与操控](./游戏与操控.md) Minecraft
