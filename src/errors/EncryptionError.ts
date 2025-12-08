import { EcPayError } from './EcPayError'

export class EncryptionError extends EcPayError {
  constructor(message: string) {
    super(message)
    this.name = 'EncryptionError'
  }
}
