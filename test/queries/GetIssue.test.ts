import { describe, it } from 'node:test'
import assert from 'node:assert'
import { GetIssue } from '../../src/queries/GetIssue'
import { B2BInvoiceCategory } from '../../src/enums/B2BInvoiceCategory'

describe('GetIssue Query', () => {
    it('should validate correctly with valid RelateNumber', () => {
        const query = new GetIssue()
        query.setMerchantID('2000132')
        query.setInvoiceCategory(B2BInvoiceCategory.Sales)
        query.setRelateNumber('RELATE_123')

        const payload = query.getPayload()
        assert.strictEqual(payload.Data.RelateNumber, 'RELATE_123')
    })

    it('should validate correctly with valid InvoiceNumber', () => {
        const query = new GetIssue()
        query.setMerchantID('2000132')
        query.setInvoiceCategory(B2BInvoiceCategory.Sales)
        query.setInvoiceNumber('AB12345678')
        query.setInvoiceDate('2023-10-01')

        const payload = query.getPayload()
        assert.strictEqual(payload.Data.InvoiceNumber, 'AB12345678')
    })

    it('should throw error if InvoiceCategory is empty', () => {
        const query = new GetIssue()
        query.setMerchantID('2000132')
        // No category
        query.setRelateNumber('R1')
        assert.throws(() => query.getPayload(), /InvoiceCategory cannot be empty/)
    })

    it('should throw error if neither Number nor RelateNumber provided', () => {
        const query = new GetIssue()
        query.setMerchantID('2000132')
        query.salesInvoice()
        assert.throws(() => query.getPayload(), /Either InvoiceNumber or RelateNumber must be provided/)
    })

    it('should throw error if InvoiceNumber provided without Date', () => {
        const query = new GetIssue()
        query.setMerchantID('2000132')
        query.salesInvoice().setInvoiceNumber('AB12345678')
        assert.throws(() => query.getPayload(), /InvoiceDate is required when InvoiceNumber is provided/)
    })

    it('should throw error on invalid InvoiceNumber format', () => {
        const query = new GetIssue()
        assert.throws(() => query.setInvoiceNumber('123'), /InvoiceNumber must be 2 letters/)
    })

    it('should throw error on invalid InvoiceDate format', () => {
        const query = new GetIssue()
        assert.throws(() => query.setInvoiceDate('2023/10/01'), /InvoiceDate must be in yyyy-mm-dd format/)
    })
})
