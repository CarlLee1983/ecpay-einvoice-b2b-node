/**
 * 字軌使用狀態
 */
export enum UseStatus {
  /** 全部狀態 */
  All = 0,
  /** 未啟用 */
  NotActivated = 1,
  /** 使用中 */
  InUse = 2,
  /** 已停用 */
  Disabled = 3,
  /** 暫停中 */
  Suspended = 4,
  /** 待審核 */
  PendingReview = 5,
  /** 審核不通過 */
  ReviewRejected = 6,
}
