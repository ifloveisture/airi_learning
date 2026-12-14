# 发布与 CI 地图

> **工程旁路。** 先修默认路径。
> 一张表回答「某产品面发版看哪个 workflow」。细节以 `.github/workflows/*.yml` 为准。

## 能力

| 能力 | 门槛 / 旁路 | 关掉怎样 |
|------|-------------|----------|
| 按面找 workflow | 发版门槛 | 找错 YAML / 误当本地 build |

## 先建立心智

```text
本地 pnpm build ≠ CI 发版
pnpm dev:server = Channel Hub，不是 api-server 云端发版
```

## 改功能从哪进

| 面 | Workflow |
|----|----------|
| 桌宠 Electron | `release-tamagotchi.yml` |
| Pocket iOS / Android | `release-pocket-*.yml` |
| Docker / npm / VSIX | `release-docker.yaml` · `release-pkg.yaml` · `release-vsix.yaml` |
| Cloudflare Workers / Auth UI | `deploy-cloudflare-*.yml` |
| HF Spaces | `deploy-huggingface-spaces.yml` |
| Crowdin | `crowdin-cron-sync.yml` |

## 跟读

1. 选定产品面 → 打开对应 YAML
2. 看 `on:` 与 secrets 名（勿提交密钥）
3. 桌宠再跟 auto-updater / About 发布说明
