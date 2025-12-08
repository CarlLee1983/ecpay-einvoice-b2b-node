export interface ICommand {
  getRequestPath(): string
  getPayload(): Record<string, any>
  validate(): void
  setMerchantID(merchantID: string): void
}
