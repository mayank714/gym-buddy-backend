# 🤝 Contributing to Gym Buddy

Thank you for your interest in contributing to Gym Buddy! This document provides guidelines and instructions for contributing to the project.

---

## 📋 Code of Conduct

We are committed to providing a welcoming and inclusive environment. Please:
- Be respectful and professional
- Welcome diverse perspectives
- Report unacceptable behavior to maintainers

---

## 🚀 Getting Started

### 1. Fork the Repository

```bash
# Visit GitHub and click "Fork"
```

### 2. Clone Your Fork

```bash
git clone https://github.com/YOUR_USERNAME/gym-buddy.git
cd gym-buddy
```

### 3. Create Feature Branch

```bash
git checkout -b feature/amazing-feature
```

### 4. Make Changes

```bash
# Edit files
npm run start:dev  # Test your changes
```

### 5. Run Tests

```bash
npm test
```

### 6. Lint Code

```bash
npm run lint
npm run format
```

### 7. Commit Changes

```bash
git add .
git commit -m "Add amazing feature"
```

### 8. Push to Fork

```bash
git push origin feature/amazing-feature
```

### 9. Create Pull Request

- Go to GitHub
- Click "New Pull Request"
- Write clear description
- Submit!

---

## 📝 Commit Message Guidelines

Use conventional commits:

```
type(scope): short description

Longer description if needed.

Fixes #123
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Code style
- `refactor`: Code refactoring
- `test`: Tests
- `chore`: Maintenance

**Examples:**
```
feat(vapi): add phone call support
fix(chat): resolve message ordering issue
docs(api): update endpoint documentation
```

---

## 🐛 Reporting Bugs

### Create an Issue

1. Go to GitHub Issues
2. Click "New Issue"
3. Use bug report template
4. Include:
   - Description
   - Steps to reproduce
   - Expected behavior
   - Actual behavior
   - Environment (OS, Node version, etc.)

### Example

```markdown
**Description:**
Chat messages are not being stored

**Steps to Reproduce:**
1. Create user
2. Create conversation
3. Send message
4. Refresh page
5. Message is gone

**Expected:** Message persists
**Actual:** Message lost

**Environment:**
- OS: macOS 12.0
- Node: 18.12.0
- npm: 8.19.2
```

---

## ✨ Feature Requests

### Create an Issue

1. Go to GitHub Issues
2. Click "New Issue"
3. Use feature request template
4. Include:
   - Feature description
   - Use case / motivation
   - Proposed implementation (if applicable)

### Example

```markdown
**Title:** Add voice recording playback

**Description:**
Users should be able to listen back to their workout session audio

**Use Case:**
Coaches can review coaching quality, users can hear themselves

**Implementation:**
Add audio player component to conversation history page
```

---

## 💻 Development Setup

### Install Dependencies

```bash
npm install
```

### Environment Setup

```bash
cp .env.example .env
# Edit .env with your values
```

### Start Development

```bash
npm run start:dev
```

### Available Scripts

```bash
npm run start      # Production
npm run start:dev  # Development with hot reload
npm run build      # Build for production
npm test           # Run tests
npm run lint       # Check code quality
npm run format     # Format code
```

---

## 📚 Project Structure

```
src/
├── modules/           # Feature modules
│   ├── health/
│   ├── vapi/
│   ├── user/
│   ├── chat/
│   └── workout/
├── entities/          # Database entities
├── dtos/             # Data transfer objects
├── config/           # Configuration
└── main.ts           # Entry point
```

### Adding New Module

```bash
# Create module structure
src/modules/new-feature/
├── new-feature.controller.ts
├── new-feature.service.ts
├── new-feature.module.ts
└── dto/
    └── new-feature.dto.ts
```

---

## 🧪 Testing

### Write Tests

```typescript
// src/modules/user/user.service.spec.ts
describe('UserService', () => {
  let service: UserService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UserService],
    }).compile();

    service = module.get<UserService>(UserService);
  });

  it('should create user', async () => {
    const result = await service.createUser({
      name: 'Test',
      email: 'test@example.com',
    });
    expect(result).toBeDefined();
  });
});
```

### Run Tests

```bash
npm test
npm test -- --coverage
```

---

## 📖 Documentation

### Update API Docs

If you add/modify endpoints:
1. Update comments in controller
2. Update `@ApiOperation`, `@ApiResponse`
3. Update [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)
4. Update Postman collection

### Add Examples

Add example requests to [examples/requests.md](./examples/requests.md)

---

## 🔒 Security Guidelines

### Sensitive Data

- Never commit `.env` with real values
- Keep API keys confidential
- Validate user input
- Sanitize outputs
- Use parameterized queries

### Code Review

- Security-focused reviews
- Dependency updates checked
- No hardcoded secrets
- Proper error handling

---

## 🎯 Review Process

1. **Automated Checks**
   - Tests pass
   - Linting passes
   - No security issues

2. **Code Review**
   - Maintainer reviews code
   - Questions/suggestions
   - Approval or changes requested

3. **Merge**
   - Approved PR merged
   - Branch deleted
   - Deployed

---

## 📦 Dependency Updates

### Adding Dependencies

```bash
npm install package-name
```

### Updating Dependencies

```bash
npm update
npm audit  # Check for vulnerabilities
```

### Removing Dependencies

```bash
npm uninstall package-name
```

Always test after dependency changes!

---

## 🚀 Performance Considerations

- Minimize database queries (use joins)
- Cache frequently accessed data
- Optimize large API responses
- Use pagination for lists
- Monitor performance impact

---

## 📄 Documentation Standards

### Code Comments

```typescript
// ✅ Good
/**
 * Finds users by fitness level
 * @param level - User fitness level (beginner, intermediate, advanced)
 * @returns Array of users with matching level
 */
async getUsersByLevel(level: string): Promise<User[]> {
  // Implementation
}

// ❌ Bad
// Get users
async getUsers() {
  // code
}
```

### README/Docs

- Clear and concise
- Code examples included
- Proper formatting (Markdown)
- Links to related docs
- Keep up-to-date

---

## 🎁 Recognition

Contributors recognized in:
- README.md (Contributors section)
- CHANGELOG.md
- GitHub contributors page

---

## 📞 Questions?

- Create a Discussion on GitHub
- Email: support@gymmbuddy.app
- Check existing documentation

---

## 🙏 Thank You!

Your contributions help make Gym Buddy better for everyone. We appreciate your time and effort!

---

**Last Updated:** January 2024
