import { describe, it } from 'node:test'
import assert from 'node:assert'
import { AllowanceInvalidConfirm } from '../../src/operations/AllowanceInvalidConfirm'
import { ConfirmAction } from '../../src/enums/ConfirmAction'

describe('AllowanceInvalidConfirm Operation', () => {
    it('should set valid fields correctly', () => {
        const op = new AllowanceInvalidConfirm()
        op.setMerchantID('2000132')
        op.setAllowanceNumber('AB123456780000')
            .setAllowanceDate('2023-10-01')
            .confirm()

        const payload = op.getPayload()
        assert.strictEqual(payload.Data.AllowanceNumber, 'AB123456780000')
        assert.strictEqual(payload.Data.ConfirmAction, ConfirmAction.Confirm)
    })

    it('should throw error if AllowanceNumber is missing', () => {
        const op = new AllowanceInvalidConfirm()
        op.setMerchantID('2000132')
        op.setAllowanceDate('2023-10-01').confirm()
        assert.throws(() => op.getPayload(), /AllowanceNumber is required/)
    })
})
