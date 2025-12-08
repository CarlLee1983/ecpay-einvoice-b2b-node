import { describe, it } from 'node:test'
import assert from 'node:assert'
import { InvoiceTag, AllowanceTags, isAllowanceTag } from '../../src/enums/InvoiceTag'

describe('InvoiceTag Enum', () => {
    describe('AllowanceTags', () => {
        it('should include all allowance-related tags', () => {
            assert.ok(AllowanceTags.includes(InvoiceTag.Allowance))
            assert.ok(AllowanceTags.includes(InvoiceTag.AllowanceInvalid))
            assert.ok(AllowanceTags.includes(InvoiceTag.AllowanceConfirm))
            assert.ok(AllowanceTags.includes(InvoiceTag.AllowanceInvalidConfirm))
        })
    })

    describe('isAllowanceTag', () => {
        it('should return true for allowance tags', () => {
            assert.strictEqual(isAllowanceTag(InvoiceTag.Allowance), true)
            assert.strictEqual(isAllowanceTag(InvoiceTag.AllowanceInvalid), true)
            assert.strictEqual(isAllowanceTag(InvoiceTag.AllowanceConfirm), true)
            assert.strictEqual(isAllowanceTag(InvoiceTag.AllowanceInvalidConfirm), true)
        })

        it('should return false for non-allowance tags', () => {
            assert.strictEqual(isAllowanceTag(InvoiceTag.Issue), false)
            assert.strictEqual(isAllowanceTag(InvoiceTag.Invalid), false)
            assert.strictEqual(isAllowanceTag(InvoiceTag.Reject), false)
            assert.strictEqual(isAllowanceTag(InvoiceTag.IssueConfirm), false)
            assert.strictEqual(isAllowanceTag(InvoiceTag.InvalidConfirm), false)
            assert.strictEqual(isAllowanceTag(InvoiceTag.RejectConfirm), false)
        })
    })
})
