/**
 * 作廢原因
 */
export enum InvalidReason {
  /** 發票開立錯誤 */
  InvoiceError = '發票開立錯誤',
  /** 銷貨退回 */
  SalesReturn = '銷貨退回',
  /** 折讓錯誤 */
  AllowanceError = '折讓錯誤',
  /** 金額錯誤 */
  AmountError = '金額錯誤',
  /** 重複開立 */
  DuplicateIssue = '重複開立',
  /** 買方資料錯誤 */
  BuyerDataError = '買方資料錯誤',
  /** 商品資料錯誤 */
  ItemDataError = '商品資料錯誤',
  /** 客戶要求作廢 */
  CustomerRequest = '客戶要求作廢',
  /** 其他原因 */
  Other = '其他',
}
