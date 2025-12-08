import { describe, it } from 'node:test'
import assert from 'node:assert'
import {
  EcPayClient,
  IssueInvoice,
  InvoiceTerm,
  GetInvoiceWordSetting,
  B2BInvoiceCategory,
} from '../src/index'

describe('EcPay B2B SDK Basic Usage', () => {
  it('should instantiate Client', () => {
    const client = new EcPayClient('https://einvoice-stage.ecpay.com.tw/B2BInvoice', 'key', 'iv')
    assert.ok(client)
  })

  it('should instantiate IssueInvoice Operation', () => {
    const op = new IssueInvoice()
    op.setRelateNumber('Relate12345')
    assert.strictEqual(op.getRequestPath(), '/B2BInvoice/Issue')
  })

  it('should instantiate GetInvoiceWordSetting Query', () => {
    const query = new GetInvoiceWordSetting()
    query.setInvoiceTerm(InvoiceTerm.All)
    assert.strictEqual(query.getRequestPath(), '/B2BInvoice/GetInvoiceWordSetting')
  })

  it('should access Enums', () => {
    assert.strictEqual(B2BInvoiceCategory.Sales, 0)
  })
})
