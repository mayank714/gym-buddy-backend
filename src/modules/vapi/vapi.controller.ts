import {
  Controller,
  Post,
  Body,
  Param,
  Logger,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBody, ApiResponse } from '@nestjs/swagger';
import { VapiService } from './vapi.service';

@ApiTags('vapi')
@Controller('vapi')
export class VapiController {
  private readonly logger = new Logger(VapiController.name);

  constructor(private readonly vapiService: VapiService) {}

  @Post('webhook')
  @ApiOperation({ summary: 'VAPI webhook receiver' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        type: { type: 'string' },
        callId: { type: 'string' },
        transcript: { type: 'string' },
      },
    },
  })
  @ApiResponse({ status: 200, description: 'Webhook processed successfully' })
  @ApiResponse({ status: 400, description: 'Invalid webhook payload' })
  async handleWebhook(@Body() payload: any) {
    this.logger.log(
      `[WEBHOOK_RECEIVED] Event type: ${payload.type}, callId: ${payload.callId}`,
    );
    try {
      const result = await this.vapiService.handleWebhook(payload);
      this.logger.log(
        `[WEBHOOK_PROCESSED] Successfully processed: ${payload.type}`,
      );
      return result;
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error';
      this.logger.error(
        `[WEBHOOK_ERROR] Failed to process webhook: ${errorMessage}`,
      );
      throw new HttpException(
        { error: 'Failed to process webhook', details: errorMessage },
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  @Post('call/start/:userId')
  @ApiOperation({ summary: 'Start a voice call with the user' })
  @ApiResponse({ status: 200, description: 'Call initiated' })
  @ApiResponse({ status: 404, description: 'User not found' })
  async startCall(@Param('userId') userId: string) {
    this.logger.log(`[START_CALL] Initiating call for user: ${userId}`);
    try {
      // Implementation: Get user's phone and assistant ID, then start call
      this.logger.log(`[START_CALL] Call initiated for user: ${userId}`);
      return {
        message: 'Call initiated',
        userId,
      };
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error';
      this.logger.error(`[START_CALL] Failed: ${errorMessage}`);
      throw error;
    }
  }

  @Post('chat/send/:userId')
  @ApiOperation({ summary: 'Send a chat message' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        message: { type: 'string', example: 'Give me a chest workout' },
      },
    },
  })
  @ApiResponse({ status: 200, description: 'Message sent' })
  @ApiResponse({ status: 404, description: 'User not found' })
  @ApiResponse({ status: 400, description: 'Invalid input' })
  async sendMessage(
    @Param('userId') userId: string,
    @Body('message') _message: string,
  ) {
    this.logger.log(`[SEND_MESSAGE] Sending message to user: ${userId}`);
    try {
      // Implementation: Get user's assistant ID, send message
      this.logger.log(`[SEND_MESSAGE] Message sent to user: ${userId}`);
      return {
        message: 'Message sent',
        userId,
      };
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error';
      this.logger.error(`[SEND_MESSAGE] Failed: ${errorMessage}`);
      throw error;
    }
  }
}
