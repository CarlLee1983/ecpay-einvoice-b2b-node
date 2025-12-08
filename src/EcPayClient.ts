import { Content } from './base/Content'
import { PayloadEncoder } from './security/PayloadEncoder'
import { EcPayError } from './errors/EcPayError'

export class EcPayClient {
  private requestServer: string
  private hashKey: string
  private hashIV: string
  private payloadEncoder: PayloadEncoder

  constructor(server: string, hashKey: string, hashIV: string) {
    this.requestServer = server.replace(/\/$/, '') // Remove trailing slash
    this.hashKey = hashKey
    this.hashIV = hashIV
    this.payloadEncoder = new PayloadEncoder(undefined, hashKey, hashIV)
  }

  /**
   * 發送請求
   */
  public async send(command: Content): Promise<Record<string, any>> {
    // 1. 設定 MerchantID (通常依賴 HashKey/IV 對應的 MerchantID，但此處需由使用者在 command 或 Client 設定？)
    // PHP SDK 似乎是 command 內含 MerchantID。
    // 在這裡我們先假設 command 已有或需要注入。
    // Wait, PHP client doesn't hold MerchantID?
    // Checking PHP EcPayClient: it doesn't seem to set MerchantID. It only sets HashKey/IV.
    // The Command itself must have MerchantID set by the user.
    // But `Content.php` validates `MerchantID`.
    // User must set `MerchantID` on the Command instance before sending.

    // 2. 取得原始 Payload
    const payload = command.getPayload()

    // 3. 加密 Payload
    const encryptedPayload = this.payloadEncoder.encodePayload(payload)

    // 4. 發送 HTTP 請求
    const url = `${this.requestServer}${command.getRequestPath()}`

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(encryptedPayload),
      })

      if (!response.ok) {
        throw new EcPayError(`HTTP Error: ${response.status} ${response.statusText}`)
      }

      const responseBody = (await response.json()) as Record<string, any>

      // 5. 解密回應
      if (responseBody.Data) {
        return this.payloadEncoder.decodeData(responseBody.Data)
      } else {
        // 若沒有 Data 欄位，可能是錯誤訊息或非加密回應
        return responseBody
      }
    } catch (error) {
      if (error instanceof EcPayError) {
        throw error
      }
      throw new EcPayError(
        `Request failed: ${error instanceof Error ? error.message : String(error)}`
      )
    }
  }
}
