import { describe, it } from 'node:test'
import assert from 'node:assert'
import { GetIssueConfirm } from '../../src/queries/GetIssueConfirm'
import { B2BInvoiceCategory } from '../../src/enums/B2BInvoiceCategory'

describe('GetIssueConfirm Query', () => {
    it('should validate correctly with valid RelateNumber', () => {
        const query = new GetIssueConfirm()
        query.setMerchantID('2000132')
        query.setInvoiceCategory(B2BInvoiceCategory.Sales) // Enum 0
        query.setRelateNumber('RELATE_123')

        const payload = query.getPayload()
        assert.strictEqual(payload.Data.RelateNumber, 'RELATE_123')
        assert.strictEqual(payload.Data.InvoiceCategory, B2BInvoiceCategory.Sales)
    })

    it('should validate correctly with valid InvoiceNumber', () => {
        const query = new GetIssueConfirm()
        query.setMerchantID('2000132')
        query.purchaseInvoice()
        query.setInvoiceNumber('AB12345678')
        query.setInvoiceDate('2023-10-01')

        const payload = query.getPayload()
        assert.strictEqual(payload.Data.InvoiceNumber, 'AB12345678')
        assert.strictEqual(query.getRequestPath(), '/B2BInvoice/GetIssueConfirm')
    })

    it('should throw error if InvoiceCategory is empty', () => {
        const query = new GetIssueConfirm()
        query.setMerchantID('2000132')
        query.setRelateNumber('R1')
        assert.throws(() => query.getPayload(), /InvoiceCategory cannot be empty/)
    })

    it('should throw error if neither Number nor RelateNumber provided', () => {
        const query = new GetIssueConfirm()
        query.setMerchantID('2000132')
        query.salesInvoice()
        assert.throws(() => query.getPayload(), /Either InvoiceNumber or RelateNumber must be provided/)
    })

    it('should throw error if InvoiceNumber without InvoiceDate', () => {
        const query = new GetIssueConfirm()
        query.setMerchantID('2000132')
        query.salesInvoice().setInvoiceNumber('AB12345678')
        assert.throws(() => query.getPayload(), /InvoiceDate is required when InvoiceNumber is provided/)
    })

    it('should set optional filters correctly', () => {
        const query = new GetIssueConfirm()
        query.setMerchantID('2000132')
        query.salesInvoice().setRelateNumber('R2')

        query.setIssueStatus('1')
        query.setUploadStatus('2')

        const payload = query.getPayload()
        assert.strictEqual(payload.Data.Issue_Status, '1')
        assert.strictEqual(payload.Data.Upload_Status, '2')
    })

    it('should throw error for invalid IssueStatus', () => {
        const query = new GetIssueConfirm()
        assert.throws(() => query.setIssueStatus('9'), /Issue_Status must be 0 or 1/)
    })

    it('should set SellerIdentifier and BuyerIdentifier', () => {
        const query = new GetIssueConfirm()
        query.setMerchantID('2000132')
        query.salesInvoice().setRelateNumber('R3')
        query.setSellerIdentifier('12345678')
        query.setBuyerIdentifier('87654321')

        const payload = query.getPayload()
        assert.strictEqual(payload.Data.Seller_Identifier, '12345678')
        assert.strictEqual(payload.Data.Buyer_Identifier, '87654321')
    })

    it('should throw error for invalid SellerIdentifier', () => {
        const query = new GetIssueConfirm()
        assert.throws(() => query.setSellerIdentifier('123'), /must be exactly 8 digits/)
    })

    it('should throw error for invalid BuyerIdentifier', () => {
        const query = new GetIssueConfirm()
        assert.throws(() => query.setBuyerIdentifier('ABCD'), /must be exactly 8 digits/)
    })

    it('should set InvoiceDateRange correctly', () => {
        const query = new GetIssueConfirm()
        query.setMerchantID('2000132')
        query.salesInvoice().setRelateNumber('R4')
        query.setInvoiceDateRange('2023-01-01', '2023-12-31')

        const payload = query.getPayload()
        assert.strictEqual(payload.Data.InvoiceDateBegin, '2023-01-01')
        assert.strictEqual(payload.Data.InvoiceDateEnd, '2023-12-31')
    })

    it('should throw error for invalid InvoiceDateRange', () => {
        const query = new GetIssueConfirm()
        assert.throws(() => query.setInvoiceDateRange('invalid', '2023-12-31'), /InvoiceDateBegin must be in yyyy-mm-dd format/)
        assert.throws(() => query.setInvoiceDateRange('2023-01-01', 'invalid'), /InvoiceDateEnd must be in yyyy-mm-dd format/)
    })

    it('should set InvoiceNumberRange correctly', () => {
        const query = new GetIssueConfirm()
        query.setMerchantID('2000132')
        query.salesInvoice().setRelateNumber('R5')
        query.setInvoiceNumberRange('00000001', '99999999')

        const payload = query.getPayload()
        assert.strictEqual(payload.Data.InvoiceNumberBegin, '00000001')
        assert.strictEqual(payload.Data.InvoiceNumberEnd, '99999999')
    })

    it('should throw error for invalid InvoiceNumberRange', () => {
        const query = new GetIssueConfirm()
        assert.throws(() => query.setInvoiceNumberRange('123', '99999999'), /InvoiceNumberBegin must be exactly 8 digits/)
        assert.throws(() => query.setInvoiceNumberRange('00000001', 'abc'), /InvoiceNumberEnd must be exactly 8 digits/)
    })

    it('should set InvalidStatus correctly', () => {
        const query = new GetIssueConfirm()
        query.setMerchantID('2000132')
        query.salesInvoice().setRelateNumber('R6')
        query.setInvalidStatus('0')

        const payload = query.getPayload()
        assert.strictEqual(payload.Data.Invalid_Status, '0')
    })

    it('should throw error for invalid InvalidStatus', () => {
        const query = new GetIssueConfirm()
        assert.throws(() => query.setInvalidStatus('5'), /Invalid_Status must be 0 or 1/)
    })

    it('should set ExchangeMode correctly', () => {
        const query = new GetIssueConfirm()
        query.setMerchantID('2000132')
        query.salesInvoice().setRelateNumber('R7')
        query.setExchangeMode('1')

        const payload = query.getPayload()
        assert.strictEqual(payload.Data.ExchangeMode, '1')
    })

    it('should throw error for invalid ExchangeMode', () => {
        const query = new GetIssueConfirm()
        assert.throws(() => query.setExchangeMode('3'), /ExchangeMode must be 0 or 1/)
    })

    it('should set ExchangeStatus correctly', () => {
        const query = new GetIssueConfirm()
        query.setMerchantID('2000132')
        query.salesInvoice().setRelateNumber('R8')
        query.setExchangeStatus('0')

        const payload = query.getPayload()
        assert.strictEqual(payload.Data.ExchangeStatus, '0')
    })

    it('should throw error for invalid ExchangeStatus', () => {
        const query = new GetIssueConfirm()
        assert.throws(() => query.setExchangeStatus('x'), /ExchangeStatus must be 0 or 1/)
    })

    it('should throw error for invalid UploadStatus', () => {
        const query = new GetIssueConfirm()
        assert.throws(() => query.setUploadStatus('9'), /Upload_Status must be 0, 1, or 2/)
    })

    it('should throw error for invalid InvoiceNumber format', () => {
        const query = new GetIssueConfirm()
        assert.throws(() => query.setInvoiceNumber('INVALID'), /InvoiceNumber must be 2 letters followed by 8 digits/)
    })

    it('should throw error for invalid InvoiceDate format', () => {
        const query = new GetIssueConfirm()
        assert.throws(() => query.setInvoiceDate('2023/10/01'), /InvoiceDate must be in yyyy-mm-dd format/)
    })

    it('should throw error for RelateNumber exceeding length', () => {
        const query = new GetIssueConfirm()
        assert.throws(() => query.setRelateNumber('a'.repeat(21)), /RelateNumber cannot exceed 20 characters/)
    })
})

