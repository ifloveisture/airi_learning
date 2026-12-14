# 语音交互

> **脊梁位置**：**主体第二课**（默认学习路径第 5 步）。
> **管什么**：Hearing（听入 · 唤醒 · 声纹）、Speech、VAD、音频包、云端流式转写。
> **标本包**：`packages/stage-ui`（Hearing/Speech stores）· `packages/audio` / `pipelines-audio`。
> **边界**：文本 `ingest` → [角色对话](../角色对话/)；口型 morph → [舞台呈现](../舞台呈现/) / 算法口型（后置）；VAD 切段频率表 → [算法主线](../算法主线/)（后置）。

## 从这里开始

→ [学习路径](./学习路径.md)
先修：[整体架构](../整体架构.md) · [角色对话](../角色对话/学习路径.md)

## 专题

| 文档 | 内容 |
|------|------|
| [学习路径](./学习路径.md) | 主体课顺序 |
| [听力转写](./听力转写.md) | 输入模式 · Voice store · 唤醒/声纹 |
| [语音通话](./语音通话.md) | Web 通话面 |
| [云端流式转写](./云端流式转写.md) | Official stream · ASR 遥测 |
| [语音合成](./语音合成.md) | TTS · Official vs Kokoro |
| [音频管线](./音频管线.md) | audio / pipelines-audio / workers |

## 数据流

```text
入: 麦 → Hearing 模式 → Voice plugins → STT → 草稿 → ingest（角色对话）
出: LLM token hooks → SpeechPipeline → TTS → 播放 →（可选口型 · 舞台呈现）
```
