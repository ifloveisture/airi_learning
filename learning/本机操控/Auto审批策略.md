# Auto 审批策略

> 对照：`v0.16.0`。桌宠在封闭边界内用模型自动审终端 / Computer Use 动作。
> 附着与泳道总览 → [宿主接入](./宿主接入.md)。

## 定位

会话审批模式含 `ask` / `auto` / `full`。选 **auto** 时，主进程把待批卡片交给渲染侧跑 **Auto approval review**；未配置意识模型或 abort 时**失败关闭**（不默认放行）。

## 真源

| 层 | 路径 |
|----|------|
| 提示与解析 | `apps/stage-tamagotchi/src/shared/auto-approval-review.ts` |
| 渲染跑批 | `renderer/stores/tools/auto-approval-review-run.ts` |
| 契约 | `shared/eventa/terminal-approval.ts`（`AutoApprovalReviewRequest` 等） |
| MCP 工具侧 | `renderer/stores/tools/mcp.ts`（挂 review） |
| UI | `InteractiveArea.vue` · `approval-grant-mode-picker.vue` |
| Main 策略 | `main/services/airi/computer-use/auto-policy.ts` · `auto-review.ts` |

## 两阶段（印象）

| stage | 行为摘要 |
|-------|----------|
| `fast` | 短输出上限（`AUTO_REVIEW_FAST_MAX_TOKENS`）；快判 allow / refuse |
| `thinking` | 较长上限；写出简短理由 + verdict 行 |

规则卡片限制工作区路径、桌面目标窗口等（见 `auto-approval-review.ts` 内 DELETE/WRITE/DESKTOP 规则）。摘录会 redact 凭证类字段。

## 跟读

1. 聊天区如何把泳道设为 `auto`
2. `runAutoApprovalReview`：缺 consciousness 时抛错
3. `parseFastAutoReview` / `parseThinkingAutoReview`
4. Main `auto-policy`：何时触发 review、如何应用 decision
5. 对照 `ask`（每步问人）与 `full`（会话级宽授权）

## 现状

| 项 | 状态 |
|----|------|
| Auto approval（桌宠产品面） | **已实现** |
| Wayland | 截屏 / 终端等可用；显示输入与浏览器控制未齐 |

## 边界

| 是 | 不是 |
|----|------|
| 自动审批语义与失败关闭 | MCP 工具实现细节（computer-use-mcp 包） |
| 工作区边界卡片 | Channel Bot 权限 |
| fast / thinking 两阶段 | 用户可见「信任此应用」系统权限（那是 onboarding） |
