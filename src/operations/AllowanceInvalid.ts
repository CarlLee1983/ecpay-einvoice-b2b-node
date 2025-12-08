import { Content } from '../base/Content'
import { B2BInvoiceCategory } from '../enums/B2BInvoiceCategory'
import { EcPayError } from '../errors/EcPayError'

export class AllowanceInvalid extends Content {
  constructor() {
    super()
    this.data = {
      InvoiceCategory: B2BInvoiceCategory.Sales,
    }
  }

  getRequestPath(): string {
    return '/B2BInvoice/AllowanceInvalid'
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
    if (!/^[A-Z]{2}\d{8}\d{4}$/.test(number)) {
      throw new EcPayError(
        'AllowanceNumber must be 14 characters (2 letters + 8 digits + 4 digits).'
      )
    }
    this.data.AllowanceNumber = number
    return this
  }

  public setAllowanceDate(date: string): this {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      throw new EcPayError('AllowanceDate must be in yyyy-mm-dd format.')
    }
    this.data.AllowanceDate = date
    return this
  }

  public setInvalidReason(reason: string): this {
    const trimmed = reason.trim()
    if (!trimmed) throw new EcPayError('InvalidReason cannot be empty.')
    if (trimmed.length > 200) throw new EcPayError('InvalidReason cannot exceed 200 characters.')
    this.data.InvalidReason = trimmed
    return this
  }

  validate(): void {
    const d = this.data
    if (!d.AllowanceNumber) throw new EcPayError('AllowanceNumber is required.')
    if (!d.AllowanceDate) throw new EcPayError('AllowanceDate is required.')
    if (!d.InvalidReason) throw new EcPayError('InvalidReason is required.')
  }
}
