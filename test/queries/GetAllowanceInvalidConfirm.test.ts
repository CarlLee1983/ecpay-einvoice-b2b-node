import { describe, it } from 'node:test'
import assert from 'node:assert'
import { GetAllowanceInvalidConfirm } from '../../src/queries/GetAllowanceInvalidConfirm'
import { B2BInvoiceCategory } from '../../src/enums/B2BInvoiceCategory'

describe('GetAllowanceInvalidConfirm Query', () => {
    it('should validate correctly with valid RelateNumber', () => {
        const query = new GetAllowanceInvalidConfirm()
        query.setMerchantID('2000132')
        query.setInvoiceCategory(B2BInvoiceCategory.Sales)
        query.setRelateNumber('RELATE_AIC_1')

        const payload = query.getPayload()
        assert.strictEqual(payload.Data.RelateNumber, 'RELATE_AIC_1')
        assert.strictEqual(query.getRequestPath(), '/B2BInvoice/GetAllowanceInvalidConfirm')
    })

    it('should validate correctly with valid AllowanceNumber and Date', () => {
        const query = new GetAllowanceInvalidConfirm()
        query.setMerchantID('2000132')
        query.salesInvoice()
        query.setAllowanceNumber('AB123456780001')
        query.setAllowanceDate('2023-10-01')

        const payload = query.getPayload()
        assert.strictEqual(payload.Data.AllowanceNumber, 'AB123456780001')
        assert.strictEqual(payload.Data.AllowanceDate, '2023-10-01')
    })

    it('should support purchaseInvoice helper', () => {
        const query = new GetAllowanceInvalidConfirm()
        query.setMerchantID('2000132')
        query.purchaseInvoice()
        query.setRelateNumber('R99')

        const payload = query.getPayload()
        assert.strictEqual(payload.Data.InvoiceCategory, B2BInvoiceCategory.Purchase)
    })

    it('should throw error if InvoiceCategory is empty', () => {
        const query = new GetAllowanceInvalidConfirm()
        query.setMerchantID('2000132')
        query.setRelateNumber('R1')
        assert.throws(() => query.getPayload(), /InvoiceCategory cannot be empty/)
    })

    it('should throw error if neither AllowanceNumber nor RelateNumber provided', () => {
        const query = new GetAllowanceInvalidConfirm()
        query.setMerchantID('2000132')
        query.salesInvoice()
        assert.throws(() => query.getPayload(), /Either AllowanceNumber or RelateNumber must be provided/)
    })

    it('should throw error if AllowanceNumber provided without AllowanceDate', () => {
        const query = new GetAllowanceInvalidConfirm()
        query.setMerchantID('2000132')
        query.salesInvoice().setAllowanceNumber('AB123456780001')
        assert.throws(() => query.getPayload(), /AllowanceDate is required when AllowanceNumber is provided/)
    })

    it('should throw error for invalid AllowanceNumber format', () => {
        const query = new GetAllowanceInvalidConfirm()
        assert.throws(() => query.setAllowanceNumber('INVALID'), /AllowanceNumber must be 14 characters/)
    })

    it('should throw error for invalid AllowanceDate format', () => {
        const query = new GetAllowanceInvalidConfirm()
        assert.throws(() => query.setAllowanceDate('2023/10/01'), /AllowanceDate must be in yyyy-mm-dd format/)
    })

    it('should throw error for RelateNumber exceeding length', () => {
        const query = new GetAllowanceInvalidConfirm()
        assert.throws(() => query.setRelateNumber('a'.repeat(21)), /RelateNumber cannot exceed 20 characters/)
    })
})

