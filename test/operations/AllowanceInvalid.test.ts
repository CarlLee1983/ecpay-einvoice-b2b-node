import { describe, it } from 'node:test'
import assert from 'node:assert'
import { AllowanceInvalid } from '../../src/operations/AllowanceInvalid'

describe('AllowanceInvalid Operation', () => {
    it('should set valid fields correctly', () => {
        const op = new AllowanceInvalid()
        op.setMerchantID('2000132')
        op.setAllowanceNumber('AB123456780000')
            .setAllowanceDate('2023-10-01')
            .setInvalidReason('Cancel Allowance')
            .salesInvoice()

        const payload = op.getPayload()
        assert.strictEqual(payload.Data.AllowanceNumber, 'AB123456780000')
        assert.strictEqual(payload.Data.InvalidReason, 'Cancel Allowance')
    })

    it('should throw error if AllowanceNumber is missing', () => {
        const op = new AllowanceInvalid()
        op.setMerchantID('2000132')
        op.setAllowanceDate('2023-10-01').setInvalidReason('R')
        assert.throws(() => op.getPayload(), /AllowanceNumber is required/)
    })

    it('should throw error if AllowanceNumber Invalid', () => {
        const op = new AllowanceInvalid()
        assert.throws(() => op.setAllowanceNumber('123'), /AllowanceNumber must be 14 characters/)
    })
})
