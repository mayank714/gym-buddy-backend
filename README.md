# 🏋️ Gym Buddy - AI-Powered Gym Trainer & Motivator

Your personal AI gym buddy powered by VAPI voice and chat integration. Get personalized workout recommendations, real-time coaching, emotional support, and motivation—anytime, anywhere.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Node](https://img.shields.io/badge/node-16+-brightgreen)

---

## ✨ Features

- 🎤 **Voice & Chat Interface** - Talk to or chat with your gym buddy
- 🏋️ **Personalized Workouts** - AI-generated workout plans based on your fitness level and goals
- 💪 **Real-time Coaching** - Form tips, breathing techniques, and exercise guidance
- 🎯 **Motivation & Support** - Emotional encouragement and progress tracking
- 📊 **Conversation History** - Full transcripts and exercise recommendations saved
- 📱 **Multi-channel** - Phone calls, text chat, or both
- 🔄 **Progress Tracking** - Monitor completed workouts and improvements
- 🧠 **AI-Powered** - Uses GPT-4 for intelligent, personalized responses

---

## 🚀 Quick Start

### Prerequisites
- Node.js 16+
- npm or yarn
- VAPI API key (get from https://dashboard.vapi.ai)

### Installation

```bash
# Clone the repository
cd gym-buddy

# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Edit .env and add your VAPI_API_KEY

# Run development server
npm run start:dev

# Build for production
npm run build
npm start
```

### Access the API

- **Server**: http://localhost:3000
- **Swagger Docs**: http://localhost:3000/api/docs
- **Health Check**: http://localhost:3000/health

---

## 📋 Quick API Examples

### Create a User

```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "age": 28,
    "fitnessLevel": "beginner",
    "goals": "muscle gain",
    "injuries": "lower back pain"
  }'
```

### Start a Conversation

```bash
curl -X POST http://localhost:3000/chat/conversation/create/{userId}
```

### Get Today's Workout

```bash
curl http://localhost:3000/workouts/user/{userId}/today
```

### View Conversation History

```bash
curl http://localhost:3000/chat/history/{userId}
```

---

## 📚 Documentation

- **[API Documentation](./API_DOCUMENTATION.md)** - Complete API reference
- **[VAPI Integration Guide](./VAPI_INTEGRATION.md)** - VAPI setup and configuration
- **[Setup Guide](./SETUP_GUIDE.md)** - Detailed installation instructions
- **[Example Requests](./examples/requests.md)** - Example API calls

---

## 🏗 Project Structure

```
gym-buddy/
├── src/
│   ├── main.ts                 # Application entry point
│   ├── app.module.ts           # Root module
│   │
│   ├── modules/
│   │   ├── health/             # Health check endpoints
│   │   ├── vapi/               # VAPI integration
│   │   ├── user/               # User management
│   │   ├── chat/               # Conversations
│   │   └── workout/            # Workout management
│   │
│   ├── entities/               # TypeORM entities
│   │   ├── user.entity.ts
│   │   ├── conversation.entity.ts
│   │   └── workout.entity.ts
│   │
│   ├── dtos/                   # Data transfer objects
│   │   └── user.dto.ts
│   │
│   └── config/                 # Configuration files
│       └── database.config.ts
│
├── examples/                   # Example requests
│   ├── requests.md            # Curl examples
│   └── postman/               # Postman collection
│
├── .env                        # Environment variables (local)
├── .env.example               # Environment template
├── .gitignore                 # Git ignore rules
├── package.json               # Dependencies
├── tsconfig.json              # TypeScript config
├── docker-compose.yml         # Docker setup
├── Dockerfile                 # Docker image
│
├── API_DOCUMENTATION.md       # Full API docs
├── VAPI_INTEGRATION.md        # VAPI setup guide
├── SETUP_GUIDE.md            # Installation guide
└── README.md                  # This file
```

---

## 🔧 Technology Stack

| Technology | Purpose |
|-----------|---------|
| **NestJS** | Backend framework |
| **TypeScript** | Type-safe language |
| **TypeORM** | Database ORM |
| **SQLite** | Local database |
| **VAPI** | Voice & Chat AI |
| **Swagger** | API documentation |
| **Socket.io** | Real-time chat |

---

## 🔌 VAPI Integration

Gym Buddy uses VAPI to provide:
- **Voice Calls**: Direct phone conversations with your AI trainer
- **Chat Messages**: Text-based conversations
- **Natural Language Processing**: Understands fitness-related queries
- **Real-time Coaching**: Immediate exercise guidance

**What you need:**
1. VAPI API Key
2. Phone number (optional, for inbound/outbound calls)
3. Webhook URL configured

See **[VAPI_INTEGRATION.md](./VAPI_INTEGRATION.md)** for detailed setup.

---

## 📡 API Endpoints Summary

### Health
- `GET /health` - Server status

### Users
- `POST /users` - Create user
- `GET /users` - Get all users
- `GET /users/:id` - Get user by ID
- `PUT /users/:id` - Update user
- `DELETE /users/:id` - Delete user

### Chat
- `POST /chat/conversation/create/:userId` - Start conversation
- `GET /chat/history/:userId` - Get conversation history
- `GET /chat/conversation/:id` - Get specific conversation
- `POST /chat/message/:id` - Add message
- `PUT /chat/conversation/:id/end` - End conversation

### Workouts
- `POST /workouts` - Create workout
- `GET /workouts/user/:userId` - Get user workouts
- `GET /workouts/user/:userId/today` - Get today's workout
- `PUT /workouts/:id/status` - Update status
- `DELETE /workouts/:id` - Delete workout

### VAPI
- `POST /vapi/webhook` - Receive VAPI events
- `POST /vapi/call/start/:userId` - Start phone call
- `POST /vapi/chat/send/:userId` - Send chat message

Full docs: [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)

---

## 🚀 Deployment

### Docker

```bash
# Build image
docker build -t gym-buddy .

# Run container
docker run -p 3000:3000 \
  -e VAPI_API_KEY=your_key \
  gym-buddy
```

### Environment Variables

```env
NODE_ENV=production
PORT=3000
VAPI_API_KEY=your_key_here
WEBHOOK_URL=https://yourdomain.com/vapi/webhook
DATABASE_NAME=gym-buddy.db
```

---

## 📊 Use Cases

### 1. **Quick Workout Session**
```
User calls → Gym Buddy answers → Provides workout based on user's preference
→ Guides through exercises → Saves transcript & recommendations
```

### 2. **Motivation & Support**
```
User: "I'm feeling tired"
Gym Buddy: "That's normal! Let me give you a light workout to keep momentum"
→ Provides easier exercises with motivation
```

### 3. **Form Feedback**
```
User: "I'm doing bench press"
Gym Buddy: "Great! Lower your chest 2 inches, keep elbows at 45 degrees..."
→ Real-time coaching
```

### 4. **Progress Tracking**
```
User checks app → Views past workouts → Sees improvement over time
```

---

## 🧠 AI Capabilities

Gym Buddy can:
- ✅ Suggest personalized workout routines
- ✅ Provide form correction and tips
- ✅ Motivate and encourage users
- ✅ Adapt to user's fitness level
- ✅ Remember past conversations
- ✅ Suggest rest days when needed
- ✅ Handle injuries and limitations
- ✅ Provide warm-up and cool-down guidance

---

## 🔒 Security

- ✅ VAPI API key secured in `.env`
- ✅ HTTPS/SSL support
- ✅ User data encryption ready
- ✅ Webhook verification
- ✅ Rate limiting
- ✅ CORS configured
- ✅ Error handling without sensitive data exposure

---

## 📈 Future Roadmap

- [ ] **Analytics Dashboard** - View progress, stats, and achievements
- [ ] **Wearable Integration** - Sync with Apple Watch, Fitbit, etc.
- [ ] **Nutrition Tracking** - Diet recommendations alongside workouts
- [ ] **Social Features** - Leaderboards, challenges, friend support
- [ ] **Video Analysis** - Form correction using computer vision
- [ ] **Multi-language** - Support for multiple languages
- [ ] **Premium Plans** - Advanced features subscription
- [ ] **Mobile App** - Native iOS/Android apps

---

## 🤝 Contributing

Contributions welcome! Please:
1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

---

## 🐛 Bug Reports

Found a bug? Please create an issue with:
- Description of the bug
- Steps to reproduce
- Expected vs actual behavior
- Environment details

---

## 💬 Support

- 📖 **Documentation**: Check [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)
- 🔧 **Setup Issues**: See [SETUP_GUIDE.md](./SETUP_GUIDE.md)
- 🔌 **VAPI Issues**: See [VAPI_INTEGRATION.md](./VAPI_INTEGRATION.md)
- 💬 **General Questions**: Create a GitHub discussion

---

## 📄 License

This project is licensed under the MIT License - see [LICENSE](./LICENSE) file for details.

---

## 🙏 Acknowledgments

- Built with [NestJS](https://nestjs.com)
- Powered by [VAPI](https://vapi.ai)
- AI from [OpenAI](https://openai.com)
- Voices from [Google Cloud](https://cloud.google.com/text-to-speech)

---

## 📞 Contact

- **Email**: support@gymmbuddy.app
- **Twitter**: [@GymBuddyAI](https://twitter.com/gymbbuddy)
- **Discord**: [Join our community](https://discord.gg/gymbbuddy)

---

## 🎯 Let's Get Fit Together! 💪

Start your fitness journey with Gym Buddy today!

```bash
npm install
npm run start:dev
```

Visit: http://localhost:3000/api/docs

---

**Last Updated:** January 2024  
**Version:** 1.0.0  
**Status:** Active Development
