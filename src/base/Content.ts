import { ICommand } from '../interfaces/ICommand'
import { EcPayError } from '../errors/EcPayError'

export abstract class Content implements ICommand {
  protected merchantID: string = ''
  protected data: Record<string, any> = {}

  /**
   * 設定 MerchantID (由 Client 呼叫)
   */
  public setMerchantID(merchantID: string): void {
    this.merchantID = merchantID
  }

  /**
   * 取得 API 路徑
   */
  abstract getRequestPath(): string

  /**
   * 驗證參數
   */
  abstract validate(): void

  /**
   * 取得完整 Payload (包含 MerchantID 和 Data)
   */
  public getPayload(): Record<string, any> {
    this.validate()

    if (!this.merchantID) {
      throw new EcPayError('MerchantID is not set.')
    }

    return {
      MerchantID: this.merchantID,
      Data: this.data,
    }
  }

  /**
   * 設定關聯單號 (共用參數)
   */
  public setRelateNumber(relateNumber: string): this {
    if (relateNumber.length > 30) {
      throw new EcPayError('RelateNumber cannot exceed 30 characters.')
    }
    this.data.RelateNumber = relateNumber
    return this
  }

  /**
   * 設定發票日期 (共用參數)
   * @param date 格式 yyyy-mm-dd
   */
  public setInvoiceDate(date: string): this {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      throw new EcPayError('InvoiceDate must be in yyyy-mm-dd format.')
    }
    this.data.InvoiceDate = date
    return this
  }
}
