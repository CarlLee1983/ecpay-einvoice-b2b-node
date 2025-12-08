import { Content } from '../base/Content'
import { B2BInvoiceCategory } from '../enums/B2BInvoiceCategory'
import { EcPayError } from '../errors/EcPayError'

export class GetAllowance extends Content {
  constructor() {
    super()
    this.data = {
      // PHP SDK initContent defaults:
      // MerchantID from this.merchantID
      // InvoiceCategory: '' (but must be valid)
      // AllowanceNumber: ''
      // AllowanceDate: ''
      // RelateNumber: ''
      InvoiceCategory: '',
      AllowanceNumber: '',
      AllowanceDate: '',
      RelateNumber: '',
    }
  }

  getRequestPath(): string {
    return '/B2BInvoice/GetAllowance'
  }

  public setInvoiceCategory(category: B2BInvoiceCategory): this {
    this.data.InvoiceCategory = category
    return this
  }

  public salesInvoice(): this {
    return this.setInvoiceCategory(B2BInvoiceCategory.Sales)
  }

  public purchaseInvoice(): this {
    return this.setInvoiceCategory(B2BInvoiceCategory.Purchase)
  }

  public setAllowanceNumber(number: string): this {
    const trimmed = number.trim().toUpperCase()
    if (trimmed && !/^[A-Z]{2}\d{8}\d{4}$/.test(trimmed)) {
      throw new EcPayError(
        'AllowanceNumber must be 14 characters (2 letters + 8 digits + 4 digits).'
      )
    }
    this.data.AllowanceNumber = trimmed
    return this
  }

  public setAllowanceDate(date: string): this {
    if (date && !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      throw new EcPayError('AllowanceDate must be in yyyy-mm-dd format.')
    }
    this.data.AllowanceDate = date
    return this
  }

  public setRelateNumber(number: string): this {
    if (number.length > 20) throw new EcPayError('RelateNumber cannot exceed 20 characters.')
    this.data.RelateNumber = number.trim()
    return this
  }

  validate(): void {
    const d = this.data
    if (d.InvoiceCategory === '' || d.InvoiceCategory === undefined || d.InvoiceCategory === null) {
      throw new EcPayError('InvoiceCategory cannot be empty.')
    }
    // Check enum validity if we had strict enum checking not in TS type system, but TS handles it if passed correctly.
    // However, since we defined it as string initially to match PHP blank default, we check value.
    // Actually enum values are 0(Sales), 1(Purchase). empty string is invalid.

    // Logic: Either AllowanceNumber or RelateNumber
    if (!d.AllowanceNumber && !d.RelateNumber) {
      throw new EcPayError('Either AllowanceNumber or RelateNumber must be provided.')
    }

    if (d.AllowanceNumber && !d.AllowanceDate) {
      throw new EcPayError('AllowanceDate is required when AllowanceNumber is provided.')
    }

    // Regex checks already done in setters, but might double check if set manually (unlikely in this pattern).
  }
}
