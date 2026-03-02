import { Module } from '@nestjs/common';
import { AgentConfigService } from './agent-config.service';
import { AgentConfigController } from './agent-config.controller';
import { DrizzleModule } from '../drizzle/drizzle.module';
import { AuthModule } from '../auth/auth.module';
import { AgentConfigRepository } from './agent-config.repository';

@Module({
  imports: [DrizzleModule, AuthModule],
  controllers: [AgentConfigController],
  providers: [AgentConfigService, AgentConfigRepository],
  exports: [AgentConfigService],
})
export class AgentConfigModule {}
