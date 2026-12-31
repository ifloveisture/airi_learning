# 工程横切

本篇是工程横切旁路域的索引。读完可了解测试、质量门禁、DI/IPC、i18n、发布/CI、错误处理、TS 命名与格式化写在哪篇。业务功能不在本域。

> 脊梁位置：**旁路**。新人先 [默认学习路径](../默认学习路径.md)。
> 覆盖：测试、质量门禁、DI/IPC、i18n、发布/CI、错误处理、TS 命名与格式化。
> 范围外：Histoire / Devtools → [工程工具](../工程工具/)；Agent 指南 → [AI协作](../AI协作/)；业务功能不在本域。
> 用法 → [本库用法](../本库用法.md)；技术选路 → [技术兴趣路径](../技术兴趣路径.md)。

本域专题**各自可跟读闭环**，正文内用「边界」段说明邻近概念，不要求先读其它功能域。

## 入口

学习路径见 [学习路径](./学习路径.md)。

## 专题

| 文档 | 内容 |
|------|------|
| [学习路径](./学习路径.md) | 贡献最小闭环 |
| [测试与质量门禁](./测试与质量门禁.md) | Vitest · lint · typecheck |
| [提交与钩子](./提交与钩子.md) | pre-commit · nano-staged · message 约定 |
| [Eventa与injeca](./Eventa与injeca.md) | 桌宠 DI / IPC 最短读码 |
| [文案与Crowdin](./文案与Crowdin.md) | `packages/i18n` · YAML 策略 · Crowdin |
| [发布与CI地图](./发布与CI地图.md) | workflows · 各面发布 |
| [错误处理约定](./错误处理约定.md) | `@moeru/std` · NOTICE 等 |
| [TypeScript命名](./TypeScript命名.md) | `.ts` 文件 · 变量/函数 · 类型 · HTTP/Eventa/Kit API（不含 `.vue`/样式） |
| [TypeScript格式化](./TypeScript格式化.md) | 单文件 / 全仓：ESLint + `moeru-lint --fix`（无 Prettier） |

## 刻意不写（本域）

| 项 | 说明 |
|----|------|
| 移动端 Pocket 发布细节 | 仅在 CI 地图列 workflow 名；产品学习另议 |
| 完整 AGENTS 全文 | 以根 `AGENTS.md` 为准，不复抄；结构地图见 [AI协作/根指南](../AI协作/根指南.md) |
