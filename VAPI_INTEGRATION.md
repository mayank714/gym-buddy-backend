# 🏋️ Gym Buddy - VAPI Integration Guide

This document explains what you need from VAPI and how to configure it for the Gym Buddy project.

---

## 📋 What You Need From VAPI

### 1. **VAPI Account & API Key** ✅

**Get your API Key:**
1. Go to https://dashboard.vapi.ai
2. Sign up or login
3. Navigate to "API Keys" section
4. Create a new API key
5. Copy and save securely

**Add to your project:**
```bash
# In .env file
VAPI_API_KEY=your_api_key_here
```

### 2. **Assistant Configuration**

VAPI allows you to create Assistants with specific configurations. The Gym Buddy system creates an assistant per user with:

**Configuration Template:**
```json
{
  "name": "Gym Buddy for user@example.com",
  "model": {
    "provider": "openai",
    "model": "gpt-4",
    "temperature": 0.7,
    "systemPrompt": "You are Gym Buddy, an AI trainer..."
  },
  "voice": {
    "provider": "google",
    "voiceId": "en-US-Neural2-C",
    "speed": 1.0
  },
  "firstMessage": "Hey! 🏋️ I'm your Gym Buddy! Ready to crush some workouts today?",
  "endCallMessage": "Great session! Keep up the momentum! 💪",
  "variableValues": {
    "userEmail": "user@example.com"
  }
}
```

---

## 🔊 Voice Configuration Options

### Text-to-Speech (TTS) Options

**Google Cloud Voices:**
```
- en-US-Neural2-A (Professional Male)
- en-US-Neural2-C (Friendly Male) ← RECOMMENDED
- en-US-Neural2-E (Friendly Female)
- en-US-Neural2-F (Energetic Female)
```

**OpenAI Voices:**
```
- alloy (Male, neutral)
- echo (Male, slight robotic)
- fable (Female, warm)
- onyx (Male, deep)
- nova (Female, upbeat)
- shimmer (Female, bright)
```

**ElevenLabs Voices:**
- Various premium AI voices available
- More natural-sounding
- Higher cost

### Speech-to-Text (STT) Options

**Google Cloud Transcription:**
```json
{
  "provider": "google",
  "model": "nova-2"
}
```

**OpenAI Whisper:**
```json
{
  "provider": "openai",
  "model": "whisper-1"
}
```

**Deepgram:**
```json
{
  "provider": "deepgram",
  "model": "nova-2"
}
```

---

## 📞 Phone Integration (Optional)

If you want **inbound/outbound phone calls:**

### Get a VAPI Phone Number

1. In VAPI Dashboard → "Phone Numbers"
2. Click "Get New Phone Number"
3. Choose area code and purchase
4. Configure:
   - Inbound: Calls to this number
   - Outbound: Calls from this number

### Configure Business Settings

```env
# In .env file
BUSINESS_PHONE_NUMBER=+1XXXXXXXXXX  # Your VAPI phone number
VAPI_PHONE_NUMBER_ID=phone_number_id_here
```

### User Phone Configuration

```typescript
// When creating user, you can save their phone
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1YYYYYYYYY",  // User's phone number
  "vapiPhoneNumber": "phone_number_id"
}
```

---

## 🔗 Webhook Setup

### Configure VAPI Webhooks

1. VAPI Dashboard → Settings → Webhooks
2. Add webhook URL: `https://yourdomain.com/vapi/webhook`
3. Select events to receive:
   - ✅ Call Started
   - ✅ Call Ended
   - ✅ Transcript Updated
   - ✅ Message Received

### Webhook Payload Examples

**Call Started Event:**
```json
{
  "type": "call-started",
  "callId": "call_abc123",
  "assistantId": "asst_xyz789",
  "timestamp": "2024-01-15T10:30:00Z",
  "customerNumber": "+1234567890"
}
```

**Call Ended Event:**
```json
{
  "type": "call-ended",
  "callId": "call_abc123",
  "duration": 600,
  "transcript": "Gym Buddy: Hey! Ready to workout?\nUser: Yes, chest today\n...",
  "recordingUrl": "https://storage.vapi.ai/...",
  "costCents": 15
}
```

**Transcript Updated Event:**
```json
{
  "type": "transcript-updated",
  "callId": "call_abc123",
  "messages": [
    {
      "role": "assistant",
      "content": "Hey! Ready to workout?",
      "timestamp": "2024-01-15T10:30:00Z"
    },
    {
      "role": "user",
      "content": "Yes, chest exercises please",
      "timestamp": "2024-01-15T10:30:05Z"
    }
  ]
}
```

---

## 💻 API Endpoints You'll Use

### Create Assistant

```typescript
POST https://api.vapi.ai/assistant

Headers:
  Authorization: Bearer YOUR_API_KEY
  Content-Type: application/json

Body:
{
  "name": "Gym Buddy for user@example.com",
  "model": {
    "provider": "openai",
    "model": "gpt-4",
    "temperature": 0.7,
    "systemPrompt": "..."
  },
  "voice": {
    "provider": "google",
    "voiceId": "en-US-Neural2-C"
  }
}

Response:
{
  "id": "asst_xyz789",
  "name": "Gym Buddy for user@example.com",
  "createdAt": "2024-01-15T10:30:00Z"
}
```

