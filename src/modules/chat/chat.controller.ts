import { Controller, Get, Post, Put, Body, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { ChatService } from './chat.service';

@ApiTags('chat')
@Controller('chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Post('conversation/create/:userId')
  @ApiOperation({ summary: 'Create a new conversation with Gym Buddy' })
  @ApiResponse({ status: 201, description: 'Conversation created' })
  async createConversation(@Param('userId') userId: string) {
    return this.chatService.createConversation(userId);
  }

  @Get('history/:userId')
  @ApiOperation({ summary: 'Get conversation history for a user' })
  @ApiResponse({ status: 200, description: 'Conversation history' })
  async getHistory(@Param('userId') userId: string) {
    return this.chatService.getConversationHistory(userId);
  }

  @Get('conversation/:conversationId')
  @ApiOperation({ summary: 'Get specific conversation details' })
  @ApiResponse({ status: 200, description: 'Conversation details' })
  async getConversation(@Param('conversationId') conversationId: string) {
    return this.chatService.getConversationById(conversationId);
  }

  @Post('message/:conversationId')
  @ApiOperation({ summary: 'Add message to conversation' })
  @ApiResponse({ status: 200, description: 'Message added' })
  async addMessage(
    @Param('conversationId') conversationId: string,
    @Body('sender') sender: string,
    @Body('message') message: string,
  ) {
    return this.chatService.addMessage(conversationId, sender, message);
  }

  @Put('conversation/:conversationId/end')
  @ApiOperation({ summary: 'End a conversation' })
  @ApiResponse({ status: 200, description: 'Conversation ended' })
  async endConversation(@Param('conversationId') conversationId: string) {
    return this.chatService.endConversation(conversationId);
  }

  @Post('conversation/:conversationId/transcript')
  @ApiOperation({ summary: 'Update conversation transcript' })
  @ApiResponse({ status: 200, description: 'Transcript updated' })
  async updateTranscript(
    @Param('conversationId') conversationId: string,
    @Body('transcript') transcript: string,
    @Body('exercises') exercises?: any[],
  ) {
    return this.chatService.updateTranscript(
      conversationId,
      transcript,
      exercises,
    );
  }
}
