# Security Policy

[繁體中文](./SECURITY.md) | **English**

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 1.x     | :white_check_mark: |

## Reporting a Vulnerability

If you discover a security vulnerability, please **do not** report it in public GitHub Issues.

Please contact us through:

1. Email the project maintainer
2. Use GitHub's [Security Advisories](https://github.com/CarlLee1983/ecpay-einvoice-b2b-node/security/advisories/new) feature

We will respond to your report within 48 hours.

## Security Best Practices

When using this SDK:

1. **Protect Your API Keys**
   - Do not commit `HashKey` and `HashIV` to version control
   - Use environment variables or secure secrets management

2. **Keep Dependencies Updated**
   - Regularly run `bun update`
   - Monitor security advisories

3. **Use HTTPS**
   - Ensure all API requests use HTTPS
