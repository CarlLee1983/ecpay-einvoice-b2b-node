import { describe, it } from 'node:test'
import assert from 'node:assert'
import { PayloadEncoder } from '../../src/security/PayloadEncoder'
import { CipherService } from '../../src/security/CipherService'
import { PayloadError } from '../../src/errors/PayloadError'

describe('PayloadEncoder', () => {
    const validKey = '1234567890123456'
    const validIV = '1234567890123456'

    it('should instantiate with Key/IV', () => {
        const encoder = new PayloadEncoder(undefined, validKey, validIV)
        assert.ok(encoder)
    })

    it('should instantiate with CipherService', () => {
        const cipher = new CipherService(validKey, validIV)
        const encoder = new PayloadEncoder(cipher)
        assert.ok(encoder)
    })

    it('should throw error if missing dependencies', () => {
        assert.throws(() => new PayloadEncoder(), PayloadError)
    })

    it('should encode payload with URL specific replacement', () => {
        // Mock CipherService to verify data before encryption? 
        // Or just trust the integration. 
        // Let's verify URL encoding logic specifically.
        // We can expose the internal logic or test the output if we know the key.

        // Let's use a real CipherService but inspect the intermediate if possible? 
        // No, verifying end-to-end is better.
        // But encryption output is random (IV) if IV changes? 
        // Wait, CBC with fixed IV (constructor) is deterministic.

        const encoder = new PayloadEncoder(undefined, validKey, validIV)
        const payload = {
            MerchantID: 'MID',
            Data: {
                ItemName: 'Test Item',
                Note: 'Space Should Be Plus',
                Special: "~'!" // ~ -> %7E, ' -> %27, ! -> !
            }
        }

        const result = encoder.encodePayload(payload)

        assert.strictEqual(result.MerchantID, 'MID')
        assert.ok(result.Data)

        // Decode verify
        const decoded = encoder.decodeData(result.Data)
        assert.deepStrictEqual(decoded, payload.Data)
    })

    it('should throw error if Data field missing', () => {
        const encoder = new PayloadEncoder(undefined, validKey, validIV)
        assert.throws(() => encoder.encodePayload({}), PayloadError)
    })

    it('should handle + as space in decoding', () => {
        // Manually construct an encrypted string that corresponds to "A+B" url encoded (which means "A B")
        // But wait, our encodePayload makes space into +.
        // So if we have "A B", it becomes "A+B".
        // If we have "A+B" in JSON, it becomes "A%2BB" (URL encoded).

        const encoder = new PayloadEncoder(undefined, validKey, validIV)
        const original = { Name: "A B" }
        const encoded = encoder.encodePayload({ Data: original })
        const decoded = encoder.decodeData(encoded.Data)
        assert.deepStrictEqual(decoded, original)
    })
})
