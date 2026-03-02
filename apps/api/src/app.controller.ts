import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('Health')
@Controller()
export class AppController {
  @Get('health')
  @ApiOperation({ summary: 'Health check', description: 'Returns API health status.' })
  @ApiResponse({
    status: 200,
    description: 'API is healthy.',
    schema: { type: 'object', properties: { status: { type: 'string', example: 'ok' } } },
  })
  getHealth() {
    return { status: 'ok' };
  }
}
