import { Module } from '@nestjs/common';
import { WebhooksService } from './webhooks.service';
import { WebhooksController } from './webhooks.controller';
import { DrizzleModule } from '../drizzle/drizzle.module';
import { BillingModule } from '../billing/billing.module';
import { WebhooksRepository } from './webhooks.repository';

@Module({
  imports: [DrizzleModule, BillingModule],
  controllers: [WebhooksController],
  providers: [WebhooksService, WebhooksRepository],
  exports: [WebhooksService],
})
export class WebhooksModule {}
