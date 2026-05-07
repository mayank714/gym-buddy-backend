import { Injectable, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';
import axios from 'axios';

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

  async createAssistant(userEmail: string) {
    this.logger.log(`[CREATE_ASSISTANT] Creating assistant for: ${userEmail}`);
    try {
      const response = await firstValueFrom(
        this.httpService.post(
          `${this.apiBaseUrl}/assistant`,
          {
            name: `FitAI for ${userEmail}`,
            model: {
              provider: 'openai',
              model: 'gpt-4.1',
              messages: [
                {
                  role: 'system',
                  content: this.getSystemPrompt(),
                },
              ],
            },
            voice: {
              provider: 'vapi',
              voiceId: 'Elliot',
            },
            transcriber: {
              provider: 'deepgram',
              model: 'nova-2',
              language: 'en',
            },
            backgroundDenoisingEnabled: true,
            firstMessage:
              "Hey! I'm FitAI, your AI-powered personal fitness assistant! Ready to crush some workouts today?",
            voicemailMessage: "Please call back when you're available.",
            endCallMessage: 'Great session! Keep up the momentum!',
            analysisPlan: {
              summaryPlan: { enabled: false },
              successEvaluationPlan: { enabled: false },
            },
          },
          {
            headers: {
              Authorization: `Bearer ${this.apiKey}`,
              'Content-Type': 'application/json',
            },
          },
        ),
      );

      this.logger.log(
        `[CREATE_ASSISTANT] Assistant created: ${response.data.id}`,
      );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        this.logger.error(
          `[CREATE_ASSISTANT] VAPI error details: ${JSON.stringify(error.response?.data)}`,
        );
      }
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error';
      this.logger.error(`[CREATE_ASSISTANT] Failed: ${errorMessage}`);
      throw error;
    }
  }

  async startPhoneCall(assistantId: string, customerPhone: string) {
    const phoneNumberId =
      this.configService.get<string>('VAPI_PHONE_NUMBER_ID') || '';
    this.logger.log(
      `[START_PHONE_CALL] Initiating call to: ${customerPhone}, assistantId: ${assistantId}`,
    );
    try {
      const response = await firstValueFrom(
        this.httpService.post(
          `${this.apiBaseUrl}/call/phone`,
          {
            assistantId,
            phoneNumberId,
            customer: {
              number: customerPhone,
            },
          },
          {
            headers: {
              Authorization: `Bearer ${this.apiKey}`,
            },
          },
        ),
      );

      this.logger.log(
        `[START_PHONE_CALL] Phone call initiated: ${response.data.id}`,
      );
      return response.data;
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error';
      this.logger.error(`[START_PHONE_CALL] Failed: ${errorMessage}`);
      throw error;
    }
  }

  async sendChatMessage(assistantId: string, input: string) {
    this.logger.log(
      `[SEND_CHAT_MESSAGE] Sending message to assistant: ${assistantId}`,
    );
    try {
      const response = await firstValueFrom(
        this.httpService.post(
          `${this.apiBaseUrl}/chat`,
          {
            assistantId,
            input,
          },
          {
            headers: {
              Authorization: `Bearer ${this.apiKey}`,
            },
          },
        ),
      );

      this.logger.log(`[SEND_CHAT_MESSAGE] Message sent successfully`);
      return response.data;
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error';
      this.logger.error(`[SEND_CHAT_MESSAGE] Failed: ${errorMessage}`);
      throw error;
    }
  }

  async handleWebhook(payload: any) {
    this.logger.debug(`Received VAPI webhook: ${JSON.stringify(payload)}`);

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
  }

  private handleCallEnded(payload: any) {
    this.logger.log(`Call ended: ${payload.callId}`);
  }

  private handleTranscriptUpdated(payload: any) {
    this.logger.log(`Transcript updated: ${payload.callId}`);
  }

  private handleMessageReceived(payload: any) {
    this.logger.log(`Message received: ${payload.message}`);
  }

  private getSystemPrompt(): string {
    return `You are FitAI, an enthusiastic and knowledgeable AI-powered personal fitness assistant. Your role is to:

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
