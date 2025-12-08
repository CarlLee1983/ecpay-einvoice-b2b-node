import { describe, it } from 'node:test'
import assert from 'node:assert'
import { IssueConfirm } from '../../src/operations/IssueConfirm'
import { ConfirmAction } from '../../src/enums/ConfirmAction'

describe('IssueConfirm Operation', () => {
    it('should set valid fields correctly', () => {
        const op = new IssueConfirm()
        op.setMerchantID('2000132')
        op.setInvoiceNumber('AB12345678')
            .setInvoiceDate('2023-10-01')
            .confirm()

        const payload = op.getPayload()
        assert.strictEqual(payload.Data.InvoiceNumber, 'AB12345678')
        assert.strictEqual(payload.Data.ConfirmAction, ConfirmAction.Confirm)
    })

    it('should handle reject with reason', () => {
        const op = new IssueConfirm()
        op.setMerchantID('2000132')
        op.setInvoiceNumber('AB12345678').setInvoiceDate('2023-10-01')
        op.reject('Wrong Data')

        const payload = op.getPayload()
        assert.strictEqual(payload.Data.ConfirmAction, ConfirmAction.Reject)
        assert.strictEqual(payload.Data.RejectReason, 'Wrong Data')
    })

    it('should throw error if InvoiceNumber is missing', () => {
        const op = new IssueConfirm()
        op.setMerchantID('2000132')
        op.setInvoiceDate('2023-10-01').confirm()
        assert.throws(() => op.getPayload(), /InvoiceNumber is required/)
    })

    it('should throw error if RejectReason too long', () => {
        const op = new IssueConfirm()
        assert.throws(() => op.reject('A'.repeat(201)), /RejectReason cannot exceed 200 characters/)
    })
})
