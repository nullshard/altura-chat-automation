import { Module } from '@nestjs/common';
import { ChannelService } from './channel.service';
import { ChannelController } from './channel.controller';
import { DrizzleModule } from '../drizzle/drizzle.module';
import { SecurityModule } from '../security/security.module';
import { AuthModule } from '../auth/auth.module';
import { OAuthService } from '../datasource/oauth.service';
import { ConfigModule } from '@nestjs/config';
import { ChannelRepository } from './channel.repository';

@Module({
  imports: [DrizzleModule, SecurityModule, AuthModule, ConfigModule],
  controllers: [ChannelController],
  providers: [ChannelService, OAuthService, ChannelRepository],
  exports: [ChannelService],
})
export class ChannelModule {}
