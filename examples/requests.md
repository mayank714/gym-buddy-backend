# 📝 Gym Buddy - Example API Requests

This file contains practical examples of how to use the Gym Buddy API with cURL commands.

---

## 🏥 Health Check

```bash
curl http://localhost:3000/health
```

**Response (200):**
```json
{
  "status": "ok",
  "message": "Gym Buddy Server is running 🏋️",
  "timestamp": "2024-01-15T10:30:00Z"
}
```

---

## 👥 User Management

### Create a New User

```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "555-123-4567",
    "age": 28,
    "fitnessLevel": "beginner",
    "goals": "muscle gain",
    "injuries": "lower back pain"
  }'
```

**Response (201):**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "555-123-4567",
  "age": 28,
  "fitnessLevel": "beginner",
  "goals": "muscle gain",
  "injuries": "lower back pain",
  "vapiAssistantId": "asst_abc123def456",
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

### Get All Users

```bash
curl http://localhost:3000/users
```

**Response (200):**
```json
[
  {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "John Doe",
    "email": "john@example.com",
    "age": 28,
    "fitnessLevel": "beginner",
    ...
  },
  {
    "id": "550e8400-e29b-41d4-a716-446655440001",
    "name": "Jane Smith",
    "email": "jane@example.com",
    "age": 26,
    ...
  }
]
```

### Get Specific User

```bash
curl http://localhost:3000/users/550e8400-e29b-41d4-a716-446655440000
```

### Get User by Email

```bash
curl http://localhost:3000/users/email/john@example.com
```

### Update User Profile

```bash
curl -X PUT http://localhost:3000/users/550e8400-e29b-41d4-a716-446655440000 \
  -H "Content-Type: application/json" \
  -d '{
    "fitnessLevel": "intermediate",
    "goals": "weight loss",
    "injuries": "none"
  }'
```

### Delete User

```bash
curl -X DELETE http://localhost:3000/users/550e8400-e29b-41d4-a716-446655440000
```

**Response (200):**
```json
{
  "message": "User deleted successfully"
}
```

---

## 💬 Chat & Conversations

### Create New Conversation

```bash
curl -X POST http://localhost:3000/chat/conversation/create/550e8400-e29b-41d4-a716-446655440000
```

**Response (201):**
```json
{
  "id": "conv-550e8400-e29b-41d4-a716-446655440000",
  "userId": "550e8400-e29b-41d4-a716-446655440000",
  "messages": "[]",
  "status": "active",
  "startedAt": "2024-01-15T10:30:00Z",
  "endedAt": null,
  "duration": null,
  "transcript": null
}
```

### Get Conversation History

```bash
curl http://localhost:3000/chat/history/550e8400-e29b-41d4-a716-446655440000
```

**Response (200):**
```json
[
  {
    "id": "conv-1",
    "userId": "550e8400-e29b-41d4-a716-446655440000",
    "status": "ended",
    "duration": 600,
    "startedAt": "2024-01-15T09:30:00Z",
    "endedAt": "2024-01-15T09:40:00Z",
    "transcript": "Gym Buddy: Hey! Ready to work out?\nUser: Yes, chest please\n...",
    "exerciseRecommendations": "[...]"
  }
]
```

### Get Specific Conversation

```bash
curl http://localhost:3000/chat/conversation/conv-550e8400-e29b-41d4-a716-446655440000
```

### Add Message to Conversation

```bash
curl -X POST http://localhost:3000/chat/message/conv-550e8400-e29b-41d4-a716-446655440000 \
  -H "Content-Type: application/json" \
  -d '{
    "sender": "user",
    "message": "I want to focus on chest exercises today"
  }'
```

**Response (200):**
```json
{
  "id": "conv-550e8400-e29b-41d4-a716-446655440000",
  "userId": "550e8400-e29b-41d4-a716-446655440000",
  "messages": "[{\"sender\":\"user\",\"message\":\"I want to focus on chest exercises today\",\"timestamp\":\"2024-01-15T10:30:00Z\"}]",
  "status": "active"
}
```

### End Conversation

```bash
curl -X PUT http://localhost:3000/chat/conversation/conv-550e8400-e29b-41d4-a716-446655440000/end
```

### Update with Transcript and Exercises

```bash
curl -X POST http://localhost:3000/chat/conversation/conv-550e8400-e29b-41d4-a716-446655440000/transcript \
  -H "Content-Type: application/json" \
  -d '{
    "transcript": "Gym Buddy: Hey! Ready for a chest workout?\nUser: Yes, let'\''s go!\nGym Buddy: Great! Let'\''s start with bench press...",
    "exercises": [
      {
        "name": "Barbell Bench Press",
        "sets": 4,
        "reps": "6-8",
        "rest": "2-3 minutes",
        "notes": "Focus on control, lower chest activation"
      },
      {
        "name": "Incline Dumbbell Press",
        "sets": 3,
        "reps": "8-10",
        "rest": "90 seconds"
      },
      {
        "name": "Machine Chest Fly",
        "sets": 3,
        "reps": "12",
        "rest": "60 seconds"
      }
    ]
  }'
```

---

## 🏋️ Workout Management

### Create Workout Plan

```bash
curl -X POST http://localhost:3000/workouts \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "550e8400-e29b-41d4-a716-446655440000",
    "name": "Chest and Triceps - Beginner",
    "difficulty": "beginner",
    "exercises": [
      {
        "name": "Bench Press",
        "sets": 3,
        "reps": "8-10",
        "rest": "90 seconds",
        "form_tips": "Lower chest, keep elbows at 45 degrees"
      },
      {
        "name": "Push Ups",
        "sets": 3,
        "reps": "10-15",
        "rest": "60 seconds"
      },
      {
        "name": "Tricep Dips",
        "sets": 3,
        "reps": "8-12",
        "rest": "60 seconds"
      }
    ]
  }'
```

