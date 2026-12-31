# ComfyUI 工作流

本篇说明 Artistry 本地生图后端配方。读完可了解本机或局域网 ComfyUI 的 API JSON 模板落在哪，以及它与聊天 LLM、Replicate 云端模型的分工。

> **主体旁路（Artistry 本地配套）。** 前置：[对话工具](./对话工具.md) Artistry 段 · [角色卡片](./角色卡片.md)。
> 本地生图后端配方：本机/局域网 ComfyUI 的 API JSON 模板。不是聊天 LLM，也不是 Replicate 云端模型 ID。

## 能力

| 能力 | 门槛 / 旁路 | 关掉怎样 |
|------|-------------|----------|
| 上传 API 工作流模板并暴露字段 | 可启用 | 卡选 ComfyUI 时无法出图 |
| 经模板跑通本地文生图 | 可启用 | 改用 Replicate / Nano Banana / none |

## 结构

```text
ComfyUI 画布工作流
  → 导出 API JSON（不是普通 UI 保存格式）
  → AIRI 存为模板 + exposedFields
  → Artistry provider = comfyui，model ≈ 模板 id
  → 角色主动或电影式自主出图
```

| 说法 | 含义 |
|------|------|
| ComfyUI 里的图 | 节点 + 连线 |
| API JSON | 扁平 `nodeId → { class_type, inputs }` |
| AIRI 模板 | JSON + 可覆盖字段（如 prompt） |

## 入口

| 改动 | 入口 |
|---------|--------|
| 模板类型 / 持久化 | `stores/modules/artistry.ts`（`ComfyUIWorkflowTemplate`） |
| 设置 UI | `stage-pages/.../providers/artistry/comfyui.vue` |
| 产品手册 | `docs/content/.../artistry/comfyui.md` |

持久化键印象：`artistry-comfyui-server-url` · `saved-workflows` · `active-workflow`。

## 跟读

1. 启动 ComfyUI（默认 `http://localhost:8188`；跨域按设置页加 CORS）
2. 导出 **API** 工作流 JSON
3. AIRI：艺术 → ComfyUI → URL → 上传 → 勾选暴露字段 → 保存
4. 全局或卡 Artistry 选 ComfyUI + 对应工作流
5. 主动出图需意识模型支持 Tool Calling；自主旁路仍用同一后端

## 边界

| 是 | 不是 |
|----|------|
| 本地 / 可信局域网生图后端 | 云端聊天模型 |
| 自备 checkpoint / 节点 | 仓内自带完整画图管线 |
| 需运行中的 ComfyUI + API JSON | 只配聊天 Provider 就能出图 |

端口不对不可信公网暴露；来源不明的工作流 JSON 不导入。

## 现状

**可启用**（依赖本机/局域网 ComfyUI + 已保存模板）。
