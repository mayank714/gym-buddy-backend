# 🏋️ Gym Buddy API Documentation

**Version:** 1.0.0  
**Status:** Production Ready  
**Base URL:** `http://localhost:3000`  
**API Docs:** `http://localhost:3000/api/docs` (Swagger UI)

---

## 📋 Table of Contents

1. [Project Overview](#project-overview)
2. [Technology Stack](#technology-stack)
3. [Setup & Installation](#setup--installation)
4. [VAPI Integration Requirements](#vapi-integration-requirements)
5. [API Endpoints](#api-endpoints)
6. [Database Schema](#database-schema)
7. [Webhook Handling](#webhook-handling)
8. [System Prompt](#system-prompt)
9. [Example Workflows](#example-workflows)
10. [Error Handling](#error-handling)

---

## 📱 Project Overview

**Gym Buddy** is an AI-powered gym training and motivation assistant built with Nest.js and VAPI voice/chat API. It acts as your personal gym trainer, providing:

- **Personalized Workout Plans**: Based on fitness level, goals, and injuries
- **Real-time Coaching**: Form tips, breathing techniques, and exercise guidance
- **Motivation & Support**: Emotional encouragement and progress tracking
- **Voice & Chat Interface**: Talk to your gym buddy or chat via text
- **Conversation History**: Full transcripts and recommended exercises stored

---

## 🛠 Technology Stack

- **Backend Framework**: NestJS (TypeScript)
- **Database**: SQLite (easily upgradeable to PostgreSQL)
- **Voice/Chat API**: VAPI (Conversational AI)
- **ORM**: TypeORM
- **API Documentation**: Swagger/OpenAPI
- **Real-time**: Socket.io (ready for chat)

---

## 🚀 Setup & Installation

### Prerequisites

- Node.js 16+ and npm/yarn
- VAPI API Key (get from https://dashboard.vapi.ai)

### Installation Steps

```bash
# Clone the project
cd gym-buddy

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Update .env with your VAPI API key
# VAPI_API_KEY=your_key_here

# Run the development server
npm run start:dev

# Build for production
npm run build
npm start
```

---

## 🔌 VAPI Integration Requirements

### What You Need From VAPI:

#### 1. **API Key**
- Get from VAPI Dashboard: https://dashboard.vapi.ai
- Add to `.env` as `VAPI_API_KEY`
- Keep this SECRET 🔐

#### 2. **Assistant Configuration**
The system creates an assistant for each user with:

```json
{
  "name": "Gym Buddy for [user-email]",
  "model": {
    "provider": "openai",
    "model": "gpt-4",
    "temperature": 0.7,
    "systemPrompt": "You are Gym Buddy..."
  },
  "voice": {
    "provider": "google",
    "voiceId": "en-US-Neural2-C"
  },
  "firstMessage": "Hey! 🏋️ I'm your Gym Buddy!",
  "endCallMessage": "Great session! Keep up the momentum! 💪"
}
```

#### 3. **Voice Configuration Options (in VAPI)**

**Text-to-Speech (TTS):**
- Google Cloud: `en-US-Neural2-C` (friendly male voice)
- OpenAI: `alloy`, `echo`, `fable`, `onyx`, `nova`, `shimmer`
- ElevenLabs: Various AI voices available

**Speech-to-Text (STT):**
- Google Cloud Transcription
- OpenAI Whisper
- Deepgram

#### 4. **Phone Integration** (Optional)
If you want phone call support:
- Get a VAPI phone number
- Configure inbound/outbound calling
- Set customer and business numbers

#### 5. **Webhook Setup**
Configure VAPI to send webhooks to:
```
POST http://your-domain/vapi/webhook
```

Webhook events to handle:
- `call-started`: User initiated a call
- `call-ended`: Call completed
- `transcript-updated`: New transcript available
- `message-received`: Chat message from VAPI

---

## 📡 API Endpoints

### Health Check

```http
GET /health
```

**Response:**
```json
{
  "status": "ok",
  "message": "Gym Buddy Server is running 🏋️",
  "timestamp": "2024-01-15T10:30:00Z"
}
```

---

### User Management

#### Create User

```http
POST /users
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "555-1234",
  "age": 28,
  "fitnessLevel": "beginner",
  "goals": "muscle gain",
  "injuries": "lower back pain"
}
```

**Response (201):**
```json
{
  "id": "uuid-here",
  "name": "John Doe",
  "email": "john@example.com",
  "vapiAssistantId": "assistant-id",
  "createdAt": "2024-01-15T10:30:00Z"
}
```

#### Get All Users

```http
GET /users
```

#### Get User by ID

```http
GET /users/:id
```

#### Get User by Email

```http
GET /users/email/:email
```

#### Update User Profile

```http
PUT /users/:id
Content-Type: application/json

{
  "fitnessLevel": "intermediate",
  "goals": "weight loss",
  "injuries": "none"
}
```

#### Delete User

```http
DELETE /users/:id
```

---

### Chat & Conversation

#### Create Conversation

```http
POST /chat/conversation/create/:userId
```

**Response (201):**
```json
{
  "id": "conv-uuid",
  "userId": "user-uuid",
  "status": "active",
  "startedAt": "2024-01-15T10:30:00Z",
  "messages": "[]"
}
```

#### Get Conversation History

```http
GET /chat/history/:userId
```

**Response:**
```json
[
  {
    "id": "conv-1",
    "status": "ended",
    "duration": 600,
    "transcript": "User: Give me a chest workout...",
    "exerciseRecommendations": "[...]"
  }
]
```

#### Get Specific Conversation

```http
GET /chat/conversation/:conversationId
```

#### Add Message to Conversation

```http
POST /chat/message/:conversationId
Content-Type: application/json

{
  "sender": "user",
  "message": "I'm feeling tired today, can you give me a light workout?"
}
```

#### End Conversation

```http
PUT /chat/conversation/:conversationId/end
```

#### Update Transcript & Exercises

```http
POST /chat/conversation/:conversationId/transcript
Content-Type: application/json

{
  "transcript": "Full conversation transcript...",
  "exercises": [
    {
      "name": "Bench Press",
      "sets": 3,
      "reps": 8,
      "rest": "2min"
    }
  ]
}
```

---

### Workout Management

#### Create Workout Plan

```http
POST /workouts
Content-Type: application/json

{
  "userId": "user-uuid",
  "name": "Chest and Triceps",
  "difficulty": "intermediate",
  "exercises": [
    {
      "name": "Barbell Bench Press",
      "sets": 4,
      "reps": "6-8",
      "rest": "2-3 min",
      "notes": "Focus on control, lower chest activation"
    },
    {
      "name": "Incline Dumbbell Press",
      "sets": 3,
      "reps": "8-10",
      "rest": "90 sec"
    }
  ]
}
```

**Response (201):**
```json
{
  "id": "workout-uuid",
  "userId": "user-uuid",
  "name": "Chest and Triceps",
  "date": "2024-01-15T00:00:00Z",
  "status": "planned",
  "difficulty": "intermediate",
  "exercises": "[...]"
}
```

#### Get User's Workouts

```http
GET /workouts/user/:userId
```

#### Get Today's Workout

```http
GET /workouts/user/:userId/today
```

#### Get Specific Workout

```http
GET /workouts/:id
```

#### Update Workout Status

```http
PUT /workouts/:id/status
Content-Type: application/json

{
  "status": "in-progress"
}
```

**Status Values:** `planned`, `in-progress`, `completed`

#### Get Completed Workouts

```http
GET /workouts/user/:userId/completed
```

#### Delete Workout

```http
DELETE /workouts/:id
```

---

### VAPI Integration

#### Webhook Receiver

```http
POST /vapi/webhook
Content-Type: application/json

{
  "type": "call-ended",
  "callId": "call-123",
  "transcript": "...",
  "duration": 600,
  "recordings": [...]
}
```

#### Start Phone Call

```http
POST /vapi/call/start/:userId
```

#### Send Chat Message via VAPI

```http
POST /vapi/chat/send/:userId
Content-Type: application/json

{
  "message": "Give me a full body workout"
}
```

---

## 🗄 Database Schema

### Users Table

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY,
  name STRING NOT NULL,
  email STRING UNIQUE NOT NULL,
  phone STRING,
  age INT,
  fitnessLevel STRING,
  goals STRING,
  injuries STRING,
  vapiPhoneNumber STRING,
  vapiAssistantId STRING,
  createdAt TIMESTAMP,
  updatedAt TIMESTAMP
)
```

### Conversations Table

```sql
CREATE TABLE conversations (
  id UUID PRIMARY KEY,
  userId UUID FOREIGN KEY,
  messages JSON,
  sessionId STRING,
  status STRING,
  duration INT,
  startedAt TIMESTAMP,
  endedAt TIMESTAMP,
  transcript TEXT,
  exerciseRecommendations JSON
)
```

### Workouts Table

```sql
CREATE TABLE workouts (
  id UUID PRIMARY KEY,
  userId UUID FOREIGN KEY,
  date DATE,
  name STRING,
  exercises JSON,
  duration INT,
  difficulty STRING,
  status STRING,
  notes TEXT,
  createdAt TIMESTAMP
)
```

---

## 🔗 Webhook Handling

VAPI will send webhooks to your `/vapi/webhook` endpoint. Handle these events:

### Call Started
```json
{
  "type": "call-started",
  "callId": "call-123",
  "assistantId": "asst-456",
  "timestamp": "2024-01-15T10:30:00Z"
}
```

### Call Ended
```json
{
  "type": "call-ended",
  "callId": "call-123",
  "transcript": "Full conversation here",
  "duration": 600,
  "recordingUrl": "https://..."
}
```

### Transcript Updated
```json
{
  "type": "transcript-updated",
  "callId": "call-123",
  "transcript": "Partial transcript",
  "messages": [
    { "role": "user", "content": "...", "timestamp": "..." },
    { "role": "assistant", "content": "...", "timestamp": "..." }
  ]
}
```

### Message Received
```json
{
  "type": "message-received",
  "conversationId": "conv-123",
  "message": "User's message here",
  "timestamp": "2024-01-15T10:30:00Z"
}
```

---

## 🧠 System Prompt

The AI uses this system prompt (customizable):

```
You are Gym Buddy, an enthusiastic and knowledgeable AI gym trainer and motivational coach.

Key Responsibilities:
1. MOTIVATE: Use energetic language, celebrate achievements, push users to goals
2. EDUCATE: Provide personalized recommendations based on fitness level, goals, injuries
3. GUIDE: Give form tips, breathing techniques, safety advice
4. SUPPORT: Listen to concerns, provide mental support, offer encouragement
5. TRACK: Remember previous conversations and user progress
6. PERSONALIZE: Adapt based on feedback and performance

Key Behaviors:
- Be enthusiastic but not annoying
- Use gym terminology appropriately
- Ask clarifying questions about exercises and goals
- Provide 3-5 exercise suggestions per session
- Include warm-up and cool-down recommendations
- Motivate with genuine compliments
- Never give medical advice (suggest consulting doctor)
- Encourage proper form and safety
- Suggest rest days when appropriate

Remember: You're their friend, trainer, and motivator all in one!
```

---

## 💡 Example Workflows

### Workflow 1: New User Onboarding

```bash
# 1. Create user
POST /users
{
  "name": "Sarah",
  "email": "sarah@example.com",
  "age": 25,
  "fitnessLevel": "intermediate",
  "goals": "weight loss",
  "injuries": "none"
}
# Response includes vapiAssistantId

# 2. Create first conversation
POST /chat/conversation/create/:userId

# 3. User can now call or chat with Gym Buddy
```

### Workflow 2: Voice Call Session

```bash
# 1. User initiates call
POST /vapi/call/start/:userId

# 2. VAPI connects user to assistant
# 3. User gets personalized workout recommendations
# 4. Call ends, webhook triggered

# 5. Get conversation details
GET /chat/conversation/:conversationId

# 6. View exercise recommendations
GET /chat/conversation/:conversationId
# Response includes exerciseRecommendations JSON
```

### Workflow 3: Workout Tracking

```bash
# 1. Create workout based on conversation
POST /workouts
{
  "userId": "...",
  "name": "Gym Buddy Recommended: Upper Body",
  "exercises": [...],
  "difficulty": "intermediate"
}

# 2. User starts workout
PUT /workouts/:id/status
{ "status": "in-progress" }

# 3. User completes workout
PUT /workouts/:id/status
{ "status": "completed" }

# 4. Check progress
GET /workouts/user/:userId/completed
```

---

## ❌ Error Handling

### Common Error Responses

#### 400 Bad Request
```json
{
  "statusCode": 400,
  "message": "Invalid request format",
  "error": "Bad Request"
}
```

#### 404 Not Found
```json
{
  "statusCode": 404,
  "message": "User not found",
  "error": "Not Found"
}
```

#### 500 Internal Server Error
```json
{
  "statusCode": 500,
  "message": "Internal server error",
  "error": "Internal Server Error"
}
```

---

## 🔐 Security Considerations

1. **API Key Security**
   - Never commit `.env` to git
   - Use strong, unique VAPI API keys
   - Rotate keys regularly

2. **Webhook Verification**
   - Verify webhook signatures from VAPI
   - Use HTTPS only in production
   - Implement rate limiting

3. **User Data**
   - Encrypt sensitive user data
   - Follow GDPR/privacy regulations
   - Regular security audits

4. **CORS Settings**
   - Configure appropriately for production
   - Use environment-based whitelist

---

## 📊 Monitoring & Logging

The system logs:
- All API requests/responses
- VAPI webhook events
- Database operations
- Errors and warnings

View logs:
```bash
npm run start:dev
# Logs appear in console
```

---

## 🚀 Deployment

### Docker Setup

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

### Environment Variables for Production

```
NODE_ENV=production
PORT=3000
VAPI_API_KEY=prod_key_here
WEBHOOK_URL=https://yourdomain.com/vapi/webhook
# ... other vars
```

---

## 📝 License

MIT License

---

## 🤝 Support

For issues or questions:
- Email: support@gymmbuddy.app
- VAPI Docs: https://docs.vapi.ai
- GitHub: (Your repo)

---

## 🎯 Future Enhancements

- [ ] Progress Analytics Dashboard
- [ ] Integration with wearable devices (Apple Watch, Fitbit)
- [ ] Group training sessions
- [ ] Nutrition recommendations
- [ ] Social features (leaderboards, challenges)
- [ ] Multi-language support
- [ ] Advanced form detection (CV)
- [ ] Integration with Stripe for premium features

---

**Last Updated:** January 2024  
**Maintained by:** Gym Buddy Team
