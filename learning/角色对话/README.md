# 角色对话

本篇是角色对话域的索引。读完可了解本域覆盖哪些能力、标本包在哪、专题从哪篇进入，以及与语音、舞台、端壳、编排的边界。

> 脊梁位置：**主体第一课**（默认学习路径第 4 步）。
> 覆盖：聊天、会话、角色卡、Providers、对话工具、core-agent 门面、记忆边界。
> 标本包：`packages/stage-ui`（业务核）；编排运行时门面旁及 `packages/core-agent`。
> 边界：Hearing/TTS 见 [语音交互](../语音交互/)；形象渲染见 [舞台呈现](../舞台呈现/)；端壳挂载见 [多端应用](../多端应用/)（后置）；切段/队列常数见 [算法主线](../算法主线/)（后置）。

## 入口

学习路径见 [学习路径](./学习路径.md)。
前置：[整体架构](../整体架构.md) · [功能地图](../功能地图.md)
包导读：[Stage壳与共享页](../共享包图/Stage壳与共享页.md)

## 专题

| 文档 | 内容 |
|------|------|
| [学习路径](./学习路径.md) | 主体课顺序（编排深读后置） |
| [聊天编排](./聊天编排.md) | Orchestrator · 子 store · ingest |
| [角色卡片](./角色卡片.md) | Characters · ccc · airi-card |
| [模型提供商](./模型提供商.md) | 定义表 · runtime · consciousness |
| [编排内核core-agent](./编排内核core-agent.md) | 包边界 · 与 Pinia 壳（深读可后置） |
| [会话与云同步](./会话与云同步.md) | IDB · outbox · `/ws/chat`；`account-sync` 放行后走 change feed |
| [账号与设备同步](./账号与设备同步.md) | 导入导出 · 设备同步 |
| [日签到与公告](./日签到与公告.md) | Official 日签到 · Web 公告 |
| [对话工具](./对话工具.md) | Web Search · HA · Recipes · 工具 UI |
| [ComfyUI工作流](./ComfyUI工作流.md) | 本地 Artistry |
| [长期记忆边界](./长期记忆边界.md) | Stage 本地 · 向量缺口 |

## 能力速览

主路径：流式对话、角色轨 + 按角色会话、本地 IDB、意识模型、角色卡、Provider、Stage 本地长期记忆、工具调用 UI、聊天图片云附件、日签到、Web 公告、后台 compact、回收站。
可启用：Web Search、桌宠 HA、Recipes、Artistry、云同步、`account-sync`、`memory-sync`、`chat-migration`。
代码缺口：`memory-pgvector`、短期记忆设置页。
