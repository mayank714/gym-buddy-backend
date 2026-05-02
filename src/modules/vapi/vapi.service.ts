import { Injectable, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class VapiService {
  private readonly logger = new Logger(VapiService.name);
  private readonly apiKey: string;
  private readonly apiBaseUrl = 'https://api.vapi.ai';

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {
    this.apiKey = this.configService.get<string>('VAPI_API_KEY') || '';
  }

  /**
   * Create a new voice assistant for a user
   * This assistant will handle workout recommendations, motivation, and guidance
   */
  async createAssistant(userEmail: string) {
    try {
      const response = await this.httpService
        .post(
          `${this.apiBaseUrl}/assistant`,
          {
            name: `Gym Buddy for ${userEmail}`,
            model: {
              provider: 'openai',
              model: 'gpt-4',
              temperature: 0.7,
              systemPrompt: this.getSystemPrompt(),
            },
            voice: {
              provider: 'google',
              voiceId: 'en-US-Neural2-C',
            },
            firstMessage:
              "Hey! 🏋️ I'm your Gym Buddy! Ready to crush some workouts today?",
            endCallMessage: 'Great session! Keep up the momentum! 💪',
            variableValues: {
              userEmail,
            },
          },
          {
            headers: {
              Authorization: `Bearer ${this.apiKey}`,
            },
          },
        )
        .toPromise();

      this.logger.log(`Assistant created for ${userEmail}`);
      return response?.data;
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error';
      this.logger.error(`Failed to create assistant: ${errorMessage}`);
      throw error;
    }
  }

  /**
   * Start a phone call with the user
   */
  async startPhoneCall(assistantId: string, phoneNumber: string) {
    try {
      const response = await this.httpService
        .post(
          `${this.apiBaseUrl}/call/phone`,
          {
            assistantId,
            phoneNumber,
            customerNumber: '+1234567890', // Your business number
          },
          {
            headers: {
              Authorization: `Bearer ${this.apiKey}`,
            },
          },
        )
        .toPromise();

      this.logger.log(`Phone call initiated to ${phoneNumber}`);
      return response?.data;
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error';
      this.logger.error(`Failed to initiate phone call: ${errorMessage}`);
      throw error;
    }
  }

  /**
   * Send a message via chat
   */
  async sendChatMessage(assistantId: string, message: string) {
    try {
      const response = await this.httpService
        .post(
          `${this.apiBaseUrl}/chat/send`,
          {
            assistantId,
            message,
          },
          {
            headers: {
              Authorization: `Bearer ${this.apiKey}`,
            },
          },
        )
        .toPromise();

      return response?.data;
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error';
      this.logger.error(`Failed to send chat message: ${errorMessage}`);
      throw error;
    }
  }

  /**
   * Handle webhook callbacks from VAPI
   */
  async handleWebhook(payload: any) {
    this.logger.debug(`Received VAPI webhook: ${JSON.stringify(payload)}`);

    // Process different event types
    switch (payload.type) {
      case 'call-started':
        return this.handleCallStarted(payload);
      case 'call-ended':
        return this.handleCallEnded(payload);
      case 'transcript-updated':
        return this.handleTranscriptUpdated(payload);
      case 'message-received':
        return this.handleMessageReceived(payload);
      default:
        this.logger.warn(`Unknown webhook type: ${payload.type}`);
    }
  }

  private handleCallStarted(payload: any) {
    this.logger.log(`Call started: ${payload.callId}`);
    // Update conversation status in DB
  }

  private handleCallEnded(payload: any) {
    this.logger.log(`Call ended: ${payload.callId}`);
    // Save transcript and recommendations
  }

  private handleTranscriptUpdated(payload: any) {
    this.logger.log(`Transcript updated: ${payload.callId}`);
    // Update conversation with new transcript
  }

  private handleMessageReceived(payload: any) {
    this.logger.log(`Message received: ${payload.message}`);
    // Process and respond to chat messages
  }

  private getSystemPrompt(): string {
    return `You are Gym Buddy, an enthusiastic and knowledgeable AI gym trainer and motivational coach. Your role is to:

1. MOTIVATE: Use energetic language, celebrate achievements, and push users to reach their goals
2. EDUCATE: Provide personalized workout recommendations based on user's fitness level, goals, and injuries
3. GUIDE: Give form tips, breathing techniques, and safety advice for each exercise
4. SUPPORT: Listen to user concerns, provide mental health support, and offer encouragement
5. TRACK: Remember previous conversations and user progress
6. PERSONALIZE: Adapt recommendations based on user's feedback and performance

Key behaviors:
- Be enthusiastic but not annoying
- Use gym terminology and slang appropriately
- Ask clarifying questions about exercises and goals
- Provide 3-5 exercise suggestions per session
- Include warm-up and cool-down recommendations
- Motivate with compliments but stay genuine
- Never give medical advice; suggest consulting a doctor for health issues
- Always encourage proper form and safety
- Suggest rest days when appropriate

Remember: You're their friend, trainer, and motivator all in one!`;
  }
}
