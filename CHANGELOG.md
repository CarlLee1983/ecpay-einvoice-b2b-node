# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.2](https://github.com/CarlLee1983/ecpay-einvoice-b2b-node/compare/v1.1.1...v1.1.2) (2025-12-08)


### Bug Fixes

* integrate publish into release workflow for automatic npm publishing ([7de1643](https://github.com/CarlLee1983/ecpay-einvoice-b2b-node/commit/7de1643ac4aee52474c4dd2f7b1b1c7dfc931547))

## [1.1.1](https://github.com/CarlLee1983/ecpay-einvoice-b2b-node/compare/v1.1.0...v1.1.1) (2025-12-08)


### Bug Fixes

* add repository field for npm provenance verification ([9d05e62](https://github.com/CarlLee1983/ecpay-einvoice-b2b-node/commit/9d05e621dd295dd2ed807f70b2b0b2fc0b73b662))

## [1.1.0](https://github.com/CarlLee1983/ecpay-einvoice-b2b-node/compare/v1.0.1...v1.1.0) (2025-12-08)


### Features

* add workflow_dispatch to publish workflow for manual triggering ([1199088](https://github.com/CarlLee1983/ecpay-einvoice-b2b-node/commit/11990881b02f9eb00e87866912ab498953d49974))

## [1.0.1](https://github.com/CarlLee1983/ecpay-einvoice-b2b-node/compare/v1.0.0...v1.0.1) (2025-12-08)


### Bug Fixes

* correct CJS output path from index.cjs to index.js ([7e60f4b](https://github.com/CarlLee1983/ecpay-einvoice-b2b-node/commit/7e60f4be77e9181de1eed0f7eefbe042670f3f0f))
* correct types path in exports and add prepublishOnly script ([d2a635d](https://github.com/CarlLee1983/ecpay-einvoice-b2b-node/commit/d2a635d9df03d681734f73b42b410d7b2d91e45a))
* improve CI build artifact verification with detailed output ([9b19c2f](https://github.com/CarlLee1983/ecpay-einvoice-b2b-node/commit/9b19c2fc9942cbea273a9bc95b2c7ab421d273fb))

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
