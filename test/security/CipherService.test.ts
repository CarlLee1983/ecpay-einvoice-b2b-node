import { describe, it } from 'node:test'
import assert from 'node:assert'
import { CipherService } from '../../src/security/CipherService'
import { EncryptionError } from '../../src/errors/EncryptionError'

describe('CipherService', () => {
    // 32-byte key is not required for aes-128-cbc, it needs 16 bytes (128 bits). 
    // Wait, source code says 'aes-128-cbc'. That requires 16 bytes key.
    // If we provide longer, node crypto might truncate or error depending on version/implementation, 
    // but usually AES-128 takes 16 bytes.
    // Let's check constructor. It accepts any string, but crypto will complain if length is wrong.
    // However, PHP/NET usually pad or hash the key. The code uses raw key.
    // Let's use 16 chars for 128 bit.
    const validKey = '1234567890123456'
    const validIV = '1234567890123456'

    it('should throw error if key is empty', () => {
        assert.throws(() => new CipherService('', validIV), EncryptionError)
    })

    it('should throw error if iv is empty', () => {
        assert.throws(() => new CipherService(validKey, ''), EncryptionError)
    })

    it('should encrypt and decrypt successfully', () => {
        const service = new CipherService(validKey, validIV)
        const plainText = 'Hello World'
        const encrypted = service.encrypt(plainText)
        assert.strictEqual(typeof encrypted, 'string')
        assert.notStrictEqual(encrypted, plainText)

        const decrypted = service.decrypt(encrypted)
        assert.strictEqual(decrypted, plainText)
    })

    it('should handle special characters', () => {
        const service = new CipherService(validKey, validIV)
        const plainText = '中文測試 !@#$%^&*()'
        const encrypted = service.encrypt(plainText)
        const decrypted = service.decrypt(encrypted)
        assert.strictEqual(decrypted, plainText)
    })

    it('should throw error on invalid decrypt data', () => {
        const service = new CipherService(validKey, validIV)
        assert.throws(() => service.decrypt('InvalidBase64'), EncryptionError)
    })

    it('should throw error on empty decrypt data', () => {
        const service = new CipherService(validKey, validIV)
        assert.throws(() => service.decrypt(''), EncryptionError)
    })
})
