import { Content } from '../base/Content'
import { B2BInvoiceCategory } from '../enums/B2BInvoiceCategory'
import { EcPayError } from '../errors/EcPayError'

export class Invalid extends Content {
  constructor() {
    super()
    this.data = {
      InvoiceCategory: B2BInvoiceCategory.Sales,
    }
  }

  getRequestPath(): string {
    return '/B2BInvoice/Invalid'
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

  public setInvalidReason(reason: string): this {
    const trimmed = reason.trim()
    if (!trimmed) throw new EcPayError('InvalidReason cannot be empty.')
    if (trimmed.length > 200) throw new EcPayError('InvalidReason cannot exceed 200 characters.')
    this.data.InvalidReason = trimmed
    return this
  }

  // --- Validation ---

  validate(): void {
    const d = this.data
    // Note: RelateNumber is NOT required for Invalid/Reject in PHP impl?
    // Let's check PHP Invalid.php validation.
    // It checks InvoiceCategory, InvoiceNumber, InvoiceDate, InvalidReason.
    // It calls validatorBaseParam() which checks MerchantID.
    // It does NOT check RelateNumber.

    if (!d.InvoiceNumber) throw new EcPayError('InvoiceNumber is required.')
    if (!d.InvoiceDate) throw new EcPayError('InvoiceDate is required.')
    if (!d.InvalidReason) throw new EcPayError('InvalidReason is required.')
  }
}
