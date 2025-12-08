import { Content } from '../base/Content'
import { ConfirmAction } from '../enums/ConfirmAction'
import { EcPayError } from '../errors/EcPayError'

export class InvalidConfirm extends Content {
  constructor() {
    super()
    this.data = {
      ConfirmAction: ConfirmAction.Confirm,
    }
  }

  getRequestPath(): string {
    return '/B2BInvoice/InvalidConfirm'
  }

  public setInvoiceNumber(number: string): this {
    if (!/^[A-Z]{2}\d{8}$/.test(number)) {
      throw new EcPayError('InvoiceNumber must be 2 letters followed by 8 digits.')
    }
    this.data.InvoiceNumber = number
    return this
  }

  // Using base setInvoiceDate

  public setConfirmAction(action: ConfirmAction): this {
    this.data.ConfirmAction = action
    return this
  }

  public confirm(): this {
    return this.setConfirmAction(ConfirmAction.Confirm)
  }

  public reject(reason: string = ''): this {
    this.setConfirmAction(ConfirmAction.Reject)
    if (reason) this.setRejectReason(reason)
    return this
  }

  public setRejectReason(reason: string): this {
    if (reason.length > 200) throw new EcPayError('RejectReason cannot exceed 200 characters.')
    this.data.RejectReason = reason.trim()
    return this
  }

  validate(): void {
    const d = this.data
    if (!d.InvoiceNumber) throw new EcPayError('InvoiceNumber is required.')
    if (!d.InvoiceDate) throw new EcPayError('InvoiceDate is required.')
    if (!d.ConfirmAction) throw new EcPayError('ConfirmAction is required.')
  }
}
