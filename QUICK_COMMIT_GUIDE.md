# Quick Reference - Git Commits & Testing

## 🚀 Quick Start

### Make a Commit
```bash
# 1. Make changes to files
# 2. Stage changes
git add .

# 3. Commit with proper message (hooks run automatically!)
git commit -m "feat(module): description"
```

### Common Commands
```bash
# Run tests
npm run test              # Run once
npm run test:watch       # Run in watch mode

# Check coverage
npm run test:cov

# Format code
npm run format

# Fix linting
npm run lint:fix

# Build project
npm run build
```

## 📝 Commit Message Format

**Pattern:** `type(scope): subject`

### Types
```
feat     - New feature
fix      - Bug fix
docs     - Documentation
style    - Formatting (no code changes)
refactor - Code refactoring
perf     - Performance
test     - Adding tests
chore    - Dependencies, build
ci       - CI/CD config
build    - Build system
```

### Examples
```
✅ GOOD:
git commit -m "feat(user): add email verification"
git commit -m "fix(chat): resolve message encoding bug"
git commit -m "test(workout): add service tests"
git commit -m "docs(readme): update installation steps"

❌ AVOID:
git commit -m "fixed stuff"
git commit -m "FEATURE: new thing"
git commit -m "Updates"
```

## 🔄 Pre-Commit Checks (Automatic)

When you commit, these run automatically:
1. ✓ **Format Check** - Code must be formatted with Prettier
2. ✓ **Lint Check** - No ESLint errors
3. ✓ **Tests** - All tests pass + 80% coverage
4. ✓ **Build** - TypeScript compiles
5. ✓ **Debug Check** - No console.log (use Logger)

## ⚠️ If Commit Fails

### Fix Formatting
```bash
npm run format
git add .
git commit -m "..."
```

### Fix Linting  
```bash
npm run lint:fix
git add .
git commit -m "..."
```

### Fix Tests
```bash
npm run test:watch  # Debug failing tests
npm run test:cov    # Check coverage
git add .
git commit -m "..."
```

### Fix Build
```bash
npm run build       # Check for TypeScript errors
# Fix errors in src/
git add .
git commit -m "..."
```

## 📁 Test Files Location

Tests go in same directory as source:
```
src/modules/user/
├── user.service.ts
├── user.service.spec.ts        ← Test file
├── user.controller.ts
├── user.controller.spec.ts     ← Test file
```

## 🎯 Coverage Target

- **Minimum:** 80% (all modules)
- **Current:** ✅ Health 100%, ✅ VAPI 75%+
- **Command:** `npm run test:cov`

## 📋 Folder Structure

```
gym-buddy/
├── .husky/              ← Git hooks
├── src/
│   ├── modules/         ← Features (user, chat, workout, vapi, health)
│   ├── entities/        ← Database models
│   ├── dtos/           ← Data transfer objects
│   └── config/         ← Configuration
├── jest.config.js       ← Test configuration
├── .eslintrc.json       ← Lint rules
├── commitlint.config.js ← Commit validation
├── TESTING_GUIDE.md     ← Full documentation
└── package.json
```

## 🔗 More Info

- Full guide: `TESTING_GUIDE.md`
- Setup details: `SETUP_COMPLETE.md`
- Code: `src/**/*.ts`
- Tests: `src/**/*.spec.ts`

## 💡 Pro Tips

1. **Use watch mode during development:**
   ```bash
   npm run test:watch
   ```

2. **Check before pushing:**
   ```bash
   npm run test:cov    # Coverage report
   npm run lint        # Linting issues
   npm run build       # Build errors
   ```

3. **Format on save** (VSCode):
   - Install Prettier extension
   - Settings → Format On Save

4. **Commit frequently:**
   - One logical change per commit
   - Makes history clean and reviewable

5. **Reference issues in commits:**
   ```bash
   git commit -m "fix(#123): resolve login issue"
   ```

## 🆘 Bypass Hooks (Not Recommended)

```bash
git commit -m "..." --no-verify
```

Only use if absolutely necessary!

---

**Happy committing! 🎉**
