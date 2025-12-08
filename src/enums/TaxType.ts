/**
 * 課稅類別
 */
export enum TaxType {
  /** 一般應稅 */
  Taxable = '1',
  /** 零稅率 */
  ZeroTax = '2',
  /** 免稅 */
  TaxFree = '3',
  /** 特種應稅 */
  SpecialTax = '4',
}

export const GeneralInvoiceTaxTypes = [TaxType.Taxable, TaxType.ZeroTax, TaxType.TaxFree] as const

export const SpecialInvoiceTaxTypes = [TaxType.TaxFree, TaxType.SpecialTax] as const

export function isGeneralInvoiceType(type: TaxType): boolean {
  return (GeneralInvoiceTaxTypes as readonly TaxType[]).includes(type)
}

export function isSpecialInvoiceType(type: TaxType): boolean {
  return (SpecialInvoiceTaxTypes as readonly TaxType[]).includes(type)
}
