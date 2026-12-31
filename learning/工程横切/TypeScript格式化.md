# TypeScript 格式化

本篇说明仓内不用 Prettier，用 ESLint 风格规则加 `moeru-lint --fix`。读完可了解单文件、全仓和保存时修复的入口。权威一句在根 AGENTS。

> **工程旁路。** 前置：[提交与钩子](./提交与钩子.md)。
> **不用 Prettier**；用 ESLint 风格规则 + `moeru-lint --fix`。权威一句在根 AGENTS。

## 能力

| 能力 | 门槛 / 旁路 | 关掉怎样 |
|------|-------------|----------|
| 单文件 / 全仓 lint --fix | 贡献门槛 | 风格漂移；钩子失败 |
| IDE Save ESLint fix | 已配置 | 不开 Format Document/Prettier |

## 结构

```text
日常：moeru-lint --fix -- path
保存：source.fixAll.eslint（prettier.enable: false）
提交：nano-staged 再 --fix 一遍
```

## 入口

| 改动 | 入口 |
|------|------|
| 规则 | `eslint.config.ts`（`@moeru/eslint-config`） |
| 编辑器 | `.vscode/settings.json` |
| 缩进底线 | `.editorconfig`（2 空格、LF、UTF-8） |
| CI | `ci.yml` lint · `autofix.yaml` lint:fix |

| 场景 | 做法 |
|------|------|
| 修一个文件 | `pnpm exec moeru-lint --fix -- path/to/file.ts` |
| 只检查 | `pnpm exec moeru-lint -- path` |
| 全仓 | `pnpm lint` / `pnpm lint:fix` |

## 跟读

1. 确认 prettier 关闭、ESLint fix on save
2. 对单个 `.ts` 跑 --fix 看 diff
3. 观感细节跟邻域；冲突以 eslint.config 为准
