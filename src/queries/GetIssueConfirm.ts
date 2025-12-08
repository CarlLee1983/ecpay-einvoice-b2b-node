import { Content } from '../base/Content'
import { B2BInvoiceCategory } from '../enums/B2BInvoiceCategory'
import { EcPayError } from '../errors/EcPayError'

export class GetIssueConfirm extends Content {
  constructor() {
    super()
    this.data = {
      InvoiceCategory: '',
      InvoiceNumber: '',
      InvoiceDate: '',
      RelateNumber: '',
      Seller_Identifier: '',
      Buyer_Identifier: '',
      InvoiceDateBegin: '',
      InvoiceDateEnd: '',
      InvoiceNumberBegin: '',
      InvoiceNumberEnd: '',
      Issue_Status: '',
      Invalid_Status: '',
      ExchangeMode: '',
      ExchangeStatus: '',
      Upload_Status: '',
    }
  }

  getRequestPath(): string {
    return '/B2BInvoice/GetIssueConfirm'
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

  public setSellerIdentifier(id: string): this {
    if (id && !/^\d{8}$/.test(id)) {
      throw new EcPayError('Seller_Identifier must be exactly 8 digits.')
    }
    this.data.Seller_Identifier = id
    return this
  }

  public setBuyerIdentifier(id: string): this {
    if (id && !/^\d{8}$/.test(id)) {
      throw new EcPayError('Buyer_Identifier must be exactly 8 digits.')
    }
    this.data.Buyer_Identifier = id
    return this
  }

  public setInvoiceDateRange(begin: string, end: string): this {
    if (begin && !/^\d{4}-\d{2}-\d{2}$/.test(begin))
      throw new EcPayError('InvoiceDateBegin must be in yyyy-mm-dd format.')
    if (end && !/^\d{4}-\d{2}-\d{2}$/.test(end))
      throw new EcPayError('InvoiceDateEnd must be in yyyy-mm-dd format.')
    this.data.InvoiceDateBegin = begin
    this.data.InvoiceDateEnd = end
    return this
  }

  public setInvoiceNumberRange(begin: string, end: string): this {
    if (begin && !/^\d{8}$/.test(begin))
      throw new EcPayError('InvoiceNumberBegin must be exactly 8 digits.')
    if (end && !/^\d{8}$/.test(end))
      throw new EcPayError('InvoiceNumberEnd must be exactly 8 digits.')
    this.data.InvoiceNumberBegin = begin
    this.data.InvoiceNumberEnd = end
    return this
  }

  public setIssueStatus(status: string): this {
    // 0: Rejected, 1: Issued
    if (status !== '' && !['0', '1'].includes(status))
      throw new EcPayError('Issue_Status must be 0 or 1.')
    this.data.Issue_Status = status
    return this
  }

  public setInvalidStatus(status: string): this {
    // 0: Not Invalid, 1: Invalid
    if (status !== '' && !['0', '1'].includes(status))
      throw new EcPayError('Invalid_Status must be 0 or 1.')
    this.data.Invalid_Status = status
    return this
  }

  public setExchangeMode(mode: string): this {
    // 0: Archive, 1: Exchange
    if (mode !== '' && !['0', '1'].includes(mode))
      throw new EcPayError('ExchangeMode must be 0 or 1.')
    this.data.ExchangeMode = mode
    return this
  }

  public setExchangeStatus(status: string): this {
    if (status !== '' && !['0', '1'].includes(status))
      throw new EcPayError('ExchangeStatus must be 0 or 1.')
    this.data.ExchangeStatus = status
    return this
  }

  public setUploadStatus(status: string): this {
    if (status !== '' && !['0', '1', '2'].includes(status))
      throw new EcPayError('Upload_Status must be 0, 1, or 2.')
    this.data.Upload_Status = status
    return this
  }

  validate(): void {
    const d = this.data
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