**Response (201):**
```json
{
  "id": "wor-550e8400-e29b-41d4-a716-446655440000",
  "userId": "550e8400-e29b-41d4-a716-446655440000",
  "date": "2024-01-15T00:00:00Z",
  "name": "Chest and Triceps - Beginner",
  "difficulty": "beginner",
  "status": "planned",
  "exercises": "[{...}]",
  "createdAt": "2024-01-15T10:30:00Z"
}
```

### Get User's Workouts

```bash
curl http://localhost:3000/workouts/user/550e8400-e29b-41d4-a716-446655440000
```

### Get Today's Workout

```bash
curl http://localhost:3000/workouts/user/550e8400-e29b-41d4-a716-446655440000/today
```

**Response (200):**
```json
{
  "id": "wor-550e8400-e29b-41d4-a716-446655440000",
  "name": "Chest and Triceps - Beginner",
  "status": "planned",
  "date": "2024-01-15T00:00:00Z",
  "exercises": "[...]"
}
```

### Get Specific Workout

```bash
curl http://localhost:3000/workouts/wor-550e8400-e29b-41d4-a716-446655440000
```

### Update Workout Status

```bash
# Start workout
curl -X PUT http://localhost:3000/workouts/wor-550e8400-e29b-41d4-a716-446655440000/status \
  -H "Content-Type: application/json" \
  -d '{
    "status": "in-progress"
  }'

# Complete workout
curl -X PUT http://localhost:3000/workouts/wor-550e8400-e29b-41d4-a716-446655440000/status \
  -H "Content-Type: application/json" \
  -d '{
    "status": "completed"
  }'
```

### Get Completed Workouts

```bash
curl http://localhost:3000/workouts/user/550e8400-e29b-41d4-a716-446655440000/completed
```

### Delete Workout

```bash
curl -X DELETE http://localhost:3000/workouts/wor-550e8400-e29b-41d4-a716-446655440000
```

---

## 🔌 VAPI Integration

### Receive Webhook (VAPI calls your server)

The webhook is automatically received at:
```
POST http://localhost:3000/vapi/webhook
```

**Example Webhook Payload (Call Ended):**
```json
{
  "type": "call-ended",
  "callId": "call_abc123def456",
  "assistantId": "asst_xyz789",
  "duration": 600,
  "transcript": "Gym Buddy: Hey! Ready for a workout?\nUser: Yes, chest please!\nGym Buddy: Perfect! Let's start with bench press...",
  "recordingUrl": "https://storage.vapi.ai/recordings/call_abc123.mp3"
}
```

### Start Phone Call

```bash
curl -X POST http://localhost:3000/vapi/call/start/550e8400-e29b-41d4-a716-446655440000
```

**Response (200):**
```json
{
  "message": "Call initiated",
  "userId": "550e8400-e29b-41d4-a716-446655440000",
  "callId": "call_abc123",
  "status": "initiated"
}
```

### Send Chat Message via VAPI

```bash
curl -X POST http://localhost:3000/vapi/chat/send/550e8400-e29b-41d4-a716-446655440000 \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Give me a full body workout plan for beginners"
  }'
```

---

## 🔄 Complete User Journey

Here's a complete workflow example:

### Step 1: Create User

```bash
USER_RESPONSE=$(curl -s -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Alex Smith",
    "email": "alex@example.com",
    "age": 30,
    "fitnessLevel": "intermediate",
    "goals": "muscle gain"
  }')

USER_ID=$(echo $USER_RESPONSE | grep -o '"id":"[^"]*' | cut -d'"' -f4)
echo "Created user: $USER_ID"
```

### Step 2: Create Conversation

```bash
CONV_RESPONSE=$(curl -s -X POST http://localhost:3000/chat/conversation/create/$USER_ID)

CONV_ID=$(echo $CONV_RESPONSE | grep -o '"id":"[^"]*' | cut -d'"' -f4)
echo "Created conversation: $CONV_ID"
```

### Step 3: Add Message

```bash
curl -s -X POST http://localhost:3000/chat/message/$CONV_ID \
  -H "Content-Type: application/json" \
  -d '{
    "sender": "user",
    "message": "I have one hour, what workout should I do?"
  }' | jq .
```

### Step 4: Create Workout Plan

```bash
curl -s -X POST http://localhost:3000/workouts \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "'$USER_ID'",
    "name": "Full Body - 60 minutes",
    "difficulty": "intermediate",
    "exercises": [
      {"name": "Squats", "sets": 4, "reps": "6-8"},
      {"name": "Bench Press", "sets": 4, "reps": "6-8"},
      {"name": "Deadlift", "sets": 3, "reps": "3-5"}
    ]
  }' | jq .
```

### Step 5: Complete Workout

```bash
WORKOUT_ID="wor-xxxxx"  # From previous response

curl -s -X PUT http://localhost:3000/workouts/$WORKOUT_ID/status \
  -H "Content-Type: application/json" \
  -d '{"status": "completed"}' | jq .
```

---

## 🚀 Quick Copy-Paste Commands

Use these for quick testing:

```bash
# Test server
curl http://localhost:3000/health

# Create test user
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@test.com","age":25,"fitnessLevel":"beginner"}'

# Get all users
curl http://localhost:3000/users | jq .
```

---

## 📊 Response Status Codes

| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request |
| 404 | Not Found |
| 500 | Server Error |

---

## 📚 Using with Postman

1. Create new request
2. Copy URL from examples above
3. Select method (GET, POST, PUT, DELETE)
4. Add headers: `Content-Type: application/json`
5. Add body (JSON) where needed
6. Click Send

---

**Last Updated:** January 2024
