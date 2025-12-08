import { Content } from '../base/Content'
import { MaintainAction } from '../enums/MaintainAction'
import { CustomerType } from '../enums/CustomerType'
import { ExchangeMode } from '../enums/ExchangeMode'
import { EcPayError } from '../errors/EcPayError'

export class MaintainMerchantCustomerData extends Content {
  constructor() {
    super()
    this.data = {
      // Defaults
      Action: undefined,
      CustomerNumber: '',
      Identifier: '',
      type: '', // Note: lowercase as per PHP SDK source
      CompanyName: '',
      Address: '',
      TelephoneNumber: '',
      TradingSlang: '',
      ExchangeMode: '',
      EmailAddress: '',
      SalesName: '',
      ContactAddress: '',
    }
  }

  getRequestPath(): string {
    return '/B2BInvoice/MaintainMerchantCustomerData'
  }

  // --- Setters ---

  public setAction(action: MaintainAction): this {
    this.data.Action = action
    return this
  }

  public add(): this {
    return this.setAction(MaintainAction.Add)
  }

  public update(): this {
    return this.setAction(MaintainAction.Update)
  }

  public delete(): this {
    return this.setAction(MaintainAction.Delete)
  }

  public setCustomerNumber(number: string): this {
    if (number.length > 20) throw new EcPayError('CustomerNumber cannot exceed 20 characters.')
    this.data.CustomerNumber = number
    return this
  }

  public setIdentifier(id: string): this {
    if (!/^\d{8}$/.test(id)) {
      throw new EcPayError('Identifier must be exactly 8 digits.')
    }
    this.data.Identifier = id
    return this
  }

  public setType(type: CustomerType): this {
    this.data.type = type
    return this
  }

  public asBuyer(): this {
    return this.setType(CustomerType.Buyer)
  }

  public asSeller(): this {
    return this.setType(CustomerType.Seller)
  }

  public asBoth(): this {
    return this.setType(CustomerType.Both)
  }

  public setCompanyName(name: string): this {
    this.data.CompanyName = name.trim()
    return this
  }

  public setAddress(addr: string): this {
    this.data.Address = addr.trim()
    return this
  }

  public setTelephoneNumber(tel: string): this {
    this.data.TelephoneNumber = tel.trim()
    return this
  }

  public setTradingSlang(slang: string): this {
    this.data.TradingSlang = slang.trim()
    return this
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

  public setEmailAddress(emails: string | string[]): this {
    const emailStr = Array.isArray(emails) ? emails.join(';') : emails
    const trimmed = emailStr.trim()

    if (trimmed.length > 200) throw new EcPayError('EmailAddress cannot exceed 200 characters.')

    // Validate each email
    if (trimmed) {
      const list = trimmed.split(';')
      for (const email of list) {
        if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
          throw new EcPayError(`Invalid email format: ${email}`)
        }
      }
    }

    this.data.EmailAddress = trimmed
    return this
  }

  public setSalesName(name: string): this {
    if (name.length > 20) throw new EcPayError('SalesName cannot exceed 20 characters.')
    this.data.SalesName = name.trim()
    return this
  }

  public setContactAddress(addr: string): this {
    if (addr.length > 100) throw new EcPayError('ContactAddress cannot exceed 100 characters.')
    this.data.ContactAddress = addr.trim()
    return this
  }

  // --- Validation ---

  validate(): void {
    const d = this.data
    if (!d.Action) throw new EcPayError('Action is required.')
    if (!d.Identifier) throw new EcPayError('Identifier is required.')
    if (!d.type) throw new EcPayError('type is required.')
    if (!d.EmailAddress) throw new EcPayError('EmailAddress is required.')

    if (d.Action === MaintainAction.Add && d.ExchangeMode === '') {
      throw new EcPayError('ExchangeMode cannot be empty when adding.')
    }
  }
}
