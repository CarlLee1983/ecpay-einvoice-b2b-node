import { Content } from '../base/Content'
import { B2BInvoiceCategory } from '../enums/B2BInvoiceCategory'
import { EcPayError } from '../errors/EcPayError'

export class GetIssue extends Content {
  constructor() {
    super()
    this.data = {
      InvoiceCategory: '',
      InvoiceNumber: '',
      InvoiceDate: '',
      RelateNumber: '',
    }
  }

  getRequestPath(): string {
    return '/B2BInvoice/GetIssue'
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

  public setInvoiceNumber(number: string): this {
    const trimmed = number.trim().toUpperCase()
    if (trimmed && !/^[A-Z]{2}\d{8}$/.test(trimmed)) {
      throw new EcPayError('InvoiceNumber must be 2 letters followed by 8 digits.')
    }
    this.data.InvoiceNumber = trimmed
    return this
  }

  public setInvoiceDate(date: string): this {
    if (date && !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      throw new EcPayError('InvoiceDate must be in yyyy-mm-dd format.')
    }
    this.data.InvoiceDate = date
    return this
  }

  public setRelateNumber(number: string): this {
    if (number.length > 20) throw new EcPayError('RelateNumber cannot exceed 20 characters.')
    this.data.RelateNumber = number.trim()
    return this
  }

  validate(): void {
    const d = this.data
    // Check strict null/undefined/empty, allowing 0 (Sales)
    if (d.InvoiceCategory === '' || d.InvoiceCategory === undefined || d.InvoiceCategory === null) {
      throw new EcPayError('InvoiceCategory cannot be empty.')
    }

    if (!d.InvoiceNumber && !d.RelateNumber) {
      throw new EcPayError('Either InvoiceNumber or RelateNumber must be provided.')
    }

    if (d.InvoiceNumber && !d.InvoiceDate) {
      throw new EcPayError('InvoiceDate is required when InvoiceNumber is provided.')
    }
  }
}
