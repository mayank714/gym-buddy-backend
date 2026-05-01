# 📁 Gym Buddy Project Structure

Complete guide to the Gym Buddy project structure, file organization, and where to find everything.

---

## 📦 Project Root Structure

```
gym-buddy/
├── src/                          # Source code
├── dist/                         # Compiled output (generated)
├── node_modules/                 # Dependencies (generated)
├── examples/                     # Example requests and configurations
├── .env                          # Environment variables (local)
├── .env.example                  # Environment template
├── .env.production              # Production environment variables
├── .gitignore                   # Git ignore rules
├── .dockerignore                # Docker ignore rules
├── .eslintrc.json               # ESLint configuration
├── .prettierrc                  # Prettier code formatter config
├── package.json                 # Dependencies and scripts
├── tsconfig.json                # TypeScript configuration
├── jest.config.js               # Jest testing framework
├── nest-cli.json                # NestJS CLI configuration
├── docker-compose.yml           # Docker Compose for dev environment
├── Dockerfile                   # Docker image build
├── LICENSE                      # MIT License
├── README.md                    # Main project documentation
├── SETUP_GUIDE.md               # Installation and setup guide
├── API_DOCUMENTATION.md         # Complete API reference
├── VAPI_INTEGRATION.md          # VAPI setup and integration
├── CONTRIBUTING.md              # Contribution guidelines
├── CHANGELOG.md                 # Version history and changes
└── PROJECT_STRUCTURE.md         # This file
```

---

## 📂 Source Code Structure (`src/`)

```
src/
├── main.ts                      # Application entry point
├── app.module.ts                # Root module
│
├── modules/                     # Feature modules
│   ├── health/
│   │   ├── health.module.ts
│   │   └── health.controller.ts
│   │
│   ├── vapi/                   # VAPI Integration
│   │   ├── vapi.module.ts
│   │   ├── vapi.service.ts
│   │   ├── vapi.controller.ts
│   │   └── dto/
│   │
│   ├── user/                   # User Management
│   │   ├── user.module.ts
│   │   ├── user.service.ts
│   │   ├── user.controller.ts
│   │   └── user.spec.ts        # User tests (for testing)
│   │
│   ├── chat/                   # Chat & Conversations
│   │   ├── chat.module.ts
│   │   ├── chat.service.ts
│   │   ├── chat.controller.ts
│   │   └── chat.spec.ts
│   │
│   └── workout/                # Workout Management
│       ├── workout.module.ts
│       ├── workout.service.ts
│       ├── workout.controller.ts
│       └── workout.spec.ts
│
├── entities/                   # Database entities (TypeORM)
│   ├── user.entity.ts
│   ├── conversation.entity.ts
│   └── workout.entity.ts
│
├── dtos/                       # Data Transfer Objects
│   ├── user.dto.ts
│   ├── chat.dto.ts            # (Future)
│   └── workout.dto.ts         # (Future)
│
├── config/                     # Configuration files
│   ├── database.config.ts
│   ├── vapi.config.ts         # (Future)
│   └── app.config.ts          # (Future)
│
└── common/                     # Shared utilities (for future use)
    ├── exceptions/            # Custom exceptions
    ├── decorators/            # Custom decorators
    ├── middleware/            # Custom middleware
    └── utils/                 # Utility functions
```

---

## 📋 Core Files Explained

### `src/main.ts`
**Purpose:** Application entry point

```typescript
// What it does:
// 1. Initializes NestJS application
// 2. Enables CORS
// 3. Sets up Swagger documentation
// 4. Starts server on configured port
```

### `src/app.module.ts`
**Purpose:** Root module that imports all feature modules

```typescript
// What it does:
// 1. Configures environment variables
// 2. Sets up database connection
// 3. Imports all feature modules
```

### Module Files (e.g., `user.module.ts`)
**Purpose:** Defines module with providers and controllers

```typescript
@Module({
  imports: [TypeOrmModule.forFeature([User])],
  providers: [UserService],
  controllers: [UserController],
})
export class UserModule {}
```

### Service Files (e.g., `user.service.ts`)
**Purpose:** Business logic and database operations

