# Discord 竖切

> **旁路。** 先修：[Channel事件速查](./Channel事件速查.md)。
> 真源：`integrations/discord-bot`。经 Channel 接 Stage 的**最完整** bot 样本：外进程只做桥，大脑在 Stage。

## 能力

| 能力 | 门槛 / 旁路 | 关掉怎样 |
|------|-------------|----------|
| Discord → `input:text` → Stage 编排 | 已实现 | 外消息不进聊 |
| Stage 回复 → Discord | 已实现 | 平台无回写 |
| 斜杠 / 设置模块 | 已实现 | — |

## 先建立心智

```text
discord-bot Client(name:discord) → Hub
  MessageCreate（@或DM）→ input:text
  Stage 回复 → output:gen-ai:chat:* → Discord 发送
```

## 改功能从哪进

| 你想改… | 先打开 |
|---------|--------|
| 桥接适配 | `adapters/airi-adapter.ts` |
| Discord 登录 / 命令 | `bots/discord/` · `commands/` |
| Stage 模块 / UI | `stores/modules/discord.ts` · `MessagingDiscord.vue` |
| 设置页 | `settings/modules/messaging-discord.vue` |

## Client 要点

`possibleEvents`：`input:text*` · `input:voice` · `module:configure` · `output:gen-ai:chat:message`。
默认 `url` 常 `ws://localhost:6121/ws`；env：`DISCORD_TOKEN` · `AIRI_URL` · `AIRI_TOKEN`。

## 跟读

1. `airi-adapter.ts` 连 Hub
2. Discord→Stage 与 Stage→Discord 各一条路径
3. Stage 模块开关
4. [运营Runbook](./运营Runbook.md) 实跑
