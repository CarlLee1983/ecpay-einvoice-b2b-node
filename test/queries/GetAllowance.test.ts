import { describe, it } from 'node:test'
import assert from 'node:assert'
import { GetAllowance } from '../../src/queries/GetAllowance'
import { B2BInvoiceCategory } from '../../src/enums/B2BInvoiceCategory'

describe('GetAllowance Query', () => {
    it('should validate correctly with valid RelateNumber', () => {
        const query = new GetAllowance()
        query.setMerchantID('2000132')
        query.setInvoiceCategory(B2BInvoiceCategory.Sales)
        query.setRelateNumber('RELATE_123')

        const payload = query.getPayload()
        assert.strictEqual(payload.Data.RelateNumber, 'RELATE_123')
    })

    it('should validate correctly with valid AllowanceNumber', () => {
        const query = new GetAllowance()
        query.setMerchantID('2000132')
        query.salesInvoice()
        query.setAllowanceNumber('AB123456780000')
        query.setAllowanceDate('2023-10-01')

        const payload = query.getPayload()
        assert.strictEqual(payload.Data.AllowanceNumber, 'AB123456780000')
    })

    it('should throw error if InvoiceCategory is empty', () => {
        const query = new GetAllowance()
        query.setMerchantID('2000132')
        // No category
        query.setRelateNumber('R1')
        assert.throws(() => query.getPayload(), /InvoiceCategory cannot be empty/)
    })

    it('should throw error if neither Number nor RelateNumber provided', () => {
        const query = new GetAllowance()
        query.setMerchantID('2000132')
        query.salesInvoice()
        assert.throws(() => query.getPayload(), /Either AllowanceNumber or RelateNumber must be provided/)
    })

    it('should throw error if AllowanceNumber provided without Date', () => {
        const query = new GetAllowance()
        query.setMerchantID('2000132')
        query.salesInvoice().setAllowanceNumber('AB123456780000')
        assert.throws(() => query.getPayload(), /AllowanceDate is required when AllowanceNumber is provided/)
    })
})
