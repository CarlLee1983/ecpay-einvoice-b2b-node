import { describe, it } from 'node:test'
import assert from 'node:assert'
import { AllowanceConfirm } from '../../src/operations/AllowanceConfirm'
import { ConfirmAction } from '../../src/enums/ConfirmAction'

describe('AllowanceConfirm Operation', () => {
    it('should set valid fields correctly', () => {
        const op = new AllowanceConfirm()
        op.setMerchantID('2000132')
        op.setAllowanceNumber('AB123456780000')
            .setAllowanceDate('2023-10-01')
            .confirm()

        const payload = op.getPayload()
        assert.strictEqual(payload.Data.AllowanceNumber, 'AB123456780000')
        assert.strictEqual(payload.Data.ConfirmAction, ConfirmAction.Confirm)
    })

    it('should throw error if AllowanceNumber is missing', () => {
        const op = new AllowanceConfirm()
        op.setMerchantID('2000132')
        op.setAllowanceDate('2023-10-01').confirm()
        assert.throws(() => op.getPayload(), /AllowanceNumber is required/)
    })
})
