import { describe, it } from 'node:test'
import assert from 'node:assert'
import { Reject } from '../../src/operations/Reject'

describe('Reject Operation', () => {
    it('should set valid fields correctly', () => {
        const op = new Reject()
        op.setMerchantID('2000132')
        op.setInvoiceNumber('AB12345678')
            .setInvoiceDate('2023-10-01')
            .setRejectReason('Wrong Info')
            .salesInvoice()

        const payload = op.getPayload()
        assert.strictEqual(payload.Data.InvoiceNumber, 'AB12345678')
        assert.strictEqual(payload.Data.RejectReason, 'Wrong Info')
    })

    it('should throw error if InvoiceNumber is missing', () => {
        const op = new Reject()
        op.setMerchantID('2000132')
        op.setInvoiceDate('2023-10-01').setRejectReason('R')
        assert.throws(() => op.getPayload(), /InvoiceNumber is required/)
    })

    it('should throw error if RejectReason is missing', () => {
        const op = new Reject()
        op.setMerchantID('2000132')
        op.setInvoiceNumber('AB12345678').setInvoiceDate('2023-10-01')
        assert.throws(() => op.getPayload(), /RejectReason is required/)
    })
})
