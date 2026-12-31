# Solutions 用法

本篇说明如何把 `docs/solutions/` 当排障索引使用。读完可了解按 frontmatter 搜同类坑，以及它不是第二套功能说明书。权威字段约定在根 `AGENTS.md`。

> **工程旁路。** 把 `docs/solutions/` 当**排障索引**，不是第二套功能说明书。
> 权威字段约定在根 `AGENTS.md`。

## 能力

| 能力 | 门槛 / 旁路 | 关掉怎样 |
|------|-------------|----------|
| 按 frontmatter 搜同类坑 | 排障旁路 | 重复踩坑 |
| 补新篇 | 修完非显然 bug 时 | 仓内可能仍很少 |

## 结构

```text
docs/solutions/<category>/<kebab-topic>.md
有一篇就按 tags 搜；不假设已覆盖全仓
UI API → docs/ai/context；云端计费 → server ADR
```

## 入口

| 场景 | 动作 |
|------|------|
| 实现/调试前 | 搜 `module` / `tags` / `problem_type` |
| 修完难 bug | 考虑补一篇 |
| 查组件 API | `docs/ai/context/ui-components.md` |
| 查计费 | [计费与Flux](../云端服务/计费与Flux.md) · ADR |

常见 frontmatter：`title` · `category` · `problem_type` · `tags` · `applies_when`。

## 跟读

1. 列 `docs/solutions/` 看现存篇
2. 打开一篇对 frontmatter
3. 回功能域跟读，不把 solutions 当主教材
