import { describe, it } from 'node:test'
import assert from 'node:assert'
import { MaintainMerchantCustomerData } from '../../src/operations/MaintainMerchantCustomerData'
import { MaintainAction } from '../../src/enums/MaintainAction'
import { CustomerType } from '../../src/enums/CustomerType'
import { ExchangeMode } from '../../src/enums/ExchangeMode'

describe('MaintainMerchantCustomerData Operation', () => {
    it('should set valid fields correctly', () => {
        const op = new MaintainMerchantCustomerData()
        op.setMerchantID('2000132')
        op.add()
        op.setIdentifier('12345678')
            .asBuyer()
            .setEmailAddress('test@example.com')
            .exchangeMode()

        // Test optional fields
        op.setCustomerNumber('CUST001')
            .setCompanyName('MyCompany')
            .setAddress('Somewhere')
            .setTelephoneNumber('0912345678')
            .setTradingSlang('Slang')
            .setSalesName('SalesMan')
            .setContactAddress('ContactAddr')

        const payload = op.getPayload()
        assert.strictEqual(payload.Data.Identifier, '12345678')
        assert.strictEqual(payload.Data.EmailAddress, 'test@example.com')
        assert.strictEqual(payload.Data.Action, MaintainAction.Add)
        assert.strictEqual(payload.Data.CustomerNumber, 'CUST001')
        assert.strictEqual(payload.Data.CompanyName, 'MyCompany')
        assert.strictEqual(payload.Data.Address, 'Somewhere')
        assert.strictEqual(payload.Data.TelephoneNumber, '0912345678')
        assert.strictEqual(payload.Data.TradingSlang, 'Slang')
        assert.strictEqual(payload.Data.SalesName, 'SalesMan')
        assert.strictEqual(payload.Data.ContactAddress, 'ContactAddr')
        assert.strictEqual(op.getRequestPath(), '/B2BInvoice/MaintainMerchantCustomerData')
    })

    it('should support helper methods', () => {
        const op = new MaintainMerchantCustomerData()
        op.setMerchantID('2000132')
        // Set required fields for validation to pass
        op.setIdentifier('12345678')
            .asBuyer()
            .setEmailAddress('test@example.com')

        op.update()
        assert.strictEqual(op.getPayload().Data.Action, MaintainAction.Update)

        op.delete()
        assert.strictEqual(op.getPayload().Data.Action, MaintainAction.Delete)

        op.asSeller()
        assert.strictEqual(op.getPayload().Data.type, CustomerType.Seller)

        op.asBoth()
        assert.strictEqual(op.getPayload().Data.type, CustomerType.Both)

        op.archiveMode()
        // Accessing private via Data payload
        assert.strictEqual(op.getPayload().Data.ExchangeMode, ExchangeMode.Archive)
    })

    it('should validate customer number length', () => {
        const op = new MaintainMerchantCustomerData()
        assert.throws(() => op.setCustomerNumber('a'.repeat(21)), /cannot exceed 20 characters/)
    })

    it('should validate identifier format', () => {
        const op = new MaintainMerchantCustomerData()
        assert.throws(() => op.setIdentifier('123'), /must be exactly 8 digits/)
        assert.throws(() => op.setIdentifier('ABCDEFGH'), /must be exactly 8 digits/)
    })

    it('should validate email format', () => {
        const op = new MaintainMerchantCustomerData()
        assert.throws(() => op.setEmailAddress('invalid-email'), /Invalid email format/)
        assert.throws(() => op.setEmailAddress('a'.repeat(201)), /cannot exceed 200 characters/)
    })

    it('should validate multiple emails', () => {
        const op = new MaintainMerchantCustomerData()
        op.setMerchantID('2000132')
        op.add().setIdentifier('12345678').asBuyer().exchangeMode()
        op.setEmailAddress(['a@b.com', 'c@d.com'])
        assert.strictEqual(op.getPayload().Data.EmailAddress, 'a@b.com;c@d.com')
    })

    it('should validate sales name length', () => {
        const op = new MaintainMerchantCustomerData()
        assert.throws(() => op.setSalesName('a'.repeat(21)), /cannot exceed 20 characters/)
    })

    it('should validate contact address length', () => {
        const op = new MaintainMerchantCustomerData()
        assert.throws(() => op.setContactAddress('a'.repeat(101)), /cannot exceed 100 characters/)
    })

    it('should throw error if Action is missing', () => {
        const op = new MaintainMerchantCustomerData()
        op.setMerchantID('2000132')
        op.setIdentifier('12345678').asBuyer().setEmailAddress('a@b.com')
        assert.throws(() => op.getPayload(), /Action is required/)
    })

    it('should throw error if Identifier is missing', () => {
        const op = new MaintainMerchantCustomerData()
        op.setMerchantID('2000132')
        op.add().asBuyer().setEmailAddress('a@b.com').exchangeMode()
        // Identifier not set
        assert.throws(() => op.getPayload(), /Identifier is required/)
    })

    it('should throw error if type is missing', () => {
        const op = new MaintainMerchantCustomerData()
        op.setMerchantID('2000132')
        op.add().setIdentifier('12345678').setEmailAddress('a@b.com').exchangeMode()
        // Type not set
        assert.throws(() => op.getPayload(), /type is required/)
    })

    it('should throw error if EmailAddress is missing', () => {
        const op = new MaintainMerchantCustomerData()
        op.setMerchantID('2000132')
        op.add().setIdentifier('12345678').asBuyer().exchangeMode()
        // Email not set
        assert.throws(() => op.getPayload(), /EmailAddress is required/)
    })

    it('should throw error if ExchangeMode missing for Add', () => {
        const op = new MaintainMerchantCustomerData()
        op.setMerchantID('2000132')
        op.add().setIdentifier('12345678').asBuyer().setEmailAddress('a@b.com')
        // ExchangeMode not set
        assert.throws(() => op.getPayload(), /ExchangeMode cannot be empty when adding/)
    })
})
