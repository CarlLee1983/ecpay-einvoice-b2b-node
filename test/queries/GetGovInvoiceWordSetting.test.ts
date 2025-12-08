import { describe, it } from 'node:test'
import assert from 'node:assert'
import { GetGovInvoiceWordSetting } from '../../src/queries/GetGovInvoiceWordSetting'

describe('GetGovInvoiceWordSetting Query', () => {
    it('should set valid Gregorian year correctly', () => {
        const query = new GetGovInvoiceWordSetting()
        query.setMerchantID('2000132')
        const currentYear = new Date().getFullYear()
        query.setInvoiceYear(currentYear)

        const payload = query.getPayload()
        assert.strictEqual(payload.Data.InvoiceYear, String(currentYear - 1911).padStart(3, '0'))
    })

    it('should throw error if InvoiceYear out of range', () => {
        const query = new GetGovInvoiceWordSetting()
        const currentYear = new Date().getFullYear()
        assert.throws(() => query.setInvoiceYear(currentYear - 2), /InvoiceYear can only target/)
    })

    it('should throw error if InvoiceYear is empty', () => {
        const query = new GetGovInvoiceWordSetting()
        query.setMerchantID('2000132')
        assert.throws(() => query.getPayload(), /InvoiceYear cannot be empty/)
    })
})
