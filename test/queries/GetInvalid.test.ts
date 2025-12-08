import { describe, it } from 'node:test'
import assert from 'node:assert'
import { GetInvalid } from '../../src/queries/GetInvalid'
import { B2BInvoiceCategory } from '../../src/enums/B2BInvoiceCategory'

describe('GetInvalid Query', () => {
    it('should validate correctly with valid RelateNumber', () => {
        const query = new GetInvalid()
        query.setMerchantID('2000132')
        query.setInvoiceCategory(B2BInvoiceCategory.Purchase)
        query.setRelateNumber('RELATE_INV_1')

        const payload = query.getPayload()
        assert.strictEqual(payload.Data.RelateNumber, 'RELATE_INV_1')
        assert.strictEqual(payload.Data.InvoiceCategory, B2BInvoiceCategory.Purchase)
    })

    it('should validate correctly with valid InvoiceNumber', () => {
        const query = new GetInvalid()
        query.setMerchantID('2000132')
        query.salesInvoice()
        query.setInvoiceNumber('AB12345678')
        query.setInvoiceDate('2023-10-01')

        const payload = query.getPayload()
        assert.strictEqual(payload.Data.InvoiceNumber, 'AB12345678')
    })

    it('should throw error if InvoiceCategory is empty', () => {
        const query = new GetInvalid()
        query.setMerchantID('2000132')
        query.setRelateNumber('R1')
        assert.throws(() => query.getPayload(), /InvoiceCategory cannot be empty/)
    })

    it('should throw error if neither Number nor RelateNumber provided', () => {
        const query = new GetInvalid()
        query.setMerchantID('2000132')
        query.salesInvoice()
        assert.throws(() => query.getPayload(), /Either InvoiceNumber or RelateNumber must be provided/)
    })

    it('should throw error if InvoiceNumber provided without Date', () => {
        const query = new GetInvalid()
        query.setMerchantID('2000132')
        query.salesInvoice().setInvoiceNumber('AB12345678')
        assert.throws(() => query.getPayload(), /InvoiceDate is required when InvoiceNumber is provided/)
    })
})
