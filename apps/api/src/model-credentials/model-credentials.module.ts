import { Module } from '@nestjs/common';
import { ModelCredentialsController } from './model-credentials.controller';
import { ModelCredentialsService } from './model-credentials.service';
import { ModelCredentialsRepository } from './model-credentials.repository';
import { DrizzleModule } from '../drizzle/drizzle.module';
import { SecurityModule } from '../security/security.module';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [DrizzleModule, SecurityModule, AuthModule],
  controllers: [ModelCredentialsController],
  providers: [ModelCredentialsService, ModelCredentialsRepository],
  exports: [ModelCredentialsService],
})
export class ModelCredentialsModule {}
