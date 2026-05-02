# Testing & Git Hooks Setup Guide

## Overview
This project has comprehensive testing and git automation setup with:
- **Jest** for unit tests with 80%+ code coverage target
- **ESLint** for code quality and style checking
- **Prettier** for automatic code formatting
- **Husky** for git hooks
- **Commitlint** for conventional commit messages

## Running Tests

### Test Commands
```bash
# Run all tests
npm run test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage report
npm run test:cov
```

### Coverage Report
Coverage reports are generated in the `coverage/` directory. Open `coverage/lcov-report/index.html` in a browser to see detailed coverage information.

**Coverage Targets:** 80% minimum (branches, functions, lines, statements)

## Code Quality

### Linting
```bash
# Check for linting errors
npm run lint

# Fix linting errors automatically
npm run lint:fix
```

### Formatting
```bash
# Format code according to Prettier rules
npm run format

# Check if code matches formatting rules
npm run format -- --check
```

## Git Hooks (Husky)

This project uses Husky to automate git hooks. Hooks are configured in `.husky/` directory:

### Pre-Commit Hook (`.husky/pre-commit`)
Runs automatically before each commit:
- ✅ Code formatting check
- ✅ ESLint validation
- ✅ Unit tests with coverage
- ✅ TypeScript build
- ✅ Console.log detection
- ✅ Coverage threshold validation

**What it checks:**
1. **Formatting**: All code must be formatted with Prettier
2. **Linting**: No ESLint errors allowed
3. **Tests**: All tests must pass
4. **Coverage**: Must meet 80% coverage threshold
5. **Build**: TypeScript must compile successfully
6. **Debug statements**: No console.log allowed (except in logging services)

### Commit Message Hook (`.husky/commit-msg`)
Validates commit message format using Conventional Commits:

**Format:** `type(scope): subject`

**Valid Types:**
- `feat` - A new feature (✨)
- `fix` - A bug fix (🐛)
- `docs` - Documentation changes (📚)
- `style` - Code style changes (🎨)
- `refactor` - Code refactoring (♻️)
- `perf` - Performance improvements (⚡)
- `test` - Adding or updating tests (🧪)
- `chore` - Build, dependencies, tooling (🔧)
- `ci` - CI/CD configuration (🚀)
- `build` - Build system changes (🏗️)

**Examples:**
```
feat(user): add password reset functionality
fix(chat): resolve message parsing error
docs(readme): update setup instructions
test(workout): add comprehensive test cases
chore(deps): update dependencies to latest version
```

### Prepare Commit Message Hook (`.husky/prepare-commit-msg`)
Displays helpful commit message format guide when running `git commit`.

## Workflow

### Making Changes
1. **Make your code changes**
2. **Stage your changes:** `git add .`
3. **Commit (hooks run automatically):**
   ```bash
   git commit -m "feat(module): description of changes"
   ```

### If Hooks Fail

**Formatting errors:**
```bash
npm run format  # Auto-fix formatting
git add .
git commit -m "..."
```

**Linting errors:**
```bash
npm run lint:fix  # Auto-fix linting issues
git add .
git commit -m "..."
```

**Test failures:**
```bash
npm run test:watch  # Fix failing tests
npm run test:cov    # Check coverage
git add .
git commit -m "..."
```

**Build errors:**
```bash
npm run build  # Check TypeScript compilation
# Fix errors in source code
git add .
git commit -m "..."
```

### Bypass Hooks (Not Recommended)
```bash
git commit -m "..." --no-verify
```

## Commit Message Validation

### What's Validated
- Type is one of the valid types
- Has proper format: `type(scope): subject`
- Subject line starts with lowercase
- Subject line doesn't end with period

### Helpful Tips
- Keep commits atomic (one change per commit)
- Write descriptive commit messages
- Include scope for clarity
- Use imperative mood in subject line

## Project Structure

```
gym-buddy/
├── src/
│   ├── modules/           # Feature modules
│   │   ├── health/       # Health check (100% covered ✅)
│   │   ├── user/         # User management
│   │   ├── chat/         # Chat functionality
│   │   ├── workout/      # Workout tracking
│   │   └── vapi/         # VAPI integration (75%+ covered)
│   ├── entities/         # Database entities
│   ├── dtos/            # Data transfer objects
│   └── config/          # Configuration
├── .husky/              # Git hooks
├── jest.config.js       # Jest configuration
├── .eslintrc.json       # ESLint configuration
├── commitlint.config.js # Commit message linting
└── package.json         # Project dependencies
```

## Configuration Files

### jest.config.js
- **Test discovery:** `*.spec.ts` files
- **Coverage threshold:** 80% (global)
- **Excluded from coverage:** `*.module.ts`, `main.ts`, `config/`
- **Reports:** Generated in `coverage/` directory

### .eslintrc.json
- **Parser:** TypeScript ESLint parser
- **Rules:** Strict TypeScript rules with warnings for `any`
- **Formatting:** Prettier integration for auto-formatting

### commitlint.config.js
- **Standard:** Conventional Commits
- **Parser:** Commit message parser
- **Validation:** Format and type checking

## Development Best Practices

1. **Before committing:**
   - Run `npm run test:cov` to check coverage
   - Run `npm run lint:fix` to auto-fix issues
   - Run `npm run format` to format code

2. **Write tests:**
   - Tests should be in same directory as source
   - Naming convention: `feature.spec.ts`
   - Aim for >80% coverage per file

3. **Keep commits clean:**
   - One feature/fix per commit
   - Use conventional commit format
   - Write clear, descriptive messages

4. **Code quality:**
   - Follow ESLint rules
   - Use Prettier formatting
   - Avoid console.log statements

## Troubleshooting

### Hooks not running?
```bash
# Reinstall husky hooks
npm run prepare
```

### Can't commit due to formatting?
```bash
npm run format
git add .
git commit -m "..."
```

### Tests failing?
```bash
npm run test:watch
# Fix failing tests, then try commit again
```

### Build failing?
```bash
npm run build
# Fix TypeScript errors
git add .
git commit -m "..."
```

## Coverage Report

Generate and view coverage report:
```bash
npm run test:cov
open coverage/lcov-report/index.html
```

**Current Coverage Status:**
- ✅ Health module: 100%
- ✅ VAPI service: 75%+
- 🚧 Other modules: In progress

**Target:** 80% overall coverage

## Next Steps

1. **Expand test coverage** for remaining modules
2. **Increase coverage threshold** as more tests are added
3. **Add integration tests** for API endpoints
4. **Set up CI/CD** pipeline with coverage gates
