# 🚀 Gym Buddy - Complete Setup Guide

This guide walks you through setting up the Gym Buddy project from scratch to running it locally and deploying to production.

---

## 📋 Table of Contents

1. [System Requirements](#system-requirements)
2. [Pre-Installation Setup](#pre-installation-setup)
3. [Installation Steps](#installation-steps)
4. [VAPI Configuration](#vapi-configuration)
5. [Database Setup](#database-setup)
6. [Running the Application](#running-the-application)
7. [Testing the API](#testing-the-api)
8. [Troubleshooting](#troubleshooting)
9. [Docker Setup](#docker-setup)
10. [Production Deployment](#production-deployment)

---

## 💻 System Requirements

### Minimum Requirements

| Component | Version | Notes |
|-----------|---------|-------|
| **Node.js** | 16.x or higher | [Download](https://nodejs.org) |
| **npm** | 7.x or higher | Comes with Node.js |
| **Git** | 2.x | [Download](https://git-scm.com) |
| **OS** | macOS, Linux, Windows | All supported |

### Recommended Setup

- Node.js 18+ (LTS)
- 4GB+ RAM
- 2GB+ free disk space
- VS Code or similar editor

### Verify Installation

```bash
# Check Node.js
node --version
# Should output: v16.x.x or higher

# Check npm
npm --version
# Should output: 7.x.x or higher

# Check Git
git --version
# Should output: git version 2.x.x
```

---

## 🔐 Pre-Installation Setup

### 1. Get VAPI API Key

Before installation, you need a VAPI API key:

1. Visit https://dashboard.vapi.ai
2. Sign up or log in
3. Go to "API Keys" → "Create New"
4. Copy the API key (you'll need this soon)
5. Keep it secret! 🔐

### 2. Choose Installation Method

You have two options:

**Option A: Fresh Installation** (Recommended)
```bash
# Start from scratch
mkdir gym-buddy-project
cd gym-buddy-project
```

**Option B: Clone from Git**
```bash
# Clone existing repository (if available)
git clone https://github.com/yourusername/gym-buddy.git
cd gym-buddy
```

---

## 📦 Installation Steps

### Step 1: Clone/Create Project

```bash
# If starting fresh, you have the project files already at:
cd /Users/mayankverma/gym-buddy
```

### Step 2: Install Dependencies

```bash
# Install all required packages
npm install

# This installs:
# - NestJS framework and modules
# - TypeORM for database
# - Axios for HTTP requests
# - Swagger for API docs
# - Socket.io for real-time chat
# - And more...

# Verify installation
npm list --depth=0
# Should show all main dependencies
```

### Step 3: Create Environment File

```bash
# Copy template to actual env file
cp .env.example .env

# Edit .env with your values
nano .env  # or use your preferred editor
```

### Step 4: Configure Environment Variables

Edit `.env` and update these values:

```env
# ===== Server Configuration =====
PORT=3000
NODE_ENV=development

# ===== VAPI Configuration =====
VAPI_API_KEY=your_actual_api_key_here  # ← PASTE YOUR KEY HERE
VAPI_BASE_URL=https://api.vapi.ai

# ===== Database Configuration =====
DATABASE_TYPE=sqlite
DATABASE_NAME=gym-buddy.db

# ===== Webhook Configuration =====
WEBHOOK_SECRET=super_secret_webhook_key_here
WEBHOOK_URL=http://localhost:3000/vapi/webhook

# ===== Business Phone (Optional) =====
BUSINESS_PHONE_NUMBER=+1234567890
```

### Step 5: Verify Configuration

```bash
# Check that .env file is created
ls -la | grep .env

# Should show:
# .env
# .env.example
```

---

## 🔌 VAPI Configuration

### Option 1: Automatic (Recommended)

The application automatically creates VAPI assistants when you create users:

```bash
# When you POST /users, it automatically:
# 1. Creates a user in database
# 2. Creates VAPI assistant for that user
# 3. Stores assistant ID
# 4. Returns user with assistant configured
```

### Option 2: Manual Setup

If you want to manually configure:

1. Visit VAPI Dashboard
2. Create Assistant manually
3. Configure voice settings
4. Save Assistant ID
5. Store in database

---

## 🗄️ Database Setup

### Option 1: SQLite (Default - Recommended for Development)

```bash
# SQLite is already configured
# Database file creates automatically on first run
# Location: gym-buddy/gym-buddy.db

# No additional setup needed!
```

### Option 2: PostgreSQL (For Production)

If you prefer PostgreSQL:

```bash
# 1. Install PostgreSQL
brew install postgresql  # macOS
# or sudo apt-get install postgresql  # Linux

# 2. Create database
createdb gym_buddy

# 3. Update .env
DATABASE_TYPE=postgres
DATABASE_URL=postgresql://user:password@localhost:5432/gym_buddy

# 4. Install pg driver
npm install pg
```

### Verify Database Setup

```bash
# After running the app, check database
ls -la | grep .db

# Should show: gym-buddy.db

# View database contents (SQLite)
sqlite3 gym-buddy.db ".tables"
# Should show: users, conversations, workouts
```

---

## ▶️ Running the Application

### Development Mode

```bash
# Start development server with auto-reload
npm run start:dev

# Output should show:
# [Nest] 12345  - 01/15/2024, 10:30:00 AM     LOG [NestFactory] Starting Nest application...
# [Nest] 12345  - 01/15/2024, 10:30:00 AM     LOG [InstanceLoader] AppModule dependencies initialized +XXms
# 🏋️ Gym Buddy Server running on http://localhost:3000
# 📚 API Docs: http://localhost:3000/api/docs
```

### Production Mode

```bash
# 1. Build the project
npm run build

# Output creates dist/ directory with compiled code

# 2. Start production server
npm start

# Or using Node directly:
node dist/main.js
```

### Debug Mode

```bash
# Start with debugging enabled
npm run start:debug

# Debugger listens on port 9229
# Attach your IDE debugger to localhost:9229
```

---

## 🧪 Testing the API

### Option 1: Swagger UI (Easiest)

1. Open browser: http://localhost:3000/api/docs
2. You'll see interactive API documentation
3. Click any endpoint
4. Click "Try it out"
5. Fill in parameters
6. Click "Execute"

### Option 2: cURL (Command Line)

```bash
# Test health check
curl http://localhost:3000/health

# Create a user
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "age": 25,
    "fitnessLevel": "beginner"
  }'

# Get all users
curl http://localhost:3000/users
```

### Option 3: Postman

1. Download [Postman](https://www.postman.com)
2. Import the collection:
   - Click "Import"
   - Select `examples/postman/Gym-Buddy.postman_collection.json`
3. Use pre-configured requests

### Option 4: REST Client Extension

If using VS Code with REST Client:

```bash
# Install extension: REST Client
# Then use requests in examples/requests.http
```

---

## 🐛 Troubleshooting

### Issue: `npm: command not found`

**Solution:**
```bash
# Node.js not installed
# Download from https://nodejs.org
# Then verify:
node --version
npm --version
```

### Issue: `VAPI_API_KEY is undefined`

**Solution:**
```bash
# 1. Check .env file exists
ls -la .env

# 2. Check if key is set
cat .env | grep VAPI_API_KEY

# 3. If not set, edit .env:
nano .env
# Add: VAPI_API_KEY=your_key_here

# 4. Restart app:
npm run start:dev
```

### Issue: `Port 3000 already in use`

**Solution:**
```bash
# Option 1: Use different port
PORT=3001 npm run start:dev

# Option 2: Kill existing process
lsof -ti:3000 | xargs kill -9
npm run start:dev
```

### Issue: Database locked error

**Solution:**
```bash
# Remove corrupted database
rm gym-buddy.db

# Restart app (will create fresh database)
npm run start:dev
```

### Issue: Module not found errors

**Solution:**
```bash
# Reinstall dependencies
rm -rf node_modules
npm install

# Clear cache
npm cache clean --force

# Try again
npm run start:dev
```

---

## 🐳 Docker Setup

### Option 1: Docker Compose (Easiest)

```bash
# Start with Docker Compose
docker-compose up -d

# Logs
docker-compose logs -f

# Stop
docker-compose down
```

### Option 2: Docker Manual

```bash
# Build image
docker build -t gym-buddy .

# Run container
docker run -p 3000:3000 \
  -e VAPI_API_KEY=your_key \
  -e NODE_ENV=development \
  gym-buddy

# Access: http://localhost:3000
```

### Docker Compose File Example

```yaml
version: '3.8'

services:
  gym-buddy:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=development
      - VAPI_API_KEY=${VAPI_API_KEY}
      - PORT=3000
    volumes:
      - .:/app
      - /app/node_modules
```

---

## 🚀 Production Deployment

### Option 1: Heroku

```bash
# 1. Install Heroku CLI
npm install -g heroku

# 2. Login
heroku login

# 3. Create app
heroku create gym-buddy-app

# 4. Set environment variables
heroku config:set VAPI_API_KEY=your_key

# 5. Deploy
git push heroku main

# 6. View logs
heroku logs --tail
```

### Option 2: AWS/DigitalOcean/Linode

```bash
# 1. SSH into server
ssh root@your_server_ip

# 2. Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# 3. Clone repository
git clone your_repo
cd gym-buddy

# 4. Install dependencies
npm install

# 5. Configure .env
nano .env
# Add all production values

# 6. Build
npm run build

# 7. Use PM2 for process management
npm install -g pm2
pm2 start dist/main.js --name "gym-buddy"
pm2 startup
pm2 save
```

### Option 3: Docker to Production

```bash
# 1. Build Docker image
docker build -t gym-buddy:latest .

# 2. Push to Docker Hub
docker tag gym-buddy:latest yourusername/gym-buddy:latest
docker push yourusername/gym-buddy:latest

# 3. Deploy on any Docker-compatible platform
# (AWS ECS, DigitalOcean App Platform, etc.)
```

### SSL Certificate (HTTPS)

```bash
# Using Let's Encrypt with Nginx
sudo apt-get install certbot python3-certbot-nginx

# Get certificate
sudo certbot certonly --nginx -d yourdomain.com

# Auto-renew
sudo systemctl enable certbot.timer
```

---

## 📊 Monitoring & Maintenance

### Check Application Health

```bash
# From your development machine:
curl https://yourdomain.com/health

# Response should be:
{
  "status": "ok",
  "message": "Gym Buddy Server is running 🏋️",
  "timestamp": "2024-01-15T..."
}
```

### View Logs

```bash
# Development
npm run start:dev
# Logs appear in console

# Production (with PM2)
pm2 logs gym-buddy

# Production (with Docker)
docker logs container_id
```

### Database Backup (SQLite)

```bash
# Copy database file
cp gym-buddy.db gym-buddy.db.backup

# Backup to cloud storage
aws s3 cp gym-buddy.db.backup s3://your-bucket/backups/
```

---

## ✅ Verification Checklist

Use this to verify everything is working:

- [ ] Node.js installed (`node --version`)
- [ ] Dependencies installed (`npm list`)
- [ ] .env file created and configured
- [ ] VAPI API key in .env
- [ ] Database created (gym-buddy.db exists)
- [ ] Server runs without errors (`npm run start:dev`)
- [ ] Health check works (GET /health returns 200)
- [ ] Swagger docs accessible (http://localhost:3000/api/docs)
- [ ] Can create a user (POST /users)
- [ ] Can create a conversation (POST /chat/conversation/create/:userId)

---

## 🎉 You're All Set!

If you've completed all steps, your Gym Buddy application is ready!

**Next Steps:**
1. Explore the [API Documentation](./API_DOCUMENTATION.md)
2. Read the [VAPI Integration Guide](./VAPI_INTEGRATION.md)
3. Try the example requests
4. Create your first user and conversation
5. Start chatting with your AI gym buddy!

---

## 📞 Getting Help

If you get stuck:

1. Check [Troubleshooting](#troubleshooting) section
2. Review [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)
3. Check [VAPI_INTEGRATION.md](./VAPI_INTEGRATION.md)
4. Create a GitHub issue
5. Email: support@gymmbuddy.app

---

**Last Updated:** January 2024  
**Version:** 1.0.0
