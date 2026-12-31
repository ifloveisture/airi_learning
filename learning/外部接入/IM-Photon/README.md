# IM · Photon（iMessage）

本篇说明 `integrations/photon-bot` 如何把 iMessage 接到开着的 AIRI。读完可了解投递链、会话绑定、配置覆盖，以及 bot 不自带模型 Key。

> **脊梁位置**：**旁路**。
> 对照：`v0.17.2`。独立进程 `integrations/photon-bot`；角色仍在**开着的 AIRI** 里答。
> 包内长文：`integrations/photon-bot/README.md`（权威操作说明）。本页给学习竖切。

## 定位

用户用 iPhone 给 Photon 共享线路发短信 → bot 经 Photon 事件流收文本 → 以 `input:text` 交给 AIRI → 把角色明文回复经 Photon 发回。
bot **不**自带模型 Key；意识模型在 Stage 设置里配。

选型对照 → [接入选型总览](../接入选型总览.md)。

## 真源

| 层 | 路径 |
|----|------|
| 进程入口 | `integrations/photon-bot/src/index.ts` |
| Adapter | `src/adapters/airi-adapter.ts`（`PhotonAdapter`） |
| Photon 客户端 | `src/photon/client.ts` |
| 入站 / 出站文本 | `adapters/inbound-text.ts` · `reply-text.ts` |
| 配置 | `src/config.ts` · `.env` / `.env.local` |
| Stage store | `packages/stage-ui/src/stores/modules/photon.ts` |
| 设置 UI | `stage-pages/.../modules/messaging-photon.vue` · `components/modules/messaging-photon.vue` |
| 模块列表 | `composables/use-modules-list.ts`（`messaging-photon`） |

## 会话绑定

| 项 | 事实 |
|----|------|
| 绑定形 | `photon:<spaceId>:<agentUserId>` |
| 无绑定时 | 回复进 owner 的私人会话 |
| 谁先发 | 共享线**不能**主动开聊；对方先发短信 bot 才答 |

## 配置从哪来

| 来源 | 字段 | 何时生效 |
|------|------|----------|
| AIRI Modules → iMessage | `projectId` · `apiKey` · `enabled` | `module:configure`（开关或 Save）覆盖 env |
| `.env.local` | `AIRI_TOKEN` · 可选 `PHOTON_*` · `AIRI_URL` | 启动缺省；AIRI 下发后覆盖 Photon 凭证 |
| Connection | Pairing Token → `AIRI_TOKEN` | bot 连 AIRI Channel |

`configured`（Stage）= 开关开且两字段非空；**不**表示 Photon 已接受 Key。

## 投递印象

```text
Photon 事件流（有序、单条处理）
  → input:text（要求投递；无消费者则约 3s 重试）
  → Stage 编排回复
  → Photon 发回（idempotency: airi-reply:<messageId>）
  → 保存 stream cursor（PHOTON_STATE_FILE）
```

回复会剥舞台控制 token（`<|ACT …|>` 等）。已读 / 正在输入为 best effort。
只处理文本；图 / 贴纸 / 语音 / 多段 `group` 忽略。

## 跟读

见 [学习路径](./学习路径.md)。

## 命令

```bash
# AIRI 先开（Web 或桌宠），Connection 复制 Pairing Token
cd integrations/photon-bot
cp .env .env.local   # 填 AIRI_TOKEN 等
pnpm run -F @proj-airi/photon-bot start
```

再在 AIRI：**Settings → Modules → iMessage** 填 Photon project ID / API Key，打开 Enable。

## 现状

| 项 | 状态 |
|----|------|
| 文本往返 + cursor 续传 | **可启用** |
| 行内回复 / tapback → 角色 | Photon Beta **尚未**完整投递；bot 已按文档预留形状 |
| 角色发 tapback / 行内回复 | **不支持**（只回明文） |

## 边界

| 是 | 不是 |
|----|------|
| Photon 进程与 Stage 模块配置 | Discord Channel 桥 / TG 独立 loop |
| `input:text` 进 Stage | bot 内嵌 LLM |
| 包 README 操作细节 | 本页复抄 Photon 控制台全文 |
