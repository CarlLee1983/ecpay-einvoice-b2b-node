import { describe, it } from 'node:test'
import assert from 'node:assert'
import { AddInvoiceWordSetting } from '../../src/operations/AddInvoiceWordSetting'
import { InvoiceTerm } from '../../src/enums/InvoiceTerm'

describe('AddInvoiceWordSetting Operation', () => {
    it('should set valid fields correctly', () => {
        const op = new AddInvoiceWordSetting()
        op.setMerchantID('2000132')

        const currentYear = new Date().getFullYear()
        op.setInvoiceYear(currentYear)
        op.setInvoiceTerm(InvoiceTerm.JanFeb)
        op.setInvoiceHeader('AB')
        op.setInvoiceRange('12345600', '12345649')

        const payload = op.getPayload()
        assert.strictEqual(payload.Data.InvoiceHeader, 'AB')
        assert.strictEqual(payload.Data.InvoiceStart, '12345600')
        assert.strictEqual(payload.Data.InvoiceEnd, '12345649')
        assert.strictEqual(payload.Data.InvoiceCategory, '2') // B2B
    })

    it('should handle ROC year input', () => {
        const op = new AddInvoiceWordSetting()
        op.setMerchantID('2000132')
        const roc = new Date().getFullYear() - 1911
        op.setInvoiceYear(roc) // Number
        op.setInvoiceTerm(InvoiceTerm.MarApr).setInvoiceHeader('CD').setInvoiceRange('88888850', '88888899')

        const payload = op.getPayload()
        assert.strictEqual(payload.Data.InvoiceYear, String(roc))
    })

    it('should throw error if InvoiceTerm is All', () => {
        const op = new AddInvoiceWordSetting()
        assert.throws(() => op.setInvoiceTerm(InvoiceTerm.All), /InvoiceTerm must be between 1 and 6/)
    })

    it('should throw error if InvoiceHeader is invalid', () => {
        const op = new AddInvoiceWordSetting()
        assert.throws(() => op.setInvoiceHeader('123'), /InvoiceHeader must contain exactly two letters/)
    })

    it('should throw error if InvoiceStart invalid format', () => {
        const op = new AddInvoiceWordSetting()
        assert.throws(() => op.setInvoiceStart('123'), /InvoiceStart must be exactly 8 digits/)
    })

    it('should throw error if InvoiceStart invalid suffix', () => {
        const op = new AddInvoiceWordSetting()
        assert.throws(() => op.setInvoiceStart('12345601'), /InvoiceStart must end with 00 or 50/)
    })

    it('should throw error if InvoiceRange is invalid pair', () => {
        const op = new AddInvoiceWordSetting()
        op.setMerchantID('2000132')
        const roc = new Date().getFullYear() - 1911
        op.setInvoiceYear(roc).setInvoiceTerm(InvoiceTerm.JanFeb).setInvoiceHeader('EF')

        op.setInvoiceStart('12345600')
        op.setInvoiceEnd('12345699') // 00-99 invalid pair, must be 00-49 or 50-99

        assert.throws(() => op.getPayload(), /Invoice range must be 00-49 or 50-99 pair/)
    })

    it('should throw error if InvoiceRange is flipped', () => {
        const op = new AddInvoiceWordSetting()
        op.setMerchantID('2000132')
        // ... set other fields
        op.setInvoiceYear(new Date().getFullYear())
        op.setInvoiceTerm(InvoiceTerm.JanFeb).setInvoiceHeader('GH')

        // This won't throw in setter but in getPayload validation
        op.setInvoiceStart('12345650') // valid
        op.setInvoiceEnd('12345649') // valid format, but less than start

        // Actually end check 49/99, so 12345649 is valid usage of setter
        // But validation logic checks values
        assert.throws(() => op.getPayload(), /InvoiceEnd must be greater than InvoiceStart/)
    })
})
