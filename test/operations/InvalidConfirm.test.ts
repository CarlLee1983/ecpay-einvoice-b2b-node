import { describe, it } from 'node:test'
import assert from 'node:assert'
import { InvalidConfirm } from '../../src/operations/InvalidConfirm'
import { ConfirmAction } from '../../src/enums/ConfirmAction'

describe('InvalidConfirm Operation', () => {
    it('should set valid fields correctly', () => {
        const op = new InvalidConfirm()
        op.setMerchantID('2000132')
        op.setInvoiceNumber('AB12345678')
            .setInvoiceDate('2023-10-01')
            .confirm()

        const payload = op.getPayload()
        assert.strictEqual(payload.Data.InvoiceNumber, 'AB12345678')
        assert.strictEqual(payload.Data.ConfirmAction, ConfirmAction.Confirm)
    })

    it('should handle reject with reason', () => {
        const op = new InvalidConfirm()
        op.setMerchantID('2000132')
        op.setInvoiceNumber('AB12345678').setInvoiceDate('2023-10-01')
        op.reject('Wrong Invalid')

        const payload = op.getPayload()
        assert.strictEqual(payload.Data.ConfirmAction, ConfirmAction.Reject)
        assert.strictEqual(payload.Data.RejectReason, 'Wrong Invalid')
    })

    it('should throw error if InvoiceNumber is missing', () => {
        const op = new InvalidConfirm()
        op.setMerchantID('2000132')
        op.setInvoiceDate('2023-10-01').confirm()
        assert.throws(() => op.getPayload(), /InvoiceNumber is required/)
    })
})
