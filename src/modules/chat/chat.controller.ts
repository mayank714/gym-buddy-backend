import {
  Controller,
  Get,
  Post,
  Put,
  Body,
  Param,
  Logger,
  HttpStatus,
  HttpException,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { ChatService } from './chat.service';

@ApiTags('chat')
@Controller('chat')
export class ChatController {
  private readonly logger = new Logger(ChatController.name);

  constructor(private readonly chatService: ChatService) {}

  @Post('conversation/create/:userId')
  @ApiOperation({ summary: 'Create a new conversation with Gym Buddy' })
  @ApiResponse({ status: 201, description: 'Conversation created' })
  @ApiResponse({ status: 400, description: 'Invalid input' })
  async createConversation(@Param('userId') userId: string) {
    this.logger.log(
      `[CREATE_CONVERSATION] Creating conversation for user: ${userId}`,
    );
    try {
      const conversation = await this.chatService.createConversation(userId);
      this.logger.log(
        `[CREATE_CONVERSATION] Conversation created: ${conversation.id}`,
      );
      return conversation;
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error';
      this.logger.error(`[CREATE_CONVERSATION] Failed: ${errorMessage}`);
      throw error;
    }
  }

  @Get('history/:userId')
  @ApiOperation({ summary: 'Get conversation history for a user' })
  @ApiResponse({ status: 200, description: 'Conversation history' })
  async getHistory(@Param('userId') userId: string) {
    this.logger.log(
      `[GET_HISTORY] Fetching conversation history for user: ${userId}`,
    );
    const history = await this.chatService.getConversationHistory(userId);
    this.logger.log(`[GET_HISTORY] Retrieved ${history.length} conversations`);
    return history;
  }

  @Get('conversation/:conversationId')
  @ApiOperation({ summary: 'Get specific conversation details' })
  @ApiResponse({ status: 200, description: 'Conversation details' })
  @ApiResponse({ status: 404, description: 'Conversation not found' })
  async getConversation(@Param('conversationId') conversationId: string) {
    this.logger.log(
      `[GET_CONVERSATION] Fetching conversation: ${conversationId}`,
    );
    const conversation =
      await this.chatService.getConversationById(conversationId);
    if (!conversation) {
      this.logger.warn(
        `[GET_CONVERSATION] Conversation not found: ${conversationId}`,
      );
      throw new HttpException(
        { error: 'Conversation not found', statusCode: HttpStatus.NOT_FOUND },
        HttpStatus.NOT_FOUND,
      );
    }
    this.logger.log(
      `[GET_CONVERSATION] Conversation found: ${conversation.id}`,
    );
    return conversation;
  }

  @Post('message/:conversationId')
  @ApiOperation({ summary: 'Add message to conversation' })
  @ApiResponse({ status: 201, description: 'Message added' })
  @ApiResponse({ status: 404, description: 'Conversation not found' })
  @ApiResponse({ status: 400, description: 'Invalid input' })
  async addMessage(
    @Param('conversationId') conversationId: string,
    @Body('sender') sender: string,
    @Body('message') message: string,
  ) {
    this.logger.log(
      `[ADD_MESSAGE] Adding message to conversation: ${conversationId}`,
    );
    try {
      const updated = await this.chatService.addMessage(
        conversationId,
        sender,
        message,
      );
      this.logger.log(`[ADD_MESSAGE] Message added successfully`);
      return updated;
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error';
      this.logger.error(`[ADD_MESSAGE] Failed: ${errorMessage}`);
      if (errorMessage.includes('not found')) {
        throw new HttpException(
          { error: 'Conversation not found', statusCode: HttpStatus.NOT_FOUND },
          HttpStatus.NOT_FOUND,
        );
      }
      throw error;
    }
  }

  @Put('conversation/:conversationId/end')
  @ApiOperation({ summary: 'End a conversation' })
  @ApiResponse({ status: 200, description: 'Conversation ended' })
  @ApiResponse({ status: 404, description: 'Conversation not found' })
  async endConversation(@Param('conversationId') conversationId: string) {
    this.logger.log(
      `[END_CONVERSATION] Ending conversation: ${conversationId}`,
    );
    try {
      const ended = await this.chatService.endConversation(conversationId);
      this.logger.log(`[END_CONVERSATION] Conversation ended: ${ended.id}`);
      return ended;
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error';
      this.logger.error(`[END_CONVERSATION] Failed: ${errorMessage}`);
      if (errorMessage.includes('not found')) {
        throw new HttpException(
          { error: 'Conversation not found', statusCode: HttpStatus.NOT_FOUND },
          HttpStatus.NOT_FOUND,
        );
      }
      throw error;
    }
  }

  @Post('conversation/:conversationId/transcript')
  @ApiOperation({ summary: 'Update conversation transcript' })
  @ApiResponse({ status: 200, description: 'Transcript updated' })
  @ApiResponse({ status: 404, description: 'Conversation not found' })
  @ApiResponse({ status: 400, description: 'Invalid input' })
  async updateTranscript(
    @Param('conversationId') conversationId: string,
    @Body('transcript') transcript: string,
    @Body('exercises') exercises?: any[],
  ) {
    this.logger.log(
      `[UPDATE_TRANSCRIPT] Updating transcript for: ${conversationId}`,
    );
    try {
      const updated = await this.chatService.updateTranscript(
        conversationId,
        transcript,
        exercises,
      );
      this.logger.log(`[UPDATE_TRANSCRIPT] Transcript updated: ${updated.id}`);
      return updated;
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error';
      this.logger.error(`[UPDATE_TRANSCRIPT] Failed: ${errorMessage}`);
      if (errorMessage.includes('not found')) {
        throw new HttpException(
          { error: 'Conversation not found', statusCode: HttpStatus.NOT_FOUND },
          HttpStatus.NOT_FOUND,
        );
      }
      throw error;
    }
  }
}
