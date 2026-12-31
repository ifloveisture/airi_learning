# Auto 审批策略

本篇说明会话模式 `auto` 时，主进程如何把待批卡片交给渲染侧跑 Auto approval review。读完可了解 ask / auto / full 的差别，以及失败关闭（不默认放行）。

> **旁路。** 前置：[宿主接入](./宿主接入.md)。
> 对照：`v0.17.2`。会话模式 `auto` 时，主进程把待批卡片交给渲染侧跑 Auto approval review。

## 能力

| 能力 | 门槛 / 旁路 | 关掉怎样 |
|------|-------------|----------|
| auto 两阶段快判 / 思考 | 已实现 | 无意识模型或 abort → **失败关闭**（不默认放行） |
| ask / full | 对照模式 | 每步问人 / 会话宽授权 |

## 结构

```text
ask = 每步问人
auto = 模型审（fast → thinking）；失败不放行
full = 会话级宽授权
```

## 入口

| 改动 | 入口 |
|------|------|
| 提示与解析 | `shared/auto-approval-review.ts` |
| 渲染跑批 | `auto-approval-review-run.ts` |
| Main 策略 | `computer-use/auto-policy.ts` · `auto-review.ts` |
| UI | InteractiveArea · grant-mode-picker |

## 两阶段

| stage | 摘要 |
|-------|------|
| `fast` | 短 token；快判 allow / refuse |
| `thinking` | 较长；理由 + verdict |

规则卡片限制工作区路径、目标窗口等；摘录 redact 凭证字段。

## 跟读

1. 泳道设为 `auto`
2. 缺 consciousness 时抛错
3. parse fast / thinking
4. Main 如何应用 decision
