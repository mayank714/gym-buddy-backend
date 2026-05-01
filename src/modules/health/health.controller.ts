import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('health')
@Controller('health')
export class HealthController {
  @Get()
  @ApiOperation({ summary: 'Health check' })
  @ApiResponse({ status: 200, description: 'Server is running' })
  health() {
    return {
      status: 'ok',
      message: 'Gym Buddy Server is running 🏋️',
      timestamp: new Date(),
    };
  }
}
