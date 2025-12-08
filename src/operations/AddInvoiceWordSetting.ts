import { Content } from '../base/Content'
import { InvoiceCategory } from '../enums/InvoiceCategory'
import { InvoiceTerm } from '../enums/InvoiceTerm'
import { InvType } from '../enums/InvType'
import { EcPayError } from '../errors/EcPayError'

export class AddInvoiceWordSetting extends Content {
  constructor() {
    super()
    this.data = {
      InvType: InvType.General,
      InvoiceCategory: String(InvoiceCategory.B2B),
    }
  }

  getRequestPath(): string {
    return '/B2BInvoice/AddInvoiceWordSetting'
  }

  public setInvoiceTerm(term: InvoiceTerm): this {
    if (term === InvoiceTerm.All) {
      throw new EcPayError('InvoiceTerm must be between 1 and 6 (cannot be All).')
    }
    this.data.InvoiceTerm = term
    return this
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

    // Check range (current or next year)
    const currentYear = new Date().getFullYear()
    const currentRoc = currentYear - 1911
    const yearVal = parseInt(yearStr, 10)

    // Note: PHP SDK logic allows current and next year.
    // It compares yearVal with currentRoc and currentRoc+1.
    // We'll mimic this, assuming system time is correct.
    if (yearVal < currentRoc || yearVal > currentRoc + 1) {
      throw new EcPayError('InvoiceYear can only be current or next year.')
    }

    return yearStr.padStart(3, '0')
  }

  public setInvType(type: InvType): this {
    this.data.InvType = type
    return this
  }

  public setInvoiceHeader(header: string): this {
    if (!/^[A-Z]{2}$/.test(header)) {
      throw new EcPayError('InvoiceHeader must contain exactly two letters.')
    }
    this.data.InvoiceHeader = header
    return this
  }

  public setInvoiceStart(start: string): this {
    if (!/^\d{8}$/.test(start)) throw new EcPayError('InvoiceStart must be exactly 8 digits.')
    const suffix = start.slice(-2)
    if (suffix !== '00' && suffix !== '50')
      throw new EcPayError('InvoiceStart must end with 00 or 50.')
    this.data.InvoiceStart = start
    return this
  }

  public setInvoiceEnd(end: string): this {
    if (!/^\d{8}$/.test(end)) throw new EcPayError('InvoiceEnd must be exactly 8 digits.')
    const suffix = end.slice(-2)
    if (suffix !== '49' && suffix !== '99')
      throw new EcPayError('InvoiceEnd must end with 49 or 99.')
    this.data.InvoiceEnd = end
    return this
  }

  public setInvoiceRange(start: string, end: string): this {
    this.setInvoiceStart(start)
    this.setInvoiceEnd(end)
    return this
  }

  validate(): void {
    const d = this.data
    if (!d.InvoiceTerm) throw new EcPayError('InvoiceTerm is required.')
    if (!d.InvoiceYear) throw new EcPayError('InvoiceYear is required.')
    if (!d.InvoiceHeader) throw new EcPayError('InvoiceHeader is required.')

    if (d.InvoiceStart && d.InvoiceEnd) {
      if (parseInt(d.InvoiceEnd) <= parseInt(d.InvoiceStart)) {
        throw new EcPayError('InvoiceEnd must be greater than InvoiceStart.')
      }

      const sSuffix = d.InvoiceStart.slice(-2)
      const eSuffix = d.InvoiceEnd.slice(-2)

      const valid = (sSuffix === '00' && eSuffix === '49') || (sSuffix === '50' && eSuffix === '99')
      if (!valid) throw new EcPayError('Invoice range must be 00-49 or 50-99 pair.')
    } else {
      throw new EcPayError('InvoiceStart and InvoiceEnd are required.')
    }
  }
}
