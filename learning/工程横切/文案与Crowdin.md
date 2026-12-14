# 文案与 Crowdin

> **工程旁路。** 先修默认路径。
> 产品文案在 `packages/i18n` YAML；Crowdin 以 **en 为源** 同步译稿开 PR。不复抄词条全文。

## 能力

| 能力 | 门槛 / 旁路 | 关掉怎样 |
|------|-------------|----------|
| en YAML 为源 + 薄 index.ts 拼装 | 改文案门槛 | 译稿与产品脱节 |
| Crowdin 同步 | 可启用 | 其它 locale 靠手工 |

## 先建立心智

```text
YAML 存词条（纯数据）+ index.ts 拼装 → vue-i18n 嵌套对象
大词典、多人翻译、少逻辑 → 选 YAML 不是巨型 JS 对象
```

## 改功能从哪进

| 你想改… | 先打开 |
|---------|--------|
| 英文源 | `packages/i18n/src/locales/en/**/*.yaml` |
| 语种装配 | 各语种 `index.ts` |
| Crowdin | 根 `crowdin.yml` · workflows crowdin-* |
| 键是否被引用 | `x18n.config.ts` |

默认只改 en + 自己的 locale；其它 locale 勿手改（Crowdin 可覆盖）。

## 跟读

1. 在 `locales/en/` 找到功能 YAML
2. 改键后确认引用（组件 / x18n）
3. 需要译稿时走 Crowdin 流程，不手抄全表
