# Contributing to ecpay-einvoice-b2b-node

[繁體中文](./CONTRIBUTING.md) | **English**

Thank you for considering contributing to this project! Here are the guidelines.

## Development Setup

1. Fork and clone this repository
2. Install dependencies:
   ```bash
   bun install
   ```
3. Verify tests pass:
   ```bash
   bun run test
   ```

## Development Workflow

### Branch Naming

- `feature/` - New features
- `fix/` - Bug fixes
- `docs/` - Documentation updates

### Commit Message Format

Please use [Conventional Commits](https://www.conventionalcommits.org/) format:

- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation update
- `test:` Test related
- `refactor:` Refactoring
- `chore:` Maintenance

### Code Style

- Run lint: `bun run lint`
- Run format: `bun run format`

### Test Requirements

- All new features must include tests
- Maintain 80%+ coverage
- Run coverage check: `bun run test:coverage:check`

## Pull Request Process

1. Ensure all tests pass
2. Ensure coverage threshold is met
3. Update relevant documentation
4. Submit PR and wait for review

## Bug Reports

Please use GitHub Issues and provide:

- Problem description
- Steps to reproduce
- Expected behavior
- Environment information

## License

Contributed code will be licensed under MIT.
