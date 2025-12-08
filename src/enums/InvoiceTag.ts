/**
 * 發送內容類型
 */
export enum InvoiceTag {
  /** 發票開立 */
  Issue = '1',
  /** 發票作廢 */
  Invalid = '2',
  /** 發票退回 */
  Reject = '3',
  /** 開立折讓 */
  Allowance = '4',
  /** 作廢折讓 */
  AllowanceInvalid = '5',
  /** 開立發票確認 */
  IssueConfirm = '6',
  /** 作廢發票確認 */
  InvalidConfirm = '7',
  /** 退回發票確認 */
  RejectConfirm = '8',
  /** 折讓確認 */
  AllowanceConfirm = '9',
  /** 作廢折讓確認 */
  AllowanceInvalidConfirm = '10',
}

export const AllowanceTags = [
  InvoiceTag.Allowance,
  InvoiceTag.AllowanceInvalid,
  InvoiceTag.AllowanceConfirm,
  InvoiceTag.AllowanceInvalidConfirm,
] as const

export function isAllowanceTag(tag: InvoiceTag): boolean {
  return AllowanceTags.includes(tag as any)
}
