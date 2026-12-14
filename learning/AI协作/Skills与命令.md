# Skills 与命令

> **工程旁路。** 先修：[根指南](./根指南.md)。
> `.agents/skills` = 按任务触发的说明书；`.cursor/commands` = 人工斜杠命令。
> **以目录实况为准**；数量会变。根 AGENTS Task Routing 会指向若干 skill。

## 能力

| 能力 | 门槛 / 旁路 | 关掉怎样 |
|------|-------------|----------|
| 按任务加载匹配 Skill | 贡献门槛 | 用错 enforce / 产品 skill |
| 斜杠命令（如 deslop） | 可启用 | — |

## 先建立心智

```text
ls .agents/skills → 打开匹配 SKILL.md 的 description
需要细节再进 references/
不要只记本页摘要；对照 Task Routing
```

## 改功能从哪进

| 你想改… | 先打开 |
|---------|--------|
| 某 Skill 正文 | `.agents/skills/<name>/SKILL.md` |
| 路由表 | 根 `AGENTS.md` Task Routing |
| Cursor 命令 | `.cursor/commands/`（如 `deslop.md`） |

### 优先记住的组（摘）

| 组 | 例 |
|----|-----|
| 仓规 enforce-* | typescript · unocss · vitest · ui-components · pinia-synced · i18n |
| 产品 / 工具 | eventa · create-pr · analyze-io-traces · agent-browser · vishot* |
| 文案 | simple-english · enforce-rules-for-ai-tone |

旧名已删的 skill **勿再加载**（以目录为准）。

## 跟读

1. 列 skills 目录
2. 打开与当前任务匹配的 description
3. 回 Task Routing 核对
