import { Content } from '../base/Content'
import { B2BInvoiceCategory } from '../enums/B2BInvoiceCategory'
import { EcPayError } from '../errors/EcPayError'

export class Reject extends Content {
  constructor() {
    super()
    this.data = {
      InvoiceCategory: B2BInvoiceCategory.Sales,
    }
  }

  getRequestPath(): string {
    return '/B2BInvoice/Reject'
  }

  // --- Setters ---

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
    if (!/^[A-Z]{2}\d{8}$/.test(number)) {
      throw new EcPayError('InvoiceNumber must be 2 letters followed by 8 digits.')
    }
    this.data.InvoiceNumber = number
    return this
  }

  // Using base setInvoiceDate

  public setRejectReason(reason: string): this {
    const trimmed = reason.trim()
    if (!trimmed) throw new EcPayError('RejectReason cannot be empty.')
    if (trimmed.length > 200) throw new EcPayError('RejectReason cannot exceed 200 characters.')
    this.data.RejectReason = trimmed
    return this
  }

  // --- Validation ---

  validate(): void {
    const d = this.data

    if (!d.InvoiceNumber) throw new EcPayError('InvoiceNumber is required.')
    if (!d.InvoiceDate) throw new EcPayError('InvoiceDate is required.')
    if (!d.RejectReason) throw new EcPayError('RejectReason is required.')
  }
}
