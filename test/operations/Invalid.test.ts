import { describe, it } from 'node:test'
import assert from 'node:assert'
import { Invalid } from '../../src/operations/Invalid'
import { B2BInvoiceCategory } from '../../src/enums/B2BInvoiceCategory'

describe('Invalid Operation', () => {
    it('should set valid fields correctly', () => {
        const op = new Invalid()
        op.setMerchantID('2000132')
        op.setInvoiceNumber('AB12345678')
            .setInvoiceDate('2023-10-01')
            .setInvalidReason('Wrong Item')
            .salesInvoice()

        const payload = op.getPayload()
        assert.strictEqual(payload.Data.InvoiceNumber, 'AB12345678')
        assert.strictEqual(payload.Data.InvalidReason, 'Wrong Item')
        assert.strictEqual(payload.Data.InvoiceCategory, B2BInvoiceCategory.Sales)
    })

    it('should throw error if InvoiceNumber is missing', () => {
        const op = new Invalid()
        op.setMerchantID('2000132')
        op.setInvoiceDate('2023-10-01').setInvalidReason('R')
        assert.throws(() => op.getPayload(), /InvoiceNumber is required/)
    })

    it('should throw error if InvalidReason is missing', () => {
        const op = new Invalid()
        op.setMerchantID('2000132')
        op.setInvoiceNumber('AB12345678').setInvoiceDate('2023-10-01')
        assert.throws(() => op.getPayload(), /InvalidReason is required/)
    })

    it('should throw error if InvoiceNumber format is invalid', () => {
        const op = new Invalid()
        assert.throws(() => op.setInvoiceNumber('123'), /InvoiceNumber must be 2 letters/)
    })
})
