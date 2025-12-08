# ECPay B2B E-Invoice Node.js SDK

[繁體中文](./README.md) | **English**

A Node.js wrapper for ECPay B2B e-Invoice API.
Supports TypeScript and is compatible with Node.js and Bun runtimes.

## Features

- Full TypeScript Support
- All major B2B invoice operations (Issue, Allowance, Invalid, Reject, Confirm)
- Complete query functionality
- Automatic AES encryption and URL Encoding

## Installation

```bash
npm install ecpay-einvoice-b2b-node
# or
bun add ecpay-einvoice-b2b-node
```

## Quick Start

### 1. Initialize Client

```typescript
import { EcPayClient } from 'ecpay-einvoice-b2b-node';

// Use credentials provided by ECPay
const client = new EcPayClient(
  '2000132',          // MerchantID
  '09a6a814578b9487', // HashKey
  '9016149959546b48'  // HashIV
);
```

## Operations

### Issue Invoice (IssueInvoice)

```typescript
import { IssueInvoice, InvType, TaxType, VatType } from 'ecpay-einvoice-b2b-node';

const issue = new IssueInvoice();
issue.setMerchantID('2000132')
     .setRelateNumber('ORDER' + Date.now()) // Unique order number
     .setCustomerIdentifier('12345678')     // Buyer Tax ID
     .setCustomerName('Test Company')
     .setCustomerAddr('123 Test Street...')
     .setCustomerEmail('test@example.com')
     .setTaxType(TaxType.Taxable)
     .setInvType(InvType.Apply) // Standard B2B
     .setVatType(VatType.Two)   // Duplicate
     .addItem({
         ItemName: 'Service Fee',
         ItemCount: 1,
         ItemWord: 'unit',
         ItemPrice: 1000,
         ItemTaxType: TaxType.Taxable,
         ItemAmount: 1000,
         ItemRemark: 'December service fee'
     });

try {
    const response = await client.send(issue);
    console.log('Invoice issued:', response);
} catch (error) {
    console.error('Failed to issue invoice:', error);
}
```

### Issue Allowance

Used for partial or full refunds.

```typescript
import { Allowance, TaxType } from 'ecpay-einvoice-b2b-node';

const allowance = new Allowance();
allowance.setMerchantID('2000132')
         .setInvoiceNumber('AB12345678')
         .setAllowanceDate('2023-12-08')
         .setBuyerIdentifier('12345678')
         .setSellerIdentifier('2000132')
         .addItem({
             ItemName: 'Service Fee',
             ItemCount: 1,
             ItemWord: 'unit',
             ItemPrice: 1000,
             ItemTaxType: TaxType.Taxable,
             ItemAmount: 1000
         });

const response = await client.send(allowance);
```

### Invalid Invoice

```typescript
import { Invalid } from 'ecpay-einvoice-b2b-node';

const invalid = new Invalid();
invalid.setMerchantID('2000132')
       .setInvoiceNumber('AB12345678')
       .setInvoiceDate('2023-12-08')
       .setInvalidReason('Order cancelled');

const response = await client.send(invalid);
```

### Add Invoice Word Setting

Must configure invoice track before issuing invoices.

```typescript
import { AddInvoiceWordSetting, InvoiceTerm, InvoiceHeader } from 'ecpay-einvoice-b2b-node';

const word = new AddInvoiceWordSetting();
word.setMerchantID('2000132')
    .setInvoiceYear(2023)
    .setInvoiceTerm(InvoiceTerm.Dec)
    .setInvoiceHeader(InvoiceHeader.General)
    .setInvoiceCategory('1')
    .setInvoiceStart('AB12345600')
    .setInvoiceEnd('AB12345699');

const response = await client.send(word);
```

## Queries

### Get Invoice Details (GetIssue)

```typescript
import { GetIssue } from 'ecpay-einvoice-b2b-node';

const query = new GetIssue();
query.setMerchantID('2000132')
     .setRelateNumber('ORDER1701999999');

const response = await client.send(query);
```

### Get Invoice Word Setting

```typescript
import { GetInvoiceWordSetting, InvoiceTerm } from 'ecpay-einvoice-b2b-node';

const query = new GetInvoiceWordSetting();
query.setMerchantID('2000132')
     .setInvoiceYear(2023)
     .setInvoiceTerm(InvoiceTerm.Dec);

const response = await client.send(query);
```

## Supported Features

### Operations
- `IssueInvoice` - Issue invoice
- `Allowance` - Issue allowance
- `Invalid` - Invalidate invoice
- `AllowanceInvalid` - Invalidate allowance
- `Reject` - Reject invoice
- `IssueConfirm` - Confirm issued invoice
- `AllowanceConfirm` - Confirm allowance
- `InvalidConfirm` - Confirm invalidation
- `MaintainMerchantCustomerData` - Maintain customer data
- `UpdateInvoiceWordStatus` - Update invoice track status

### Queries
- `GetIssue`
- `GetAllowance`
- `GetInvalid`
- `GetReject`
- `GetInvoiceWordSetting`
- `GetGovInvoiceWordSetting`
- And corresponding `Confirm` queries

## Error Handling

All API errors or validation failures throw `EcPayError`.

```typescript
import { EcPayError } from 'ecpay-einvoice-b2b-node';

try {
  // ...
} catch (e) {
  if (e instanceof EcPayError) {
    console.error('ECPay Error:', e.message);
  }
}
```

## License

MIT
