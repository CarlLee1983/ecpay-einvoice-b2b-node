# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## 1.0.0 (2025-12-08)

### Features

- initial release with full ECPay B2B e-Invoice API support ([6d7d04c](https://github.com/CarlLee1983/ecpay-einvoice-b2b-node/commit/6d7d04cbf40fac2eaef8ede12eacc7df5ed06d35))

## [Unreleased]

### Added

- Initial release with full ECPay B2B e-Invoice API support
- 13 Operations: IssueInvoice, Allowance, Invalid, Reject, and confirmations
- 12 Queries: GetIssue, GetAllowance, GetInvalid, GetReject, and more
- AES encryption/decryption support
- TypeScript types and ESM/CJS dual export
- Comprehensive test suite (201 tests, 91%+ coverage)
- GitHub Actions CI/CD workflows
- Coverage threshold enforcement (80%)

### Security

- Secure AES-128-CBC encryption for API payloads
- Environment-based configuration for sensitive credentials

## [1.0.0] - 2024-12-08

### Added

- Initial public release
