/**
 * 發票期別
 */
export enum InvoiceTerm {
  /** 全部期別 */
  All = 0,
  /** 1-2 月 */
  JanFeb = 1,
  /** 3-4 月 */
  MarApr = 2,
  /** 5-6 月 */
  MayJun = 3,
  /** 7-8 月 */
  JulAug = 4,
  /** 9-10 月 */
  SepOct = 5,
  /** 11-12 月 */
  NovDec = 6,
}

export function invoiceTermFromMonth(month: number): InvoiceTerm {
  if (month >= 1 && month <= 2) return InvoiceTerm.JanFeb
  if (month >= 3 && month <= 4) return InvoiceTerm.MarApr
  if (month >= 5 && month <= 6) return InvoiceTerm.MayJun
  if (month >= 7 && month <= 8) return InvoiceTerm.JulAug
  if (month >= 9 && month <= 10) return InvoiceTerm.SepOct
  if (month >= 11 && month <= 12) return InvoiceTerm.NovDec
  return InvoiceTerm.All
}