### Start Phone Call

```typescript
POST https://api.vapi.ai/call/phone

Headers:
  Authorization: Bearer YOUR_API_KEY

Body:
{
  "assistantId": "asst_xyz789",
  "phoneNumber": "+1234567890",
  "customerNumber": "+1XXXXXXXXXX"
}

Response:
{
  "callId": "call_abc123",
  "status": "initiated"
}
```

### Send Chat Message

```typescript
POST https://api.vapi.ai/chat/send

Headers:
  Authorization: Bearer YOUR_API_KEY

Body:
{
  "assistantId": "asst_xyz789",
  "message": "Give me a full body workout plan"
}

Response:
{
  "response": "Great! Here's a full body workout...",
  "conversationId": "conv_123"
}
```

### Get Call Details

```typescript
GET https://api.vapi.ai/call/{callId}

Headers:
  Authorization: Bearer YOUR_API_KEY

Response:
{
  "callId": "call_abc123",
  "assistantId": "asst_xyz789",
  "duration": 600,
  "transcript": "...",
  "recording": "...",
  "costCents": 15
}
```

---

## 🔐 Security Checklist

- [ ] VAPI API key stored in `.env` (never in code)
- [ ] `.env` added to `.gitignore`
- [ ] HTTPS enabled for all webhook URLs
- [ ] Webhook secret validation implemented
- [ ] Rate limiting on endpoints
- [ ] API key rotated regularly (monthly)
- [ ] Error logs don't expose sensitive data

---

## 💰 Pricing Considerations

VAPI charges based on:
1. **Minutes of conversation** (typically $0.15-0.30/min)
2. **STT/TTS providers** used
3. **Model API calls** (if using OpenAI GPT-4)

**Estimated costs per user per month:**
- 5 calls × 10 minutes = 50 minutes = ~$7.50
- This varies based on your configuration

---

## 🧪 Testing Your Integration

### Test in Development

```bash
# 1. Start your server
npm run start:dev

# 2. Create a test user
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "fitnessLevel": "beginner"
  }'

# 3. Receive the assistant ID in response

# 4. Start a test conversation
curl -X POST http://localhost:3000/chat/conversation/create/:userId

# 5. Send a test message
curl -X POST http://localhost:3000/chat/message/:conversationId \
  -H "Content-Type: application/json" \
  -d '{
    "sender": "user",
    "message": "Give me a chest workout"
  }'
```

### Test Webhooks Locally

Use ngrok to expose local server:
```bash
# Install ngrok: https://ngrok.com
ngrok http 3000

# Add to VAPI webhook settings:
# https://xxxxxx.ngrok.io/vapi/webhook
```

---

## 🚀 Production Setup

### Environment Variables Needed

```env
# VAPI
VAPI_API_KEY=sk_live_...        # Production VAPI key
VAPI_BASE_URL=https://api.vapi.ai

# Server
NODE_ENV=production
PORT=3000

# Webhooks
WEBHOOK_URL=https://yourdomain.com/vapi/webhook
WEBHOOK_SECRET=your_webhook_secret

# Database
DATABASE_NAME=gym-buddy-prod.db
# Or PostgreSQL connection string
```

### Deployment Checklist

- [ ] VAPI API key configured in production
- [ ] Webhook URL updated to production domain
- [ ] SSL/HTTPS enabled
- [ ] Database backed up
- [ ] Error monitoring setup (Sentry, LogRocket)
- [ ] Rate limiting configured
- [ ] API logging enabled
- [ ] Monitoring/alerting setup

---

## 🆘 Troubleshooting

### "Authentication Failed"
- Check VAPI API key is correct
- Ensure Bearer token format: `Bearer {key}`
- Verify API key hasn't expired

### "Call Failed to Connect"
- Verify phone number format
- Check account has credits
- Ensure assistant ID is valid
- Check network connectivity

### "Webhook Not Received"
- Verify webhook URL is publicly accessible
- Check firewall/security settings
- Ensure HTTPS certificate is valid
- Check VAPI dashboard webhook logs

### "Transcript Empty"
- Ensure call completed successfully
- Check STT provider configuration
- Verify audio quality during call

---

## 📚 Additional Resources

- **VAPI Docs**: https://docs.vapi.ai
- **VAPI API Reference**: https://api.vapi.ai/docs
- **OpenAI Models**: https://platform.openai.com/docs/models
- **Google Cloud TTS**: https://cloud.google.com/text-to-speech/docs

---

## 📞 Getting Support

**VAPI Support:**
- Email: support@vapi.ai
- Discord: https://discord.gg/vapi
- Docs: https://docs.vapi.ai

**Gym Buddy Support:**
- Create GitHub issue
- Email: support@gymmbuddy.app

---

**Last Updated:** January 2024