```typescript
// Contains methods like:
// - createUser()
// - getUserById()
// - updateUser()
// - deleteUser()
```

### Controller Files (e.g., `user.controller.ts`)
**Purpose:** HTTP endpoints and request handling

```typescript
// Contains endpoints like:
// - @Post() createUser()
// - @Get() getAllUsers()
// - @Put() updateUser()
// - @Delete() deleteUser()
```

### Entity Files (e.g., `user.entity.ts`)
**Purpose:** Database schema definition

```typescript
@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;
  
  @Column()
  name: string;
  // ... other columns
}
```

### DTO Files (e.g., `user.dto.ts`)
**Purpose:** Data validation and transformation

```typescript
export class CreateUserDto {
  @IsString()
  name: string;
  
  @IsEmail()
  email: string;
  // ... other fields
}
```

---

## 🗂️ Module Organization

Each feature module follows this structure:

```
module-name/
├── module-name.module.ts        # Module definition
├── module-name.service.ts       # Business logic
├── module-name.controller.ts    # HTTP endpoints
├── module-name.service.spec.ts  # Unit tests (optional)
├── dto/
│   └── module-name.dto.ts       # Data transfer objects
└── interfaces/
    └── module-name.interface.ts # TypeScript interfaces (optional)
```

---

## 📁 Examples Directory

```
examples/
├── requests.md                  # cURL request examples
├── Postman/
│   └── Gym-Buddy.postman_collection.json
└── webhooks/                    # (Future)
    └── webhook-examples.md
```

---

## 🔧 Configuration Files

### Environment Files
- **`.env`** - Local development variables
- **`.env.example`** - Template for `.env`
- **`.env.production`** - Production variables

### TypeScript
- **`tsconfig.json`** - TypeScript compiler options
  - Compiler settings
  - Module resolution
  - Output directory

### NestJS
- **`nest-cli.json`** - NestJS CLI configuration
  - Source root
  - Build options
  - Plugin configuration

### Testing
- **`jest.config.js`** - Jest testing framework
  - Test file patterns
  - Coverage settings
  - Module mapping

### Linting & Formatting
- **`.eslintrc.json`** - ESLint code quality rules
- **`.prettierrc`** - Prettier code formatter style

### Git
- **`.gitignore`** - Files to exclude from git
- **`.dockerignore`** - Files to exclude from Docker image

---

## 🚀 How Code Flows Through the Application

### Request Flow

```
HTTP Request
    ↓
Router (Express)
    ↓
Controller (@Controller)
    ↓
Service (Business Logic)
    ↓
Repository (TypeORM)
    ↓
Database (SQLite/PostgreSQL)
    ↓
Response (JSON)
```

### Example: Create User

```
POST /users
    ↓
UserController.createUser()
    ↓
UserService.createUser()
    ↓
VapiService.createAssistant()
    ↓
Save to Database
    ↓
Return User Object
```

---

## 📊 Database Schema Files

Located in `src/entities/`:

### `user.entity.ts`
- Stores user profile information
- Links to VAPI assistant

### `conversation.entity.ts`
- Stores chat conversation data
- Links to user
- Contains transcripts and recommendations

### `workout.entity.ts`
- Stores workout plans
- Contains exercise details
- Tracks completion status

---

## 🔗 File Dependencies

### Import Graph

```
main.ts
  ↓
app.module.ts
  ├── health.module.ts
  ├── vapi.module.ts
  │   └── vapi.service.ts
  ├── user.module.ts
  │   ├── user.service.ts
  │   ├── user.controller.ts
  │   └── user.entity.ts
  ├── chat.module.ts
  │   ├── chat.service.ts
  │   ├── chat.controller.ts
  │   └── conversation.entity.ts
  └── workout.module.ts
      ├── workout.service.ts
      ├── workout.controller.ts
      └── workout.entity.ts
```

---

## 📖 Documentation File Map

