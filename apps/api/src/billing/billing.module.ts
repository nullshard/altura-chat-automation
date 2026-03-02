import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { BillingService } from './billing.service';
import { StripeService } from './stripe.service';
import { BillingController } from './billing.controller';
import { DrizzleModule } from '../drizzle/drizzle.module';
import { AuthModule } from '../auth/auth.module';
import { UsageLimitGuard } from './guards/usage-limit.guard';
import { BillingRepository } from './billing.repository';

@Module({
  imports: [DrizzleModule, AuthModule, ConfigModule],
  controllers: [BillingController],
  providers: [BillingService, StripeService, UsageLimitGuard, BillingRepository],
  exports: [BillingService, StripeService, UsageLimitGuard],
})
export class BillingModule {}
