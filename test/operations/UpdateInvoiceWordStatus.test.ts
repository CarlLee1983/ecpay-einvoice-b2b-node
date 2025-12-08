import { describe, it } from 'node:test'
import assert from 'node:assert'
import { UpdateInvoiceWordStatus } from '../../src/operations/UpdateInvoiceWordStatus'
import { InvoiceWordStatus } from '../../src/enums/InvoiceWordStatus'

describe('UpdateInvoiceWordStatus Operation', () => {
    it('should set valid fields correctly', () => {
        const op = new UpdateInvoiceWordStatus()
        op.setMerchantID('2000132')
        op.setTrackID('TRK123')
        op.disable()

        const payload = op.getPayload()
        assert.strictEqual(payload.Data.TrackID, 'TRK123')
        assert.strictEqual(payload.Data.InvoiceStatus, InvoiceWordStatus.Disabled)
    })

    it('should throw error if TrackID missing', () => {
        const op = new UpdateInvoiceWordStatus()
        op.setMerchantID('2000132')
        assert.throws(() => op.getPayload(), /TrackID is required/)
    })
})
