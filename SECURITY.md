# Security Policy

**繁體中文** | [English](./SECURITY_EN.md)

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 1.x     | :white_check_mark: |

## Reporting a Vulnerability

如果您發現安全漏洞，請**不要**在公開的 GitHub Issues 中報告。

請透過以下方式聯繫我們：

1. 發送 email 至專案維護者
2. 或使用 GitHub 的 [Security Advisories](https://github.com/CarlLee1983/ecpay-einvoice-b2b-node/security/advisories/new) 功能

我們會在 48 小時內回應您的報告。

## 安全最佳實踐

使用此 SDK 時，請注意：

1. **保護您的 API 金鑰**
   - 不要將 `HashKey` 和 `HashIV` 提交到版本控制
   - 使用環境變數或安全的 secrets 管理工具

2. **保持依賴更新**
   - 定期執行 `bun update` 更新依賴
   - 關注安全性公告

3. **使用 HTTPS**
   - 確保所有 API 請求都使用 HTTPS
