import { describe, it } from 'node:test'
import assert from 'node:assert'
import { GetRejectConfirm } from '../../src/queries/GetRejectConfirm'
import { B2BInvoiceCategory } from '../../src/enums/B2BInvoiceCategory'

describe('GetRejectConfirm Query', () => {
    it('should validate correctly with valid RelateNumber', () => {
        const query = new GetRejectConfirm()
        query.setMerchantID('2000132')
        query.setInvoiceCategory(B2BInvoiceCategory.Sales)
        query.setRelateNumber('RELATE_REJ_CONF_1')

        const payload = query.getPayload()
        assert.strictEqual(payload.Data.RelateNumber, 'RELATE_REJ_CONF_1')
        assert.strictEqual(query.getRequestPath(), '/B2BInvoice/GetRejectConfirm')
    })

    it('should validate correctly with valid InvoiceNumber and Date', () => {
        const query = new GetRejectConfirm()
        query.setMerchantID('2000132')
        query.salesInvoice()
        query.setInvoiceNumber('AB12345678')
        query.setInvoiceDate('2023-10-01')

        const payload = query.getPayload()
        assert.strictEqual(payload.Data.InvoiceNumber, 'AB12345678')
        assert.strictEqual(payload.Data.InvoiceDate, '2023-10-01')
    })

    it('should support purchaseInvoice helper', () => {
        const query = new GetRejectConfirm()
        query.setMerchantID('2000132')
        query.purchaseInvoice()
        query.setRelateNumber('R99')

        const payload = query.getPayload()
        assert.strictEqual(payload.Data.InvoiceCategory, B2BInvoiceCategory.Purchase)
    })

    it('should throw error if InvoiceCategory is empty', () => {
        const query = new GetRejectConfirm()
        query.setMerchantID('2000132')
        query.setRelateNumber('R1')
        assert.throws(() => query.getPayload(), /InvoiceCategory cannot be empty/)
    })

    it('should throw error if neither Number nor RelateNumber provided', () => {
        const query = new GetRejectConfirm()
        query.setMerchantID('2000132')
        query.salesInvoice()
        assert.throws(() => query.getPayload(), /Either InvoiceNumber or RelateNumber must be provided/)
    })

    it('should throw error if InvoiceNumber provided without InvoiceDate', () => {
        const query = new GetRejectConfirm()
        query.setMerchantID('2000132')
        query.salesInvoice().setInvoiceNumber('AB12345678')
        assert.throws(() => query.getPayload(), /InvoiceDate is required when InvoiceNumber is provided/)
    })

    it('should throw error for invalid InvoiceNumber format', () => {
        const query = new GetRejectConfirm()
        assert.throws(() => query.setInvoiceNumber('INVALID'), /InvoiceNumber must be 2 letters followed by 8 digits/)
    })

    it('should throw error for invalid InvoiceDate format', () => {
        const query = new GetRejectConfirm()
        assert.throws(() => query.setInvoiceDate('2023/10/01'), /InvoiceDate must be in yyyy-mm-dd format/)
    })

    it('should throw error for RelateNumber exceeding length', () => {
        const query = new GetRejectConfirm()
        assert.throws(() => query.setRelateNumber('a'.repeat(21)), /RelateNumber cannot exceed 20 characters/)
    })
})

