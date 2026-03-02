import { Body, Controller, Get, Put, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '@repo/drizzle';
import { ModelCredentialsService } from './model-credentials.service';
import { UpsertModelCredentialsDto } from './dto/upsert-model-credentials.dto';

@ApiTags('ModelCredentials')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('model-credentials')
export class ModelCredentialsController {
  constructor(private readonly modelCredentialsService: ModelCredentialsService) {}

  @Get()
  @Roles(Role.ADMIN, Role.EDITOR, Role.VIEWER)
  @ApiOperation({
    summary: 'Get AI model and database credentials for current organization',
  })
  async getForOrganization(@Req() req: any) {
    const organizationId = req.user.organizationId;
    return this.modelCredentialsService.getForOrganization(organizationId);
  }

  @Put()
  @Roles(Role.ADMIN, Role.EDITOR)
  @ApiOperation({
    summary: 'Create or update AI model and database credentials for current organization',
  })
  async upsertForOrganization(@Req() req: any, @Body() dto: UpsertModelCredentialsDto) {
    const organizationId = req.user.organizationId;
    return this.modelCredentialsService.upsertForOrganization(organizationId, dto);
  }
}
