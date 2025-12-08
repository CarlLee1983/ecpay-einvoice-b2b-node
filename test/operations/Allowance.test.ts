import { describe, it, beforeEach } from 'node:test'
import assert from 'node:assert'
import { Allowance } from '../../src/operations/Allowance'
import { AllowanceItem } from '../../src/dto/AllowanceItem'

describe('Allowance Operation', () => {
    let op: Allowance

    beforeEach(() => {
        op = new Allowance()
        op.setMerchantID('2000132')
        op.setRelateNumber('TEST_RELATE')
            .setAllowanceDate('2023-10-01')
            .setInvoiceNumber('AB12345678')
            .setInvoiceDate('2023-09-01')
            .setBuyerIdentifier('12345678')
            .setBuyerName('Test Buyer')
            .setAllowanceAmount(100)
            .setTaxAmount(5)
            .addItem(new AllowanceItem('Item', 1, 'Unit', 100, 100))
    })

    it('should set valid fields correctly', () => {
        const payload = op.getPayload()
        assert.strictEqual(payload.Data.RelateNumber, 'TEST_RELATE')
        assert.strictEqual(payload.Data.AllowanceAmount, 100)
        assert.deepStrictEqual(payload.Data.Items.length, 1)
    })

    it('should throw error if RelateNumber is missing', () => {
        const invalidOp = new Allowance()
        invalidOp.setMerchantID('2000132')
        assert.throws(() => invalidOp.getPayload(), /RelateNumber is required/)
    })

    it('should throw error if InvoiceNumber is invalid', () => {
        assert.throws(() => op.setInvoiceNumber('123'), /InvoiceNumber must be 2 letters/)
    })

    it('should throw error if items empty', () => {
        const emptyOp = new Allowance()
        emptyOp.setMerchantID('2000132')
        emptyOp.setRelateNumber('R1').setAllowanceDate('2023-10-01').setInvoiceNumber('AB12345678').setInvoiceDate('2023-09-01').setBuyerIdentifier('12345678').setBuyerName('B').setAllowanceAmount(100)
        assert.throws(() => emptyOp.getPayload(), /At least one item is required/)
    })
})
