export class EcPayError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'EcPayError'
  }
}
