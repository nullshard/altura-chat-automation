import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AgentController } from './agent.controller';
import { AgentService } from './agent.service';
import { HttpModule } from '@nestjs/axios';
import { DrizzleModule } from '../drizzle/drizzle.module';
import { AuthModule } from '../auth/auth.module';
import { AgentRepository } from './agent.repository';

@Module({
  imports: [HttpModule, ConfigModule, DrizzleModule, AuthModule],
  controllers: [AgentController],
  providers: [AgentService, AgentRepository],
})
export class AgentModule {}
