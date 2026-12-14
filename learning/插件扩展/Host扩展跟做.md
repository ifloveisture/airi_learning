# Host 扩展跟做

> **旁路。** 先修：[宿主扩展](./宿主扩展.md)。
> 桌宠 ExtensionHost 读 `extension.airi.json`，经 `kit.gamelet` 挂到 widget 窗。与 Channel 加载链完全不同。

## 能力

| 能力 | 门槛 / 旁路 | 关掉怎样 |
|------|-------------|----------|
| discover / load / mount gamelet | 已实现 | 扩展 UI 不上窗 |
| 仓内 chess 完整源码 | 可能仅壳 | **以 sample + 测试 fixture 为准** |

## 先建立心智

```text
extension.airi.json → Host discover/load
  → createGamelet → orchestration → widgetsManager.pushWidget('extension-ui')
```

## 改功能从哪进

| 你想改… | 先打开 |
|---------|--------|
| Manifest 字段 | sample `extension.airi.json` |
| discover / load | `plugins/index.ts` · `host/registry.ts` |
| mount 进窗 | `kits/gamelet/orchestration.ts` |
| 契约测试 | `plugins/index.test.ts` |

## 跟做顺序

1. sample manifest（id、入口、kits）
2. Host discover / load
3. registry 校验
4. `createGamelet`
5. orchestration → widgets
6. 跑相关 vitest

```bash
pnpm dev:tamagotchi
pnpm -F @proj-airi/stage-tamagotchi exec vitest run path/to/plugins/index.test.ts
```

## 跟读

完成上序；Channel 插件勿套本链。Host API 仍标实验，勿假设长期 freeze。
