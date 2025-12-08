import { Content } from '../base/Content'
import { ItemCollection } from '../dto/ItemCollection'
import { AllowanceItem } from '../dto/AllowanceItem'
import { EcPayError } from '../errors/EcPayError'

export class Allowance extends Content {
  private items: ItemCollection

  constructor() {
    super()
    this.items = new ItemCollection()
    this.data = {
      AllowanceAmount: 0,
      TaxAmount: 0,
      Items: [],
    }
  }

  getRequestPath(): string {
    return '/B2BInvoice/Allowance'
  }

  // --- Setters ---

  public setAllowanceDate(date: string): this {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      throw new EcPayError('AllowanceDate must be in yyyy-mm-dd format.')
    }
    this.data.AllowanceDate = date
    return this
  }

  public setInvoiceNumber(number: string): this {
    if (!/^[A-Z]{2}\d{8}$/.test(number)) {
      throw new EcPayError('InvoiceNumber must be 2 letters followed by 8 digits.')
    }
    this.data.InvoiceNumber = number
    return this
  }

  /**
   * Alias for setInvoiceDate (defined in base Content but we might want to expose it clearly or reuse base)
   * The base Content already has setInvoiceDate.
   * However, `Issue.php` (and B2C) sometimes redefine/override it or use base.
   * Base Content `setInvoiceDate` sets `this.data.InvoiceDate`.
   * Allowance needs `InvoiceDate` (original invoice date).
   * So base method works fine.
   */

  public setBuyerIdentifier(identifier: string): this {
    if (!/^\d{8}$/.test(identifier)) {
      throw new EcPayError('Buyer_Identifier must be 8 digits.')
    }
    this.data.Buyer_Identifier = identifier
    return this
  }

  public setBuyerName(name: string): this {
    const trimmed = name.trim()
    if (!trimmed) throw new EcPayError('Buyer_Name cannot be empty.')
    if (trimmed.length > 60) throw new EcPayError('Buyer_Name cannot exceed 60 characters.')
    this.data.Buyer_Name = trimmed
    return this
  }

  public setAllowanceAmount(amount: number): this {
    if (amount <= 0) throw new EcPayError('AllowanceAmount must be greater than 0.')
    this.data.AllowanceAmount = amount
    return this
  }

  public setTaxAmount(amount: number): this {
    if (amount < 0) throw new EcPayError('TaxAmount cannot be negative.')
    this.data.TaxAmount = amount
    return this
  }

  public addItem(item: AllowanceItem): this {
    this.items.add(item)
    return this
  }

  // --- Validation ---

  validate(): void {
    const d = this.data
    if (!d.RelateNumber) throw new EcPayError('RelateNumber is required.')
    if (!d.AllowanceDate) throw new EcPayError('AllowanceDate is required.')
    if (!d.InvoiceNumber) throw new EcPayError('InvoiceNumber is required.')
    if (!d.InvoiceDate) throw new EcPayError('InvoiceDate is required.') // Original invoice date
    if (!d.Buyer_Identifier) throw new EcPayError('Buyer_Identifier is required.')
    if (!d.Buyer_Name) throw new EcPayError('Buyer_Name is required.')
    if (!d.AllowanceAmount || d.AllowanceAmount <= 0)
      throw new EcPayError('AllowanceAmount must be greater than 0.')

    if (this.items.getItems().length === 0) {
      throw new EcPayError('At least one item is required.')
    }

    this.data.Items = this.items.toPayload()
  }
}
