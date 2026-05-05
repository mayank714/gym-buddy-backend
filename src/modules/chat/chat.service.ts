import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Conversation } from '../../entities/conversation.entity';
import { User } from '../../entities/user.entity';
import { VapiService } from '../vapi/vapi.service';

@Injectable()
export class ChatService {
  private readonly logger = new Logger(ChatService.name);

  constructor(
    @InjectRepository(Conversation)
    private conversationRepository: Repository<Conversation>,
    @InjectRepository(User)
    private userRepository: Repository<User>,
    private vapiService: VapiService,
  ) {}

  async createConversation(userId: string): Promise<Conversation> {
    this.logger.log(
      `[CREATE_CONVERSATION] Creating conversation for user: ${userId}`,
    );
    const conversation = this.conversationRepository.create({
      userId,
      messages: JSON.stringify([]),
      status: 'active',
      startedAt: new Date(),
    });

    const saved = await this.conversationRepository.save(conversation);
    this.logger.log(`[CREATE_CONVERSATION] Conversation created: ${saved.id}`);
    return saved;
  }

  async getConversationHistory(userId: string): Promise<Conversation[]> {
    this.logger.log(
      `[GET_CONVERSATION_HISTORY] Fetching history for user: ${userId}`,
    );
    const conversations = await this.conversationRepository.find({
      where: { userId },
      order: { startedAt: 'DESC' },
    });
    this.logger.log(
      `[GET_CONVERSATION_HISTORY] Retrieved ${conversations.length} conversations`,
    );
    return conversations;
  }

  async getConversationById(
    conversationId: string,
  ): Promise<Conversation | null> {
    this.logger.log(
      `[GET_CONVERSATION_BY_ID] Searching for conversation: ${conversationId}`,
    );
    const conversation = await this.conversationRepository.findOne({
      where: { id: conversationId },
    });
    if (!conversation) {
      this.logger.warn(
        `[GET_CONVERSATION_BY_ID] Conversation not found: ${conversationId}`,
      );
    } else {
      this.logger.log(
        `[GET_CONVERSATION_BY_ID] Conversation found: ${conversation.id}`,
      );
    }
    return conversation;
  }

  async addMessage(
    conversationId: string,
    sender: string,
    message: string,
  ): Promise<Conversation> {
    this.logger.log(
      `[ADD_MESSAGE] Adding message from ${sender} to conversation: ${conversationId}`,
    );
    const conversation = await this.getConversationById(conversationId);
    if (!conversation) {
      this.logger.error(
        `[ADD_MESSAGE] Conversation not found: ${conversationId}`,
      );
      throw new Error(`Conversation ${conversationId} not found`);
    }

    const messages = JSON.parse(conversation.messages || '[]');
    messages.push({ sender, message, timestamp: new Date() });
    conversation.messages = JSON.stringify(messages);
    await this.conversationRepository.save(conversation);
    this.logger.log(`[ADD_MESSAGE] User message saved to: ${conversationId}`);

    if (sender === 'user') {
      await this.fetchAndSaveAiReply(conversation, messages, message);
    }

    return (await this.getConversationById(conversationId))!;
  }

  private async fetchAndSaveAiReply(
    conversation: Conversation,
    messages: any[],
    userMessage: string,
  ): Promise<void> {
    const user = await this.userRepository.findOne({
      where: { id: conversation.userId },
    });

    if (!user?.vapiAssistantId) {
      this.logger.warn(
        `[ADD_MESSAGE] No VAPI assistant for user: ${conversation.userId}`,
      );
      return;
    }

    try {
      const vapiResponse = await this.vapiService.sendChatMessage(
        user.vapiAssistantId,
        userMessage,
      );

      const aiText = this.extractText(vapiResponse);
      if (!aiText) {
        this.logger.warn(
          `[ADD_MESSAGE] Empty VAPI response for conversation: ${conversation.id}`,
        );
        return;
      }

      messages.push({
        sender: 'assistant',
        message: aiText,
        timestamp: new Date(),
      });
      conversation.messages = JSON.stringify(messages);
      await this.conversationRepository.save(conversation);
      this.logger.log(
        `[ADD_MESSAGE] AI reply saved to conversation: ${conversation.id}`,
      );
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error';
      this.logger.error(
        `[ADD_MESSAGE] Failed to get VAPI response: ${errorMessage}`,
      );
    }
  }

  private extractText(response: any): string | null {
    if (!response) return null;
    if (typeof response === 'string') return response;

    // VAPI /chat returns output as [{role, content}] — extract the assistant text
    if (Array.isArray(response.output)) {
      const assistantMsg = [...response.output]
        .reverse()
        .find((m: any) => m.role === 'assistant');
      if (assistantMsg) {
        return typeof assistantMsg.content === 'string'
          ? assistantMsg.content
          : JSON.stringify(assistantMsg.content);
      }
      return null;
    }

    if (typeof response.output === 'string') return response.output;
    if (typeof response.message === 'string') return response.message;
    if (typeof response.content === 'string') return response.content;
    return null;
  }

  async endConversation(conversationId: string): Promise<Conversation> {
    this.logger.log(
      `[END_CONVERSATION] Ending conversation: ${conversationId}`,
    );
    const conversation = await this.getConversationById(conversationId);
    if (!conversation) {
      this.logger.error(
        `[END_CONVERSATION] Conversation not found: ${conversationId}`,
      );
      throw new Error(`Conversation ${conversationId} not found`);
    }

    conversation.status = 'ended';
    conversation.endedAt = new Date();

    if (conversation.startedAt) {
      const duration = Math.floor(
        (conversation.endedAt.getTime() - conversation.startedAt.getTime()) /
          1000,
      );
      conversation.duration = duration;
      this.logger.log(`[END_CONVERSATION] Duration: ${duration} seconds`);
    }

    const saved = await this.conversationRepository.save(conversation);
    this.logger.log(`[END_CONVERSATION] Conversation ended: ${saved.id}`);
    return saved;
  }

  async updateTranscript(
    conversationId: string,
    transcript: string,
    exercises?: any[],
  ): Promise<Conversation> {
    this.logger.log(
      `[UPDATE_TRANSCRIPT] Updating transcript for: ${conversationId}`,
    );
    const conversation = await this.getConversationById(conversationId);
    if (!conversation) {
      this.logger.error(
        `[UPDATE_TRANSCRIPT] Conversation not found: ${conversationId}`,
      );
      throw new Error(`Conversation ${conversationId} not found`);
    }

    conversation.transcript = transcript;

    if (exercises) {
      conversation.exerciseRecommendations = JSON.stringify(exercises);
      this.logger.log(
        `[UPDATE_TRANSCRIPT] Added ${exercises.length} exercises`,
      );
    }

    const saved = await this.conversationRepository.save(conversation);
    this.logger.log(`[UPDATE_TRANSCRIPT] Transcript updated: ${saved.id}`);
    return saved;
  }
}
