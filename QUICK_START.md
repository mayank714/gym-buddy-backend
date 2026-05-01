# 🎯 Gym Buddy - Quick Reference Guide

**TL;DR** - Essential commands and endpoints at a glance.

---

## ⚡ Installation (5 Minutes)

```bash
cd /Users/mayankverma/gym-buddy
npm install
cp .env.example .env
# Edit .env: Add VAPI_API_KEY
npm run start:dev
```

**Access:** http://localhost:3000/api/docs

---

## 📝 Common Commands

```bash
npm run start:dev      # Development (hot reload)
npm run build          # Build for production
npm start              # Run production
npm test               # Run tests
npm run lint           # Check code quality
npm run format         # Format code with Prettier
```

---

## 🔑 Essential Environment Variables

```env
VAPI_API_KEY=your_key_here
PORT=3000
NODE_ENV=development
DATABASE_TYPE=sqlite
WEBHOOK_URL=http://localhost:3000/vapi/webhook
```

---

## 📡 API Endpoints Cheat Sheet

### Health
```bash
GET /health
```

### Users
```bash
POST   /users                    # Create
GET    /users                    # Get all
GET    /users/:id                # Get one
PUT    /users/:id                # Update
DELETE /users/:id                # Delete
```

### Chat
```bash
POST   /chat/conversation/create/:userId     # New chat
GET    /chat/history/:userId                 # History
GET    /chat/conversation/:id                # Get chat
POST   /chat/message/:id                     # Add message
PUT    /chat/conversation/:id/end            # End chat
POST   /chat/conversation/:id/transcript     # Save transcript
```

### Workouts
```bash
POST   /workouts                             # Create
GET    /workouts/user/:userId                # Get all
GET    /workouts/user/:userId/today          # Today's
GET    /workouts/:id                         # Get one
PUT    /workouts/:id/status                  # Update status
DELETE /workouts/:id                         # Delete
```

### VAPI
```bash
POST   /vapi/webhook                         # Receive events
POST   /vapi/call/start/:userId              # Start call
POST   /vapi/chat/send/:userId               # Send message
```

---

## 🚀 Quick Test

```bash
# Test server
curl http://localhost:3000/health

# Create test user
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@test.com","age":25,"fitnessLevel":"beginner"}'

# Get users
curl http://localhost:3000/users | jq .
```

---

## 📂 Project Structure

```
src/
├── modules/         # Features
├── entities/        # Database
├── dtos/           # Validation
├── config/         # Settings
└── main.ts         # Entry
```

---

## 🔌 VAPI Setup

1. Get API key: https://dashboard.vapi.ai
2. Add to `.env`: `VAPI_API_KEY=your_key`
3. Automatically creates assistant per user
4. Webhook receives events

---

## 📖 Documentation Map

| File | Purpose |
|------|---------|
| README.md | Overview |
| SETUP_GUIDE.md | Installation |
| API_DOCUMENTATION.md | API reference |
| VAPI_INTEGRATION.md | VAPI setup |
| PROJECT_STRUCTURE.md | File structure |
| examples/requests.md | cURL examples |

---

## 🧪 Testing

```bash
# Run all tests
npm test

# Run specific test
npm test -- user.service

# With coverage
npm test -- --coverage
```

---

## 🐳 Docker

```bash
# Development
docker-compose up -d

# Production
docker build -t gym-buddy .
docker run -p 3000:3000 -e VAPI_API_KEY=key gym-buddy
```

---

## 🔍 Debugging

```bash
# Debug mode
npm run start:debug

# Debugger port: 9229
# Connect IDE debugger to localhost:9229

# View logs
npm run start:dev  # Logs in console

# Database viewer
sqlite3 gym-buddy.db ".tables"
```

---

## 📊 Status Codes

| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request |
| 404 | Not Found |
| 500 | Server Error |

---

## ⚙️ Configuration

**Development:** `.env`  
**Production:** `.env.production`  
**Template:** `.env.example`  

---

## 🔐 Security

✅ Keep API key in `.env` (not committed)  
✅ Use HTTPS in production  
✅ Validate all inputs  
✅ Secure webhooks  

---

## 📱 Postman

1. Import: `examples/Gym-Buddy.postman_collection.json`
2. Set variables:
   - `base_url`: http://localhost:3000
   - `user_id`: From created user
3. Run requests

---

## 🆘 Common Issues

**Port 3000 in use?**
```bash
PORT=3001 npm run start:dev
```

**Module not found?**
```bash
npm install
npm cache clean --force
```

**Database error?**
```bash
rm gym-buddy.db
npm run start:dev  # Creates fresh DB
```

**VAPI key error?**
```bash
# Check .env has VAPI_API_KEY
cat .env | grep VAPI
```

---

## 🎯 Workflow

1. Create user → 2. Create conversation → 3. Add messages → 4. Get transcript → 5. Create workout

---

## 📞 Resources

- **API Docs:** http://localhost:3000/api/docs
- **VAPI:** https://docs.vapi.ai
- **NestJS:** https://docs.nestjs.com
- **TypeORM:** https://typeorm.io

---

## 💡 Tips

- Use Swagger UI for testing endpoints
- Check examples/requests.md for cURL
- Import Postman collection for quick testing
- Read PROJECT_STRUCTURE.md to find files
- Check CONTRIBUTING.md to add features

---

## 🚀 Production Checklist

- [ ] Set NODE_ENV=production
- [ ] Configure VAPI_API_KEY
- [ ] Set secure WEBHOOK_SECRET
- [ ] Enable HTTPS
- [ ] Setup database backups
- [ ] Configure monitoring
- [ ] Setup error tracking
- [ ] Enable logging
- [ ] Test webhooks
- [ ] Setup auto-restart (PM2/systemd)

---

## 📝 Git Commands

```bash
git init
git add .
git commit -m "Initial Gym Buddy project"
git remote add origin your_repo
git push -u origin main
```

---

**Start:** `npm run start:dev`  
**Test:** http://localhost:3000/api/docs  
**Docs:** Check README.md  
**Help:** See PROJECT_STRUCTURE.md  

---

**Ready? Let's build! 💪**
