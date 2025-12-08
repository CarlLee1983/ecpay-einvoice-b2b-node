import { Content } from '../base/Content'
import { EcPayError } from '../errors/EcPayError'

export class GetGovInvoiceWordSetting extends Content {
  constructor() {
    super()
    this.data = {
      InvoiceYear: '',
    }
  }

  getRequestPath(): string {
    return '/B2BInvoice/GetGovInvoiceWordSetting'
  }

  public setInvoiceYear(year: number | string): this {
    this.data.InvoiceYear = this.normalizeInvoiceYear(year)
    return this
  }

  private normalizeInvoiceYear(year: number | string): string {
    let yearStr = String(year).trim()
    if (!/^\d+$/.test(yearStr)) throw new EcPayError('InvoiceYear must be numeric.')

    // If 4 digits, assume AD -> ROC
    if (yearStr.length === 4) {
      const roc = parseInt(yearStr, 10) - 1911
      if (roc <= 0) throw new EcPayError('Gregorian year must be greater than 1911.')
      yearStr = String(roc)
    }

    if (yearStr.length > 3) throw new EcPayError('InvoiceYear must be 3 digits in ROC format.')

    // Range check: Last, Current, Next year
    const currentYear = new Date().getFullYear()
    const currentRoc = currentYear - 1911
    const yearVal = parseInt(yearStr, 10)

    if (yearVal < currentRoc - 1 || yearVal > currentRoc + 1) {
      throw new EcPayError('InvoiceYear can only target last, current, or next year.')
    }

    return yearStr.padStart(3, '0')
  }

  validate(): void {
    const d = this.data
    if (!d.InvoiceYear) throw new EcPayError('InvoiceYear cannot be empty.')
  }
}
