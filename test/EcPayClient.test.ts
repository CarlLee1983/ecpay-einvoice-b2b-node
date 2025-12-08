import { describe, it, beforeEach, afterEach } from 'node:test'
import assert from 'node:assert'
import { EcPayClient } from '../src/EcPayClient'
import { EcPayError } from '../src/errors/EcPayError'
import { PayloadEncoder } from '../src/security/PayloadEncoder'
import { Content } from '../src/base/Content'

// Mock Content for testing
class TestContent extends Content {
    constructor() {
        super()
    }

    validate(): void {
        // No validation logic for test content
    }

    getPayload(): Record<string, any> {
        return {
            MerchantID: 'TestMerchant',
            Data: {
                TestField: 'TestValue'
            }
        }
    }

    getRequestPath(): string {
        return '/B2BInvoice/TestRoute'
    }
}

describe('EcPayClient', () => {
    const server = 'https://test.ecpay.com.tw'
    const hashKey = '1234567890123456'
    const hashIV = '1234567890123456'
    let client: EcPayClient
    let originalFetch: typeof global.fetch

    beforeEach(() => {
        client = new EcPayClient(server, hashKey, hashIV)
        originalFetch = global.fetch
    })

    afterEach(() => {
        global.fetch = originalFetch
    })

    it('should send request and decrypt response', async () => {
        // Mock Response Data
        const responseData = {
            RtnCode: 1,
            RtnMsg: 'Success'
        }

        // Helper to encrypt response so client can decrypt it
        const encoder = new PayloadEncoder(undefined, hashKey, hashIV)

        // Mock success case (EcPayClient expects responseBody.Data)
        const serverPayload = encoder.encodePayload({ Data: responseData })

        // Mock fetch
        global.fetch = (async (url: string | URL | Request, init?: RequestInit) => {
            assert.strictEqual(url, `${server}/B2BInvoice/TestRoute`)
            assert.strictEqual(init?.method, 'POST')

            // Verify body is encrypted
            const body = JSON.parse(init?.body as string)
            assert.ok(body.Data)
            assert.notStrictEqual(body.Data, JSON.stringify(responseData)) // Should be encrypted

            return new Response(JSON.stringify(serverPayload), { status: 200 })
        }) as unknown as typeof fetch

        const command = new TestContent()
        const result = await client.send(command)
        assert.deepStrictEqual(result, responseData)
    })

    it('should handle unencrypted error response', async () => {
        const errorResponse = {
            RtnCode: 0,
            RtnMsg: 'Error'
        }

        global.fetch = (async () => {
            return new Response(JSON.stringify(errorResponse), { status: 200 })
        }) as unknown as typeof fetch

        const command = new TestContent()
        const result = await client.send(command)
        assert.deepStrictEqual(result, errorResponse)
    })

    it('should throw EcPayError on HTTP error', async () => {
        global.fetch = (async () => {
            return new Response('Not Found', { status: 404, statusText: 'Not Found' })
        }) as unknown as typeof fetch

        const command = new TestContent()

        await assert.rejects(
            async () => await client.send(command),
            (err: any) => err instanceof EcPayError && err.message.includes('HTTP Error: 404')
        )
    })

    it('should propagate EcPayError from encryption failure', async () => {
        const op = new TestContent()

        const mockEncoder = {
            encodePayload: () => { throw new EcPayError('Mock Encode Error') }
        }
            ; (client as any).payloadEncoder = mockEncoder

        await assert.rejects(
            async () => await client.send(op),
            (err: any) => err instanceof EcPayError && err.message === 'Mock Encode Error'
        )
    })
})
