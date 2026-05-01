import { Controller, Post, Body, Param, Logger } from '@nestjs/common';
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
  async handleWebhook(@Body() payload: any) {
    this.logger.log(`Webhook received: ${payload.type}`);
    return this.vapiService.handleWebhook(payload);
  }

  @Post('call/start/:userId')
  @ApiOperation({ summary: 'Start a voice call with the user' })
  @ApiResponse({ status: 200, description: 'Call initiated' })
  async startCall(@Param('userId') userId: string) {
    // Implementation: Get user's phone and assistant ID, then start call
    return {
      message: 'Call initiated',
      userId,
    };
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
  async sendMessage(
    @Param('userId') userId: string,
    @Body('message') message: string,
  ) {
    // Implementation: Get user's assistant ID, send message
    return {
      message: 'Message sent',
      userId,
    };
  }
}