| File | Purpose | Audience |
|------|---------|----------|
| README.md | Project overview | Everyone |
| SETUP_GUIDE.md | Installation steps | New developers |
| API_DOCUMENTATION.md | Complete API reference | API users |
| VAPI_INTEGRATION.md | VAPI setup and config | DevOps/Integration |
| CONTRIBUTING.md | How to contribute | Contributors |
| CHANGELOG.md | Version history | Maintainers |
| PROJECT_STRUCTURE.md | This file | Developers |

---

## 🔍 Finding Things

### "How do I find...?"

**User Creation Logic?**
```
→ src/modules/user/user.service.ts
→ createUser() method
```

**User Endpoint?**
```
→ src/modules/user/user.controller.ts
→ @Post() method
```

**Database Queries?**
```
→ src/modules/[feature]/[feature].service.ts
→ Uses TypeORM repository
```

**API Documentation?**
```
→ Start server
→ Visit http://localhost:3000/api/docs
→ Or read API_DOCUMENTATION.md
```

**VAPI Integration?**
```
→ src/modules/vapi/vapi.service.ts
→ Or read VAPI_INTEGRATION.md
```

**Example Requests?**
```
→ examples/requests.md
→ Or examples/Gym-Buddy.postman_collection.json
```

---

## 📝 Adding New Features

### Step 1: Create Module Structure
```bash
src/modules/feature-name/
├── feature-name.module.ts
├── feature-name.service.ts
├── feature-name.controller.ts
└── dto/
    └── feature-name.dto.ts
```

### Step 2: Create Entity (if needed)
```bash
src/entities/feature-name.entity.ts
```

### Step 3: Create Service
- Implement business logic
- Use entity repository
- Add database operations

### Step 4: Create Controller
- Define endpoints
- Add validation with DTOs
- Add Swagger decorators

### Step 5: Import Module
- Add to `app.module.ts`
- Register in imports array

### Step 6: Document
- Add to API_DOCUMENTATION.md
- Add example requests
- Update CONTRIBUTING.md

---

## 🗂️ Full File Tree

```
gym-buddy/
├── src/
│   ├── main.ts
│   ├── app.module.ts
│   ├── modules/
│   │   ├── health/
│   │   │   ├── health.module.ts
│   │   │   └── health.controller.ts
│   │   ├── vapi/
│   │   │   ├── vapi.module.ts
│   │   │   ├── vapi.service.ts
│   │   │   └── vapi.controller.ts
│   │   ├── user/
│   │   │   ├── user.module.ts
│   │   │   ├── user.service.ts
│   │   │   ├── user.controller.ts
│   │   │   └── user.spec.ts
│   │   ├── chat/
│   │   │   ├── chat.module.ts
│   │   │   ├── chat.service.ts
│   │   │   ├── chat.controller.ts
│   │   │   └── chat.spec.ts
│   │   └── workout/
│   │       ├── workout.module.ts
│   │       ├── workout.service.ts
│   │       ├── workout.controller.ts
│   │       └── workout.spec.ts
│   ├── entities/
│   │   ├── user.entity.ts
│   │   ├── conversation.entity.ts
│   │   └── workout.entity.ts
│   ├── dtos/
│   │   └── user.dto.ts
│   ├── config/
│   │   └── database.config.ts
│   └── common/
│       ├── exceptions/
│       ├── decorators/
│       ├── middleware/
│       └── utils/
├── examples/
│   ├── requests.md
│   └── Gym-Buddy.postman_collection.json
├── .env
├── .env.example
├── .env.production
├── .gitignore
├── .dockerignore
├── .eslintrc.json
├── .prettierrc
├── package.json
├── tsconfig.json
├── jest.config.js
├── nest-cli.json
├── docker-compose.yml
├── Dockerfile
├── LICENSE
├── README.md
├── SETUP_GUIDE.md
├── API_DOCUMENTATION.md
├── VAPI_INTEGRATION.md
├── CONTRIBUTING.md
├── CHANGELOG.md
└── PROJECT_STRUCTURE.md
```

---

## 📞 Questions?

If you can't find something:
1. Check this file first
2. Check CONTRIBUTING.md
3. Search the codebase
4. Create a GitHub issue

---

**Last Updated:** January 2024  
**Version:** 1.0.0
