import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';
import { ChannelRepository } from './channel.repository';
import { EncryptionService } from '../security/encryption.service';
import { CreateChannelDto } from './dto/create-channel.dto';
import { UpdateChannelDto } from './dto/update-channel.dto';
import { TestChannelResultDto } from './dto/test-channel-result.dto';
import { ProviderMetadataDto } from './dto/provider-metadata.dto';
import { ValidateChannelDto } from './dto/validate-channel.dto';
import { ChannelType } from './enums/channel-type.enum';
import { OAuthService } from '../datasource/oauth.service';

@Injectable()
export class ChannelService {
  constructor(
    private readonly channelRepo: ChannelRepository,
    private readonly encryptionService: EncryptionService,
    private readonly oauthService: OAuthService
  ) {}

  async create(organizationId: string, dto: CreateChannelDto) {
    const encryptedConfig = this.encryptionService.encrypt(JSON.stringify(dto.config));

    const created = await this.channelRepo.create({
      name: dto.name,
      type: dto.type,
      encryptedConfig,
      isActive: dto.isActive !== undefined ? dto.isActive : true,
      organizationId,
      updatedAt: new Date(),
    } as any);

    if (!created) throw new NotFoundException('Failed to create channel');
    return created;
  }

  async findAll(organizationId: string) {
    const list = await this.channelRepo.findAllByOrg(organizationId);
    return list.map((ch) => ({
      id: ch.id,
      name: ch.name,
      type: ch.type,
      isActive: ch.isActive,
      status: ch.status,
      lastTestedAt: ch.lastTestedAt,
      errorMessage: ch.errorMessage,
      createdAt: ch.createdAt,
      updatedAt: ch.updatedAt,
    }));
  }

  async findOneInternal(id: string, organizationId: string) {
    const ch = await this.channelRepo.findById(id);
    if (!ch) {
      throw new NotFoundException(`Channel with ID ${id} not found`);
    }
    if (ch.organizationId !== organizationId) {
      throw new ForbiddenException('You do not have access to this channel');
    }
    return ch;
  }

  /** Returns channel with decrypted config for editing. */
  async findOne(id: string, organizationId: string) {
    const ch = await this.findOneInternal(id, organizationId);
    const config = ch.encryptedConfig
      ? (JSON.parse(this.encryptionService.decrypt(ch.encryptedConfig)) as Record<string, unknown>)
      : {};
    return {
      id: ch.id,
      name: ch.name,
      type: ch.type,
      isActive: ch.isActive,
      status: ch.status,
      lastTestedAt: ch.lastTestedAt,
      errorMessage: ch.errorMessage,
      createdAt: ch.createdAt,
      updatedAt: ch.updatedAt,
      config,
    };
  }

  async update(id: string, organizationId: string, dto: UpdateChannelDto) {
    await this.findOneInternal(id, organizationId);

    const data: Record<string, unknown> = {
      name: dto.name,
      type: dto.type,
      isActive: dto.isActive,
      updatedAt: new Date(),
    };
    if (dto.config) {
      data.encryptedConfig = this.encryptionService.encrypt(JSON.stringify(dto.config));
    }

    const updated = await this.channelRepo.update(id, data as any);
    return updated!;
  }

  async remove(id: string, organizationId: string) {
    await this.findOneInternal(id, organizationId);
    await this.channelRepo.delete(id);
  }

  async testConnection(id: string, organizationId: string): Promise<TestChannelResultDto> {
    const ch = await this.findOneInternal(id, organizationId);

    try {
      const config = JSON.parse(this.encryptionService.decrypt(ch.encryptedConfig));
      await this.testProviderConnection(ch.type, config);

      await this.channelRepo.update(id, {
        status: 'ACTIVE',
        lastTestedAt: new Date(),
        errorMessage: null,
      } as any);

      return {
        status: 'SUCCESS',
        message: `Channel test completed for ${ch.type}: ${ch.name}`,
      };
    } catch (error) {
      await this.channelRepo.update(id, {
        status: 'ERROR',
        lastTestedAt: new Date(),
        errorMessage: (error as Error).message || 'Channel test failed',
      } as any);

      return {
        status: 'FAILURE',
        message: (error as Error).message || 'Channel test failed',
      };
    }
  }

  async getAvailableProviders(): Promise<ProviderMetadataDto[]> {
    return [
      {
        type: ChannelType.EMAIL,
        name: 'Email (SMTP)',
        description: 'Send emails via SMTP server',
        requiresOAuth: false,
        configSchema: {
          fields: [
            { name: 'host', type: 'string', required: true, description: 'SMTP server host' },
            { name: 'port', type: 'number', required: true, description: 'SMTP server port' },
            { name: 'secure', type: 'boolean', required: true, description: 'Use TLS/SSL' },
            { name: 'username', type: 'string', required: true, description: 'SMTP username' },
            { name: 'password', type: 'string', required: true, description: 'SMTP password' },
            { name: 'from', type: 'string', required: true, description: 'From email address' },
          ],
        },
      },
      {
        type: ChannelType.WHATSAPP,
        name: 'WhatsApp Business API',
        description: 'Send WhatsApp messages via Business API',
        requiresOAuth: false,
        configSchema: {
          fields: [
            {
              name: 'accessToken',
              type: 'string',
              required: true,
              description: 'WhatsApp API access token',
            },
            {
              name: 'phoneNumberId',
              type: 'string',
              required: true,
              description: 'Phone number ID',
            },
            {
              name: 'businessAccountId',
              type: 'string',
              required: true,
              description: 'Business account ID',
            },
          ],
        },
      },
      {
        type: ChannelType.INSTAGRAM,
        name: 'Instagram',
        description: 'Send Instagram messages via Meta API',
        requiresOAuth: true,
        configSchema: {
          fields: [
            {
              name: 'accessToken',
              type: 'string',
              required: true,
              description: 'Instagram access token',
            },
            {
              name: 'instagramAccountId',
              type: 'string',
              required: true,
              description: 'Instagram account ID',
            },
            {
              name: 'refreshToken',
              type: 'string',
              required: false,
              description: 'OAuth refresh token',
            },
          ],
        },
      },
      {
        type: ChannelType.FACEBOOK_MESSENGER,
        name: 'Facebook Messenger',
        description: 'Send messages via Facebook Messenger',
        requiresOAuth: true,
        configSchema: {
          fields: [
            {
              name: 'accessToken',
              type: 'string',
              required: true,
              description: 'Facebook page access token',
            },
            { name: 'pageId', type: 'string', required: true, description: 'Facebook page ID' },
            {
              name: 'refreshToken',
              type: 'string',
              required: false,
              description: 'OAuth refresh token',
            },
          ],
        },
      },
      {
        type: ChannelType.WEBHOOK,
        name: 'Webhook',
        description: 'Receive messages via webhook',
        requiresOAuth: false,
        configSchema: {
          fields: [
            { name: 'url', type: 'string', required: true, description: 'Webhook URL' },
            {
              name: 'secret',
              type: 'string',
              required: false,
              description: 'Webhook secret for verification',
            },
          ],
        },
      },
    ];
  }

