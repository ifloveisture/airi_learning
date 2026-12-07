# 角色对话

> **管什么**：聊天编排、会话、角色卡、Providers、对话工具、core-agent、记忆边界
> **边界**：Hearing/TTS 在语音交互域；网关 HTTP 实现在云端服务域；本域写 Stage 侧契约与消费方式

## 从这里开始

→ [学习路径](./学习路径.md)

## 专题

| 文档 | 内容 |
|------|------|
| [学习路径](./学习路径.md) | 跟读顺序 |
| [聊天编排](./聊天编排.md) | Orchestrator · 子 store · ingest |
| [编排内核core-agent](./编排内核core-agent.md) | 包边界 · 与 Pinia 壳 |
| [会话与云同步](./会话与云同步.md) | IDB · outbox · `/ws/chat` |
| [账号与设备同步](./账号与设备同步.md) | 导入导出 · 设备同步 |
| [日签到与公告](./日签到与公告.md) | Official 日签到 Flux · Web Cloud 公告 |
| [角色卡片](./角色卡片.md) | Characters · ccc · airi-card |
| [模型提供商](./模型提供商.md) | 定义表 · runtime · consciousness |
| [对话工具](./对话工具.md) | Web Search · HA（桌宠）· 记忆/Recipes · 工具 UI · Artistry |
| [ComfyUI 工作流](./ComfyUI工作流.md) | 本地 Artistry：API JSON 模板 · 暴露字段 · 启用步骤 |
| [长期记忆边界](./长期记忆边界.md) | Stage 本地条目 · TG 向量 · `memory-pgvector` 代码缺口 |

## 能力速览

主路径：流式对话、**角色轨 + 按角色会话**、本地 IDB、意识模型、角色卡、Provider、Stage 本地长期记忆（条目 + 工具）、工具调用 UI、聊天图片云附件、**Official 日签到**、**Web 公告**。可启用：Web Search、桌宠 HA、Recipes/后台任务、Artistry、云同步、实验 **conversation compact**。代码缺口：`memory-pgvector`、短期记忆设置页（见长期记忆边界）。
