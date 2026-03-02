import { Module } from '@nestjs/common';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { AppController } from './app.controller';

import { DrizzleModule } from './drizzle/drizzle.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { OrganizationModule } from './organization/organization.module';
import { AgentModule } from './agent/agent.module';
import { SecurityModule } from './security/security.module';
import { AnalyticsModule } from './analytics/analytics.module';
import { DatasourceModule } from './datasource/datasource.module';
import { ChannelModule } from './channel/channel.module';
import { AgentConfigModule } from './agent-config/agent-config.module';
import { AuditLogsModule } from './audit-logs/audit-logs.module';
import { AuditLogInterceptor } from './audit-logs/audit-log.interceptor';
import { RolesModule } from './roles/roles.module';
import { SystemModule } from './system/system.module';
import { BillingModule } from './billing/billing.module';
import { WebhooksModule } from './webhooks/webhooks.module';
import { ModelCredentialsModule } from './model-credentials/model-credentials.module';

@Module({
  imports: [
    DrizzleModule,
    UsersModule,
    AuthModule,
    OrganizationModule,
    AgentModule,
    SecurityModule,
    AnalyticsModule,
    DatasourceModule,
    ChannelModule,
    AgentConfigModule,
    AuditLogsModule,
    RolesModule,
    SystemModule,
    BillingModule,
    WebhooksModule,
    ModelCredentialsModule,
  ],
  controllers: [AppController],
  providers: [
    {
      provide: APP_INTERCEPTOR,
      useClass: AuditLogInterceptor,
    },
  ],
})
export class AppModule {}
