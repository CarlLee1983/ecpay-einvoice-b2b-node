import { describe, it } from 'node:test'
import assert from 'node:assert'
import { GetInvoiceWordSetting } from '../../src/queries/GetInvoiceWordSetting'
import { InvoiceCategory } from '../../src/enums/InvoiceCategory'

describe('GetInvoiceWordSetting Query', () => {
    it('should set valid Gregorian year correctly', () => {
        const query = new GetInvoiceWordSetting()
        query.setMerchantID('2000132')

        const currentYear = new Date().getFullYear()
        query.setInvoiceYear(currentYear)

        const payload = query.getPayload()
        const expectedRoc = String(currentYear - 1911)
        assert.strictEqual(payload.Data.InvoiceYear, expectedRoc)
    })

    it('should set valid ROC year correctly', () => {
        const query = new GetInvoiceWordSetting()
        query.setMerchantID('2000132')

        const currentRoc = new Date().getFullYear() - 1911
        query.setInvoiceYear(currentRoc)

        const payload = query.getPayload()
        assert.strictEqual(payload.Data.InvoiceYear, String(currentRoc))
    })

    it('should throw error if year is out of range', () => {
        const query = new GetInvoiceWordSetting()

        const currentYear = new Date().getFullYear()
        const invalidYear = currentYear - 2 // Too old

        assert.throws(() => query.setInvoiceYear(invalidYear), /InvoiceYear can only target/)
    })

    it('should throw error if InvoiceCategory is not B2B', () => {
        const query = new GetInvoiceWordSetting()
        assert.throws(() => query.setInvoiceCategory(InvoiceCategory.B2C as any), /InvoiceCategory must be 2/)
    })

    it('should throw error if InvoiceYear is empty', () => {
        const query = new GetInvoiceWordSetting()
        query.setMerchantID('2000132')
        assert.throws(() => query.getPayload(), /InvoiceYear cannot be empty/)
    })
})
