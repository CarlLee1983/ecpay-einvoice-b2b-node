import { EcPayError } from './EcPayError'

export class PayloadError extends EcPayError {
  constructor(message: string) {
    super(message)
    this.name = 'PayloadError'
  }
}
