import { Content } from '../base/Content'
import { ConfirmAction } from '../enums/ConfirmAction'
import { EcPayError } from '../errors/EcPayError'

export class AllowanceInvalidConfirm extends Content {
  constructor() {
    super()
    this.data = {
      ConfirmAction: ConfirmAction.Confirm,
    }
  }

  getRequestPath(): string {
    return '/B2BInvoice/AllowanceInvalidConfirm'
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
    if (!d.AllowanceNumber) throw new EcPayError('AllowanceNumber is required.')
    if (!d.AllowanceDate) throw new EcPayError('AllowanceDate is required.')
    if (!d.ConfirmAction) throw new EcPayError('ConfirmAction is required.')
  }
}
