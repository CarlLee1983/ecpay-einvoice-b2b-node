import { Content } from '../base/Content'
import { InvoiceCategory } from '../enums/InvoiceCategory'
import { InvoiceTerm } from '../enums/InvoiceTerm'
import { UseStatus } from '../enums/UseStatus'
import { InvType } from '../enums/InvType'
import { EcPayError } from '../errors/EcPayError'

export class GetInvoiceWordSetting extends Content {
  constructor() {
    super()
    this.data = {
      InvoiceYear: '',
      InvoiceTerm: InvoiceTerm.All,
      UseStatus: UseStatus.All,
      InvoiceCategory: InvoiceCategory.B2B,
      InvType: '',
      InvoiceHeader: '',
    }
  }

  getRequestPath(): string {
    return '/B2BInvoice/GetInvoiceWordSetting'
  }

  public setInvoiceYear(year: number | string): this {
    this.data.InvoiceYear = this.normalizeInvoiceYear(year)
    return this
  }

  private normalizeInvoiceYear(year: number | string): string {
    let yearStr = String(year).trim()
    if (!/^\d+$/.test(yearStr)) throw new EcPayError('InvoiceYear must be numeric.')

    if (yearStr.length === 4) {
      const roc = parseInt(yearStr, 10) - 1911
      if (roc <= 0) throw new EcPayError('Gregorian year must be greater than 1911.')
      yearStr = String(roc)
    }

    if (yearStr.length > 3) throw new EcPayError('InvoiceYear must be 3 digits in ROC format.')

    const currentYear = new Date().getFullYear()
    const currentRoc = currentYear - 1911
    const yearVal = parseInt(yearStr, 10)

    if (yearVal < currentRoc - 1 || yearVal > currentRoc + 1) {
      throw new EcPayError('InvoiceYear can only target last, current, or next year.')
    }

    return yearStr.padStart(3, '0')
  }

  public setInvoiceTerm(term: InvoiceTerm): this {
    // In TS enum, we assume valid input if typed.
    // Logic check: only 0-6 allowed.
    this.data.InvoiceTerm = term
    return this
  }

  public setUseStatus(status: UseStatus): this {
    this.data.UseStatus = status
    return this
  }

  public setInvoiceCategory(category: InvoiceCategory): this {
    if (category !== InvoiceCategory.B2B) {
      throw new EcPayError('InvoiceCategory must be 2 (B2B).')
    }
    this.data.InvoiceCategory = category
    return this
  }

  public setInvType(type: InvType): this {
    this.data.InvType = type
    return this
  }

  public setInvoiceHeader(header: string): this {
    const trimmed = header.trim().toUpperCase()
    if (trimmed && !/^[A-Z]{2}$/.test(trimmed)) {
      throw new EcPayError('InvoiceHeader must contain exactly two letters.')
    }
    this.data.InvoiceHeader = trimmed
    return this
  }

  validate(): void {
    const d = this.data
    if (!d.InvoiceYear) throw new EcPayError('InvoiceYear cannot be empty.')

    if (d.InvoiceCategory !== InvoiceCategory.B2B) {
      throw new EcPayError('InvoiceCategory must be 2 (B2B).')
    }
  }
}