  async validateConfig(dto: ValidateChannelDto): Promise<{ valid: boolean; errors?: string[] }> {
    const errors: string[] = [];

    try {
      switch (dto.type) {
        case ChannelType.EMAIL:
          this.validateEmailConfig(dto.config, errors);
          break;
        case ChannelType.WHATSAPP:
          this.validateWhatsAppConfig(dto.config, errors);
          break;
        case ChannelType.INSTAGRAM:
          this.validateInstagramConfig(dto.config, errors);
          break;
        case ChannelType.FACEBOOK_MESSENGER:
          this.validateFacebookConfig(dto.config, errors);
          break;
        case ChannelType.WEBHOOK:
          this.validateWebhookConfig(dto.config, errors);
          break;
        default:
          errors.push('Unsupported channel type');
      }

      return { valid: errors.length === 0, errors: errors.length > 0 ? errors : undefined };
    } catch (error) {
      return { valid: false, errors: [error.message || 'Validation failed'] };
    }
  }

  private validateEmailConfig(config: any, errors: string[]) {
    if (!config.host || typeof config.host !== 'string') {
      errors.push('host is required and must be a string');
    }
    if (!config.port || typeof config.port !== 'number') {
      errors.push('port is required and must be a number');
    }
    if (typeof config.secure !== 'boolean') {
      errors.push('secure is required and must be a boolean');
    }
    if (!config.username || typeof config.username !== 'string') {
      errors.push('username is required and must be a string');
    }
    if (!config.password || typeof config.password !== 'string') {
      errors.push('password is required and must be a string');
    }
    if (!config.from || typeof config.from !== 'string') {
      errors.push('from is required and must be a string');
    }
  }

  private validateWhatsAppConfig(config: any, errors: string[]) {
    if (!config.accessToken || typeof config.accessToken !== 'string') {
      errors.push('accessToken is required and must be a string');
    }
    if (!config.phoneNumberId || typeof config.phoneNumberId !== 'string') {
      errors.push('phoneNumberId is required and must be a string');
    }
    if (!config.businessAccountId || typeof config.businessAccountId !== 'string') {
      errors.push('businessAccountId is required and must be a string');
    }
  }

  private validateInstagramConfig(config: any, errors: string[]) {
    if (!config.accessToken || typeof config.accessToken !== 'string') {
      errors.push('accessToken is required and must be a string');
    }
    if (!config.instagramAccountId || typeof config.instagramAccountId !== 'string') {
      errors.push('instagramAccountId is required and must be a string');
    }
  }

  private validateFacebookConfig(config: any, errors: string[]) {
    if (!config.accessToken || typeof config.accessToken !== 'string') {
      errors.push('accessToken is required and must be a string');
    }
    if (!config.pageId || typeof config.pageId !== 'string') {
      errors.push('pageId is required and must be a string');
    }
  }

  private validateWebhookConfig(config: any, errors: string[]) {
    if (!config.url || typeof config.url !== 'string') {
      errors.push('url is required and must be a string');
    }
  }

  private async testProviderConnection(type: string, config: any): Promise<void> {
    // MVP: Basic structural validation only
    // Phase 2: Implement real provider testing (SMTP handshake, API health checks, etc.)

    switch (type) {
      case ChannelType.EMAIL:
        // TODO: Implement SMTP connection test
        if (!config.host || !config.port) {
          throw new BadRequestException('Invalid SMTP configuration');
        }
        break;
      case ChannelType.WHATSAPP:
        // TODO: Implement WhatsApp API token validation
        if (!config.accessToken) {
          throw new BadRequestException('Invalid WhatsApp configuration');
        }
        break;
      case ChannelType.INSTAGRAM:
        // TODO: Implement Instagram API health check
        if (!config.accessToken) {
          throw new BadRequestException('Invalid Instagram configuration');
        }
        break;
      case ChannelType.FACEBOOK_MESSENGER:
        // TODO: Implement Facebook API health check
        if (!config.accessToken) {
          throw new BadRequestException('Invalid Facebook configuration');
        }
        break;
      case ChannelType.WEBHOOK:
        // TODO: Implement webhook URL validation
        if (!config.url) {
          throw new BadRequestException('Invalid webhook configuration');
        }
        break;
      default:
        throw new BadRequestException('Unsupported channel type');
    }
  }
}
