import { describe, it } from 'node:test'
import assert from 'node:assert'
import { InvoiceTerm, invoiceTermFromMonth } from '../../src/enums/InvoiceTerm'

describe('InvoiceTerm Enum', () => {
    describe('invoiceTermFromMonth', () => {
        it('should return JanFeb for months 1-2', () => {
            assert.strictEqual(invoiceTermFromMonth(1), InvoiceTerm.JanFeb)
            assert.strictEqual(invoiceTermFromMonth(2), InvoiceTerm.JanFeb)
        })

        it('should return MarApr for months 3-4', () => {
            assert.strictEqual(invoiceTermFromMonth(3), InvoiceTerm.MarApr)
            assert.strictEqual(invoiceTermFromMonth(4), InvoiceTerm.MarApr)
        })

        it('should return MayJun for months 5-6', () => {
            assert.strictEqual(invoiceTermFromMonth(5), InvoiceTerm.MayJun)
            assert.strictEqual(invoiceTermFromMonth(6), InvoiceTerm.MayJun)
        })

        it('should return JulAug for months 7-8', () => {
            assert.strictEqual(invoiceTermFromMonth(7), InvoiceTerm.JulAug)
            assert.strictEqual(invoiceTermFromMonth(8), InvoiceTerm.JulAug)
        })

        it('should return SepOct for months 9-10', () => {
            assert.strictEqual(invoiceTermFromMonth(9), InvoiceTerm.SepOct)
            assert.strictEqual(invoiceTermFromMonth(10), InvoiceTerm.SepOct)
        })

        it('should return NovDec for months 11-12', () => {
            assert.strictEqual(invoiceTermFromMonth(11), InvoiceTerm.NovDec)
            assert.strictEqual(invoiceTermFromMonth(12), InvoiceTerm.NovDec)
        })

        it('should return All for invalid months', () => {
            assert.strictEqual(invoiceTermFromMonth(0), InvoiceTerm.All)
            assert.strictEqual(invoiceTermFromMonth(13), InvoiceTerm.All)
            assert.strictEqual(invoiceTermFromMonth(-1), InvoiceTerm.All)
        })
    })
})
