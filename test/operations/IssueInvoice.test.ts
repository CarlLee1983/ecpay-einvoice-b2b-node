import { describe, it, beforeEach } from 'node:test'
import assert from 'node:assert'
import { IssueInvoice } from '../../src/operations/IssueInvoice'
import { InvType } from '../../src/enums/InvType'
import { ExchangeMode } from '../../src/enums/ExchangeMode'
import { TaxType } from '../../src/enums/TaxType'
import { InvoiceItem } from '../../src/dto/InvoiceItem'
import { ZeroTaxRate } from '../../src/enums/ZeroTaxRate'
import { SpecialTaxType } from '../../src/enums/SpecialTaxType'
import { EcPayError } from '../../src/errors/EcPayError'

describe('IssueInvoice Operation', () => {
    let op: IssueInvoice

    beforeEach(() => {
        op = new IssueInvoice()
        op.setMerchantID('2000132')
        // Set minimal valid defaults
        op.setRelateNumber('TEST_RELATE_123')
            .setInvoiceDate('2023-10-01')
            .setBuyerIdentifier('12345678')
            .setBuyerName('Test Buyer')
            .setSalesAmount(100)
            .setTaxAmount(0)
            .setTotalAmount(100)
            .addItem(new InvoiceItem('Item', 1, 'Unit', 100, 100))
    })

    it('should set valid fields correctly', () => {
        // Assert initial valid state
        const payload = op.getPayload()
        assert.strictEqual(payload.Data.RelateNumber, 'TEST_RELATE_123')
        assert.strictEqual(payload.Data.Buyer_Identifier, '12345678')
        assert.deepStrictEqual(payload.Data.Items.length, 1)
        assert.strictEqual(op.getRequestPath(), '/B2BInvoice/Issue')
    })

    it('should support helper methods for InvType', () => {
        op.generalInvoice()
        assert.strictEqual(op.getPayload().Data.InvType, InvType.General)

        // Needed for Special Invoice
        op.specialInvoice().specialTax(SpecialTaxType.Financial2)
        assert.strictEqual(op.getPayload().Data.InvType, InvType.Special)
        assert.strictEqual(op.getPayload().Data.SpecialTaxType, SpecialTaxType.Financial2)
    })

    it('should support helper methods for ExchangeMode', () => {
        op.archiveMode()
        // Accessing private data via any for testing internal state if getPayload doesn't expose it or just trusting setters
        // getPayload returns Data object which has ExchangeMode
        assert.strictEqual(op.getPayload().Data.ExchangeMode, ExchangeMode.Archive)

        op.exchangeMode()
        assert.strictEqual(op.getPayload().Data.ExchangeMode, ExchangeMode.Exchange)
    })

    it('should support helper methods for TaxType', () => {
        op.taxable()
        assert.strictEqual(op.getPayload().Data.TaxType, TaxType.Taxable)

        op.taxFree()
        assert.strictEqual(op.getPayload().Data.TaxType, TaxType.TaxFree)

        op.zeroTax(ZeroTaxRate.NonCustomsExport)
        assert.strictEqual(op.getPayload().Data.TaxType, TaxType.ZeroTax)
        assert.strictEqual(op.getPayload().Data.ZeroTaxRateReason, ZeroTaxRate.NonCustomsExport)
    })

    it('should set optional buyer fields correctly', () => {
        op.setBuyerAddress('Taipei')
            .setBuyerTelephoneNumber('0212345678')
            .setBuyerFacsimileNumber('0287654321')
            .setBuyerEmailAddress('test@example.com')
            .setBuyerCustomerNumber('CUST123')
            .setBuyerRoleRemark('Remark')

        const d = op.getPayload().Data
        assert.strictEqual(d.Buyer_Address, 'Taipei')
        assert.strictEqual(d.Buyer_TelephoneNumber, '0212345678')
        assert.strictEqual(d.Buyer_FacsimileNumber, '0287654321')
        assert.strictEqual(d.Buyer_EmailAddress, 'test@example.com')
        assert.strictEqual(d.Buyer_CustomerNumber, 'CUST123')
        assert.strictEqual(d.Buyer_RoleRemark, 'Remark')
    })

    it('should set optional seller fields correctly', () => {
        op.setSellerCustomerNumber('SELL123')
            .setSellerRoleRemark('SellerRemark')

        const d = op.getPayload().Data
        assert.strictEqual(d.Seller_CustomerNumber, 'SELL123')
        assert.strictEqual(d.Seller_RoleRemark, 'SellerRemark')
    })

    it('should validate amounts', () => {
        op.setAmounts(900, 50, 950)
        const d = op.getPayload().Data
        assert.strictEqual(d.SalesAmount, 900)
        assert.strictEqual(d.TaxAmount, 50)
        assert.strictEqual(d.TotalAmount, 950)

        // Helper setters
        assert.throws(() => op.setSalesAmount(-1), /cannot be negative/)
        assert.throws(() => op.setTaxAmount(-1), /cannot be negative/)
        assert.throws(() => op.setTotalAmount(-1), /cannot be negative/)

        op.setTaxRate(0.05)
        assert.strictEqual(op.getPayload().Data.TaxRate, 0.05)
    })

    it('should set MainRemark', () => {
        op.setMainRemark('Note')
        assert.strictEqual(op.getPayload().Data.MainRemark, 'Note')
        assert.throws(() => op.setMainRemark('a'.repeat(201)), /cannot exceed 200 characters/)
    })

    it('should validate Buyer fields constraints', () => {
        assert.throws(() => op.setBuyerName(''), /cannot be empty/)
        assert.throws(() => op.setBuyerName('a'.repeat(61)), /cannot exceed 60 characters/)
        assert.throws(() => op.setBuyerAddress('a'.repeat(101)), /cannot exceed 100 characters/)
        assert.throws(() => op.setBuyerTelephoneNumber('a'.repeat(27)), /cannot exceed 26 characters/)
        assert.throws(() => op.setBuyerFacsimileNumber('a'.repeat(27)), /cannot exceed 26 characters/)
        assert.throws(() => op.setBuyerCustomerNumber('a'.repeat(21)), /cannot exceed 20 characters/)
        assert.throws(() => op.setBuyerRoleRemark('a'.repeat(41)), /cannot exceed 40 characters/)

        // Email validation
        assert.throws(() => op.setBuyerEmailAddress('invalid-email'), /format is invalid/)
        // Make sure it's a valid email format but too long
        const longEmail = 'a'.repeat(70) + '@example.com'
        assert.throws(() => op.setBuyerEmailAddress(longEmail), /cannot exceed 80 characters/)
    })

    it('should validate Seller fields constraints', () => {
        assert.throws(() => op.setSellerCustomerNumber('a'.repeat(21)), /cannot exceed 20 characters/)
        assert.throws(() => op.setSellerRoleRemark('a'.repeat(41)), /cannot exceed 40 characters/)
    })

    it('should throw error if RelateNumber is missing', () => {
        const invalidOp = new IssueInvoice()
        // No settings
        assert.throws(() => invalidOp.getPayload(), (err: EcPayError) => err.message === 'RelateNumber is required.')
    })

    it('should throw error if Buyer_Identifier is invalid', () => {
        assert.throws(() => op.setBuyerIdentifier('123'), EcPayError)
        assert.throws(() => op.setBuyerIdentifier('ABC'), EcPayError)
    })

    it('should throw error if TaxType mismatch with InvType', () => {
        op.setInvType(InvType.General).setTaxType(TaxType.SpecialTax)
        assert.throws(() => op.getPayload(), /For InvType 07, TaxType must be 1, 2, or 3/)
    })

    it('should throw error if zero tax reason missing for ZeroTax', () => {
        op.zeroTax(undefined as any) // Invalid usage
        assert.throws(() => op.getPayload(), /ZeroTaxRateReason is required/)
    })

    it('should throw error if special tax type missing for SpecialTax', () => {
        // Manually set to SpecialTax without type
        op.setInvType(InvType.Special).setTaxType(TaxType.SpecialTax).setSpecialTaxType(undefined as any)
        assert.throws(() => op.getPayload(), /SpecialTaxType is required/)
    })

    it('should throw error if total amount is <= 0', () => {
        op.setTotalAmount(0)
        assert.throws(() => op.getPayload(), /TotalAmount must be greater than 0/)
    })

    it('should throw error if items empty', () => {
        const emptyOp = new IssueInvoice()
        // Set all other valid fields but no items
        emptyOp.setRelateNumber('R1').setInvoiceDate('2023-01-01').setBuyerIdentifier('12345678').setBuyerName('B').setTotalAmount(100)
        assert.throws(() => emptyOp.getPayload(), /At least one item is required/)
    })
})
