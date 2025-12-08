import { Content } from '../base/Content'
import { ItemCollection } from '../dto/ItemCollection'
import { InvoiceItem } from '../dto/InvoiceItem'
import { InvType } from '../enums/InvType'
import { ExchangeMode } from '../enums/ExchangeMode'
import { TaxType, isGeneralInvoiceType, isSpecialInvoiceType } from '../enums/TaxType'
import { ZeroTaxRate } from '../enums/ZeroTaxRate'
import { SpecialTaxType } from '../enums/SpecialTaxType'
import { EcPayError } from '../errors/EcPayError'

export class IssueInvoice extends Content {
  private items: ItemCollection

  constructor() {
    super()
    this.items = new ItemCollection()
    this.data = {
      // Defaults
      InvType: InvType.General,
      ExchangeMode: ExchangeMode.Exchange,
      TaxType: TaxType.Taxable,
      SalesAmount: 0,
      TaxAmount: 0,
      TotalAmount: 0,
      Items: [],
    }
  }

  getRequestPath(): string {
    return '/B2BInvoice/Issue'
  }

  // --- Setters ---

  public setInvType(type: InvType): this {
    this.data.InvType = type
    return this
  }

  public generalInvoice(): this {
    return this.setInvType(InvType.General)
  }

  public specialInvoice(): this {
    return this.setInvType(InvType.Special)
  }

  public setExchangeMode(mode: ExchangeMode): this {
    this.data.ExchangeMode = mode
    return this
  }

  public archiveMode(): this {
    return this.setExchangeMode(ExchangeMode.Archive)
  }

  public exchangeMode(): this {
    return this.setExchangeMode(ExchangeMode.Exchange)
  }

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

  public setBuyerAddress(address: string): this {
    if (address.length > 100) throw new EcPayError('Buyer_Address cannot exceed 100 characters.')
    this.data.Buyer_Address = address
    return this
  }

  public setBuyerTelephoneNumber(tel: string): this {
    if (tel.length > 26) throw new EcPayError('Buyer_TelephoneNumber cannot exceed 26 characters.')
    this.data.Buyer_TelephoneNumber = tel
    return this
  }

  public setBuyerFacsimileNumber(fax: string): this {
    if (fax.length > 26) throw new EcPayError('Buyer_FacsimileNumber cannot exceed 26 characters.')
    this.data.Buyer_FacsimileNumber = fax
    return this
  }

  public setBuyerEmailAddress(email: string): this {
    if (email) {
      // Simple regex for email validation
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        throw new EcPayError('Buyer_EmailAddress format is invalid.')
      }
      if (email.length > 80) throw new EcPayError('Buyer_EmailAddress cannot exceed 80 characters.')
    }
    this.data.Buyer_EmailAddress = email
    return this
  }

  public setBuyerCustomerNumber(num: string): this {
    if (num.length > 20) throw new EcPayError('Buyer_CustomerNumber cannot exceed 20 characters.')
    this.data.Buyer_CustomerNumber = num
    return this
  }

  public setBuyerRoleRemark(remark: string): this {
    if (remark.length > 40) throw new EcPayError('Buyer_RoleRemark cannot exceed 40 characters.')
    this.data.Buyer_RoleRemark = remark
    return this
  }

  public setSellerCustomerNumber(num: string): this {
    if (num.length > 20) throw new EcPayError('Seller_CustomerNumber cannot exceed 20 characters.')
    this.data.Seller_CustomerNumber = num
    return this
  }

  public setSellerRoleRemark(remark: string): this {
    if (remark.length > 40) throw new EcPayError('Seller_RoleRemark cannot exceed 40 characters.')
    this.data.Seller_RoleRemark = remark
    return this
  }

  public setTaxType(type: TaxType): this {
    this.data.TaxType = type
    return this
  }

  public taxable(): this {
    return this.setTaxType(TaxType.Taxable)
  }

  public zeroTax(reason: ZeroTaxRate): this {
    this.setTaxType(TaxType.ZeroTax)
    this.data.ZeroTaxRateReason = reason
    return this
  }

  public taxFree(): this {
    return this.setTaxType(TaxType.TaxFree)
  }

  public specialTax(specialType: SpecialTaxType): this {
    this.setTaxType(TaxType.SpecialTax)
    this.data.SpecialTaxType = specialType
    return this
  }

  public setZeroTaxRateReason(reason: ZeroTaxRate): this {
    this.data.ZeroTaxRateReason = reason
    return this
  }

  public setSpecialTaxType(type: SpecialTaxType): this {
    this.data.SpecialTaxType = type
    return this
  }

  public setTaxRate(rate: number): this {
    this.data.TaxRate = rate
    return this
  }

  public setSalesAmount(amount: number): this {
    if (amount < 0) throw new EcPayError('SalesAmount cannot be negative.')
    this.data.SalesAmount = amount
    return this
  }

  public setTaxAmount(amount: number): this {
    if (amount < 0) throw new EcPayError('TaxAmount cannot be negative.')
    this.data.TaxAmount = amount
    return this
  }

  public setTotalAmount(amount: number): this {
    if (amount < 0) throw new EcPayError('TotalAmount cannot be negative.')
    this.data.TotalAmount = amount
    return this
  }

  public setAmounts(salesAmount: number, taxAmount: number, totalAmount: number): this {
    this.setSalesAmount(salesAmount)
    this.setTaxAmount(taxAmount)
    this.setTotalAmount(totalAmount)
    return this
  }

  public setMainRemark(remark: string): this {
    if (remark.length > 200) throw new EcPayError('MainRemark cannot exceed 200 characters.')
    this.data.MainRemark = remark
    return this
  }

  public addItem(item: InvoiceItem): this {
    this.items.add(item)
    return this
  }

  // --- Validation ---

  validate(): void {
    const d = this.data
    if (!d.RelateNumber) throw new EcPayError('RelateNumber is required.')
    if (!d.InvoiceDate) throw new EcPayError('InvoiceDate is required.')
    if (!d.Buyer_Identifier) throw new EcPayError('Buyer_Identifier is required.')
    if (!d.Buyer_Name) throw new EcPayError('Buyer_Name is required.')

    // Tax Type validation
    const invType = d.InvType
    const taxType = d.TaxType

    if (invType === InvType.General && !isGeneralInvoiceType(taxType)) {
      throw new EcPayError('For InvType 07, TaxType must be 1, 2, or 3.')
    }
    if (invType === InvType.Special && !isSpecialInvoiceType(taxType)) {
      throw new EcPayError('For InvType 08, TaxType must be 3 or 4.')
    }

    if (taxType === TaxType.ZeroTax && !d.ZeroTaxRateReason) {
      throw new EcPayError('ZeroTaxRateReason is required when TaxType is 2 (ZeroTax).')
    }
    if (taxType === TaxType.SpecialTax && !d.SpecialTaxType) {
      throw new EcPayError('SpecialTaxType is required when TaxType is 4 (SpecialTax).')
    }

    if (d.TotalAmount <= 0) throw new EcPayError('TotalAmount must be greater than 0.')

    if (this.items.getItems().length === 0) {
      throw new EcPayError('At least one item is required.')
    }

    // Set Items to Data before returning
    this.data.Items = this.items.toPayload()
  }
}
