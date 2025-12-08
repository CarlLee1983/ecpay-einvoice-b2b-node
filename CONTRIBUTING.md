# Contributing to ecpay-einvoice-b2b-node

**繁體中文** | [English](./CONTRIBUTING_EN.md)

感謝您考慮貢獻此專案！以下是參與指南。

## 開發環境設置

1. Fork 並 clone 此 repository
2. 安裝依賴：
   ```bash
   bun install
   ```
3. 確認測試通過：
   ```bash
   bun run test
   ```

## 開發流程

### 分支命名

- `feature/` - 新功能
- `fix/` - Bug 修復
- `docs/` - 文件更新

### 提交訊息格式

請使用 [Conventional Commits](https://www.conventionalcommits.org/) 格式：

- `feat:` 新功能
- `fix:` Bug 修復
- `docs:` 文件更新
- `test:` 測試相關
- `refactor:` 重構
- `chore:` 維護性工作

### 程式碼風格

- 執行 lint：`bun run lint`
- 執行 format：`bun run format`

### 測試要求

- 所有新增功能必須包含測試
- 維持 80% 以上的覆蓋率
- 執行覆蓋率檢查：`bun run test:coverage:check`

## Pull Request 流程

1. 確認所有測試通過
2. 確認覆蓋率達標
3. 更新相關文件
4. 提交 PR 並等待審查

## 問題回報

請使用 GitHub Issues 回報問題，並提供：

- 問題描述
- 重現步驟
- 預期行為
- 環境資訊

## 授權

貢獻的程式碼將採用 MIT 授權。
