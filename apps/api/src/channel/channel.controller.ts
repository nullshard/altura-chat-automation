import {
  Controller,
  Get,
  Post,
  Body,
  Put,
  Param,
  Delete,
  UseGuards,
  Req,
  HttpCode,
  HttpStatus,
  Query,
  BadRequestException,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiResponse } from '@nestjs/swagger';
import { ChannelService } from './channel.service';
import { CreateChannelDto } from './dto/create-channel.dto';
import { UpdateChannelDto } from './dto/update-channel.dto';
import { TestChannelResultDto } from './dto/test-channel-result.dto';
import { ValidateChannelDto } from './dto/validate-channel.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '@repo/drizzle';
import { OAuthService } from '../datasource/oauth.service';

@ApiTags('Channels')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('channels')
export class ChannelController {
  constructor(
    private readonly channelService: ChannelService,
    private readonly oauthService: OAuthService
  ) {}

  @Get('providers')
  @Roles(Role.ADMIN, Role.EDITOR, Role.VIEWER)
  @ApiOperation({ summary: 'List available channel providers' })
  @ApiResponse({ status: 200, description: 'List of available channel providers with metadata' })
  getProviders() {
    return this.channelService.getAvailableProviders();
  }

  @Post('validate')
  @Roles(Role.ADMIN, Role.EDITOR)
  @ApiOperation({ summary: 'Validate channel configuration before creation' })
  @ApiResponse({ status: 200, description: 'Validation result' })
  validateConfig(@Body() validateDto: ValidateChannelDto) {
    return this.channelService.validateConfig(validateDto);
  }

  @Post()
  @Roles(Role.ADMIN, Role.EDITOR)
  @ApiOperation({ summary: 'Create a new communication channel' })
  @ApiResponse({ status: 201, description: 'Channel created successfully' })
  @ApiResponse({ status: 403, description: 'Forbidden - Insufficient permissions' })
  create(@Req() req: any, @Body() createChannelDto: CreateChannelDto) {
    const organizationId = req.user.organizationId;
    return this.channelService.create(organizationId, createChannelDto);
  }

  @Get()
  @Roles(Role.ADMIN, Role.EDITOR, Role.VIEWER)
  @ApiOperation({ summary: 'List all channels for the current organization' })
  @ApiResponse({ status: 200, description: 'List of channels (sanitized)' })
  findAll(@Req() req: any) {
    const organizationId = req.user.organizationId;
    return this.channelService.findAll(organizationId);
  }

  @Put(':id')
  @Roles(Role.ADMIN, Role.EDITOR)
  @ApiOperation({ summary: 'Update a channel' })
  @ApiResponse({ status: 200, description: 'Channel updated successfully' })
  @ApiResponse({ status: 404, description: 'Channel not found' })
  update(@Param('id') id: string, @Req() req: any, @Body() updateChannelDto: UpdateChannelDto) {
    const organizationId = req.user.organizationId;
    return this.channelService.update(id, organizationId, updateChannelDto);
  }

  @Delete(':id')
  @Roles(Role.ADMIN)
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a channel' })
  @ApiResponse({ status: 204, description: 'Channel deleted successfully' })
  @ApiResponse({ status: 403, description: 'Forbidden - Only Admin can delete' })
  remove(@Param('id') id: string, @Req() req: any) {
    const organizationId = req.user.organizationId;
    return this.channelService.remove(id, organizationId);
  }

  @Post(':id/test')
  @Roles(Role.ADMIN, Role.EDITOR)
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Test channel connection' })
  @ApiResponse({ status: 200, type: TestChannelResultDto })
  testConnection(@Param('id') id: string, @Req() req: any) {
    const organizationId = req.user.organizationId;
    return this.channelService.testConnection(id, organizationId);
  }

  @Get('oauth/:provider/authorize')
  @Roles(Role.ADMIN, Role.EDITOR)
  @ApiOperation({ summary: 'Initiate OAuth flow for Instagram or Facebook Messenger' })
  @ApiResponse({ status: 200, description: 'OAuth authorization URL' })
  async authorizeOAuth(@Param('provider') provider: string, @Req() req: any) {
    const organizationId = req.user.organizationId;

    if (provider !== 'instagram' && provider !== 'facebook-messenger') {
      throw new BadRequestException('Invalid OAuth provider for channels');
    }

    const { authUrl } = await this.oauthService.generateAuthUrl(provider, organizationId);
    return { authUrl };
  }

  @Get('oauth/:provider/callback')
  @ApiOperation({ summary: 'Handle OAuth callback from Instagram or Facebook' })
  @ApiResponse({ status: 200, description: 'OAuth tokens received' })
  async handleOAuthCallback(
    @Param('provider') provider: string,
    @Query('code') code: string,
    @Query('state') state: string
  ) {
    if (provider !== 'instagram' && provider !== 'facebook-messenger') {
      throw new BadRequestException('Invalid OAuth provider for channels');
    }

    const { organizationId, tokens } = await this.oauthService.handleCallback(
      provider,
      code,
      state
    );

    return {
      message: 'OAuth authorization successful',
      organizationId,
      tokens: {
        accessToken: tokens.access_token,
        expiresIn: tokens.expires_in,
      },
    };
  }

  @Get(':id')
  @Roles(Role.ADMIN, Role.EDITOR)
  @ApiOperation({ summary: 'Get a channel by ID (includes config for editing)' })
  @ApiResponse({ status: 200, description: 'Channel with decrypted config' })
  @ApiResponse({ status: 404, description: 'Channel not found' })
  findOne(@Param('id') id: string, @Req() req: any) {
    const organizationId = req.user.organizationId;
    return this.channelService.findOne(id, organizationId);
  }
}
