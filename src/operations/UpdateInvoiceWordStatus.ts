import { Content } from '../base/Content'
import { InvoiceWordStatus } from '../enums/InvoiceWordStatus'
import { EcPayError } from '../errors/EcPayError'

export class UpdateInvoiceWordStatus extends Content {
  constructor() {
    super()
    this.data = {
      InvoiceStatus: InvoiceWordStatus.Enabled,
    }
  }

  getRequestPath(): string {
    return '/B2BInvoice/UpdateInvoiceWordStatus'
  }

  public setTrackID(id: string): this {
    if (id.length > 10) throw new EcPayError('TrackID cannot exceed 10 characters.')
    this.data.TrackID = id.trim()
    return this
  }

  public setInvoiceStatus(status: InvoiceWordStatus): this {
    this.data.InvoiceStatus = status
    return this
  }

  public enable(): this {
    return this.setInvoiceStatus(InvoiceWordStatus.Enabled)
  }

  public disable(): this {
    return this.setInvoiceStatus(InvoiceWordStatus.Disabled)
  }

  public suspend(): this {
    return this.setInvoiceStatus(InvoiceWordStatus.Suspended)
  }

  validate(): void {
    const d = this.data
    if (!d.TrackID) throw new EcPayError('TrackID is required.')
    if (d.InvoiceStatus === undefined) throw new EcPayError('InvoiceStatus is required.')
  }
}
