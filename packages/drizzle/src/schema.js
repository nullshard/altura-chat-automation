'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.sessionRelations =
  exports.auditLogRelations =
  exports.organizationMemberRelations =
  exports.userRelations =
  exports.organizationRelations =
  exports.invoice =
  exports.paymentMethod =
  exports.moduleSettings =
  exports.securitySettings =
  exports.organizationSettings =
  exports.auditLog =
  exports.oAuthState =
  exports.agentTool =
  exports.tool =
  exports.agentChannel =
  exports.agentDataSource =
  exports.agentConfig =
  exports.channel =
  exports.dataSource =
  exports.agentExecution =
  exports.otp =
  exports.session =
  exports.organizationMember =
  exports.user =
  exports.organization =
  exports.InvoiceStatus =
  exports.ResourceType =
  exports.ActionType =
  exports.AgentType =
  exports.DataSourceType =
  exports.ExecutionStatus =
  exports.Role =
  exports.SubscriptionStatus =
  exports.Plan =
  exports.invoiceStatusEnum =
  exports.resourceTypeEnum =
  exports.actionTypeEnum =
  exports.toolTypeEnum =
  exports.agentTypeEnum =
  exports.channelStatusEnum =
  exports.channelTypeEnum =
  exports.dataSourceTypeEnum =
  exports.executionStatusEnum =
  exports.otpTypeEnum =
  exports.roleEnum =
  exports.subscriptionStatusEnum =
  exports.planEnum =
    void 0;
const pg_core_1 = require('drizzle-orm/pg-core');
const drizzle_orm_1 = require('drizzle-orm');
exports.planEnum = (0, pg_core_1.pgEnum)('Plan', ['FREE', 'BASIC', 'PREMIUM', 'ENTERPRISE']);
exports.subscriptionStatusEnum = (0, pg_core_1.pgEnum)('SubscriptionStatus', [
  'ACTIVE',
  'TRIALING',
  'PAST_DUE',
  'CANCELED',
  'INCOMPLETE',
  'INCOMPLETE_EXPIRED',
  'INACTIVE',
]);
exports.roleEnum = (0, pg_core_1.pgEnum)('Role', ['ADMIN', 'EDITOR', 'VIEWER']);
exports.otpTypeEnum = (0, pg_core_1.pgEnum)('OtpType', ['REGISTRATION', 'FORGOT_PASSWORD']);
exports.executionStatusEnum = (0, pg_core_1.pgEnum)('ExecutionStatus', [
  'PENDING',
  'RUNNING',
  'SUCCESS',
  'ERROR',
  'CANCELLED',
]);
exports.dataSourceTypeEnum = (0, pg_core_1.pgEnum)('DataSourceType', [
  'POSTGRES',
  'MONGODB',
  'GOOGLE_SHEETS',
  'HTTP_API',
  'CSV',
  'EXCEL_ONLINE',
  'WEBHOOK',
]);
exports.channelTypeEnum = (0, pg_core_1.pgEnum)('ChannelType', [
  'WHATSAPP',
  'EMAIL',
  'INSTAGRAM',
  'FACEBOOK_MESSENGER',
  'WEBHOOK',
]);
exports.channelStatusEnum = (0, pg_core_1.pgEnum)('ChannelStatus', ['ACTIVE', 'INACTIVE', 'ERROR']);
exports.agentTypeEnum = (0, pg_core_1.pgEnum)('AgentType', ['SALES', 'SUPPORT', 'CODE_ASSISTANT']);
exports.toolTypeEnum = (0, pg_core_1.pgEnum)('ToolType', [
  'CALCULATOR',
  'WEB_SEARCH',
  'CODE_INTERPRETER',
  'CUSTOM_API',
]);
exports.actionTypeEnum = (0, pg_core_1.pgEnum)('ActionType', [
  'CREATE',
  'UPDATE',
  'DELETE',
  'EXECUTE',
  'LOGIN',
  'LOGOUT',
]);
exports.resourceTypeEnum = (0, pg_core_1.pgEnum)('ResourceType', [
  'AGENT',
  'DATASOURCE',
  'CHANNEL',
  'EXECUTION',
  'USER',
  'ORGANIZATION',
]);
exports.invoiceStatusEnum = (0, pg_core_1.pgEnum)('InvoiceStatus', [
  'DRAFT',
  'OPEN',
  'PAID',
  'VOID',
  'UNCOLLECTIBLE',
]);
exports.Plan = {
  FREE: 'FREE',
  BASIC: 'BASIC',
  PREMIUM: 'PREMIUM',
  ENTERPRISE: 'ENTERPRISE',
};
exports.SubscriptionStatus = {
  ACTIVE: 'ACTIVE',
  TRIALING: 'TRIALING',
  PAST_DUE: 'PAST_DUE',
  CANCELED: 'CANCELED',
  INCOMPLETE: 'INCOMPLETE',
  INCOMPLETE_EXPIRED: 'INCOMPLETE_EXPIRED',
  INACTIVE: 'INACTIVE',
};
exports.Role = {
  ADMIN: 'ADMIN',
  EDITOR: 'EDITOR',
  VIEWER: 'VIEWER',
};
exports.ExecutionStatus = {
  PENDING: 'PENDING',
  RUNNING: 'RUNNING',
  SUCCESS: 'SUCCESS',
  ERROR: 'ERROR',
  CANCELLED: 'CANCELLED',
};
exports.DataSourceType = {
  POSTGRES: 'POSTGRES',
  MONGODB: 'MONGODB',
  GOOGLE_SHEETS: 'GOOGLE_SHEETS',
  HTTP_API: 'HTTP_API',
  CSV: 'CSV',
  EXCEL_ONLINE: 'EXCEL_ONLINE',
  WEBHOOK: 'WEBHOOK',
};
exports.AgentType = {
  SALES: 'SALES',
  SUPPORT: 'SUPPORT',
  CODE_ASSISTANT: 'CODE_ASSISTANT',
};
exports.ActionType = {
  CREATE: 'CREATE',
  UPDATE: 'UPDATE',
  DELETE: 'DELETE',
  EXECUTE: 'EXECUTE',
  LOGIN: 'LOGIN',
  LOGOUT: 'LOGOUT',
};
exports.ResourceType = {
  AGENT: 'AGENT',
  DATASOURCE: 'DATASOURCE',
  CHANNEL: 'CHANNEL',
  EXECUTION: 'EXECUTION',
  USER: 'USER',
  ORGANIZATION: 'ORGANIZATION',
};
exports.InvoiceStatus = {
  DRAFT: 'DRAFT',
  OPEN: 'OPEN',
  PAID: 'PAID',
  VOID: 'VOID',
  UNCOLLECTIBLE: 'UNCOLLECTIBLE',
};
exports.organization = (0, pg_core_1.pgTable)(
  'Organization',
  {
    id: (0, pg_core_1.text)('id')
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    name: (0, pg_core_1.text)('name').notNull(),
    createdAt: (0, pg_core_1.timestamp)('createdAt', { withTimezone: true, mode: 'date' })
      .defaultNow()
      .notNull(),
    plan: (0, exports.planEnum)('plan').default('FREE').notNull(),
    stripeCustomerId: (0, pg_core_1.text)('stripeCustomerId'),
    stripeSubscriptionId: (0, pg_core_1.text)('stripeSubscriptionId'),
    subscriptionStatus: (0, exports.subscriptionStatusEnum)('subscriptionStatus')
      .default('INACTIVE')
      .notNull(),
    currentPeriodStart: (0, pg_core_1.timestamp)('currentPeriodStart', {
      withTimezone: true,
      mode: 'date',
    }),
    currentPeriodEnd: (0, pg_core_1.timestamp)('currentPeriodEnd', {
      withTimezone: true,
      mode: 'date',
    }),
    cancelAtPeriodEnd: (0, pg_core_1.boolean)('cancelAtPeriodEnd').default(false).notNull(),
    trialEnd: (0, pg_core_1.timestamp)('trialEnd', { withTimezone: true, mode: 'date' }),
  },
  (t) => [
    (0, pg_core_1.uniqueIndex)('Organization_stripeCustomerId_key').on(t.stripeCustomerId),
    (0, pg_core_1.uniqueIndex)('Organization_stripeSubscriptionId_key').on(t.stripeSubscriptionId),
    (0, pg_core_1.index)('Organization_stripeCustomerId_idx').on(t.stripeCustomerId),
    (0, pg_core_1.index)('Organization_subscriptionStatus_idx').on(t.subscriptionStatus),
  ]
);
exports.user = (0, pg_core_1.pgTable)(
  'User',
  {
    id: (0, pg_core_1.text)('id')
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    email: (0, pg_core_1.text)('email').notNull().unique(),
    name: (0, pg_core_1.text)('name'),
    isActive: (0, pg_core_1.boolean)('isActive').default(true).notNull(),
    deactivatedAt: (0, pg_core_1.timestamp)('deactivatedAt', { withTimezone: true, mode: 'date' }),
    createdAt: (0, pg_core_1.timestamp)('createdAt', { withTimezone: true, mode: 'date' })
      .defaultNow()
      .notNull(),
  },
  (t) => [(0, pg_core_1.index)('User_isActive_idx').on(t.isActive)]
);
exports.organizationMember = (0, pg_core_1.pgTable)(
  'OrganizationMember',
  {
    userId: (0, pg_core_1.text)('userId')
      .notNull()
      .references(() => exports.user.id, { onDelete: 'cascade' }),
    organizationId: (0, pg_core_1.text)('organizationId')
      .notNull()
      .references(() => exports.organization.id, { onDelete: 'cascade' }),
    role: (0, exports.roleEnum)('role').default('VIEWER').notNull(),
    assignedAt: (0, pg_core_1.timestamp)('assignedAt', { withTimezone: true, mode: 'date' })
      .defaultNow()
      .notNull(),
  },
  (t) => [(0, pg_core_1.primaryKey)({ columns: [t.userId, t.organizationId] })]
);
exports.session = (0, pg_core_1.pgTable)('Session', {
  id: (0, pg_core_1.text)('id')
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  userId: (0, pg_core_1.text)('userId')
    .notNull()
    .references(() => exports.user.id, { onDelete: 'cascade' }),
  refreshToken: (0, pg_core_1.text)('refreshToken').notNull().unique(),
  expiresAt: (0, pg_core_1.timestamp)('expiresAt', { withTimezone: true, mode: 'date' }).notNull(),
  revokedAt: (0, pg_core_1.timestamp)('revokedAt', { withTimezone: true, mode: 'date' }),
  userAgent: (0, pg_core_1.text)('userAgent'),
  ipAddress: (0, pg_core_1.text)('ipAddress'),
  createdAt: (0, pg_core_1.timestamp)('createdAt', { withTimezone: true, mode: 'date' })
    .defaultNow()
    .notNull(),
});
exports.otp = (0, pg_core_1.pgTable)(
  'Otp',
  {
    id: (0, pg_core_1.text)('id')
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    email: (0, pg_core_1.text)('email').notNull(),
    otpHash: (0, pg_core_1.text)('otpHash').notNull(),
    type: (0, exports.otpTypeEnum)('type').notNull(),
    expiresAt: (0, pg_core_1.timestamp)('expiresAt', {
      withTimezone: true,
      mode: 'date',
    }).notNull(),
    createdAt: (0, pg_core_1.timestamp)('createdAt', { withTimezone: true, mode: 'date' })
      .defaultNow()
      .notNull(),
  },
  (t) => [
    (0, pg_core_1.uniqueIndex)('Otp_email_type_key').on(t.email, t.type),
    (0, pg_core_1.index)('Otp_email_type_idx').on(t.email, t.type),
  ]
);
exports.agentExecution = (0, pg_core_1.pgTable)(
  'AgentExecution',
  {
    id: (0, pg_core_1.text)('id')
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    userId: (0, pg_core_1.text)('userId')
      .notNull()
      .references(() => exports.user.id, { onDelete: 'cascade' }),
    organizationId: (0, pg_core_1.text)('organizationId')
      .notNull()
      .references(() => exports.organization.id, { onDelete: 'cascade' }),
    agentType: (0, pg_core_1.text)('agentType').notNull(),
    agentConfigId: (0, pg_core_1.text)('agentConfigId'),
    status: (0, exports.executionStatusEnum)('status').default('PENDING').notNull(),
    input: (0, pg_core_1.text)('input').notNull(),
    output: (0, pg_core_1.text)('output'),
    error: (0, pg_core_1.text)('error'),
    createdAt: (0, pg_core_1.timestamp)('createdAt', { withTimezone: true, mode: 'date' })
      .defaultNow()
      .notNull(),
    startedAt: (0, pg_core_1.timestamp)('startedAt', { withTimezone: true, mode: 'date' }),
    completedAt: (0, pg_core_1.timestamp)('completedAt', { withTimezone: true, mode: 'date' }),
  },
  (t) => [
    (0, pg_core_1.index)('AgentExecution_organizationId_idx').on(t.organizationId),
    (0, pg_core_1.index)('AgentExecution_userId_idx').on(t.userId),
    (0, pg_core_1.index)('AgentExecution_agentType_idx').on(t.agentType),
    (0, pg_core_1.index)('AgentExecution_status_idx').on(t.status),
    (0, pg_core_1.index)('AgentExecution_organizationId_createdAt_idx').on(
      t.organizationId,
      t.createdAt
    ),
  ]
);
exports.dataSource = (0, pg_core_1.pgTable)(
  'DataSource',
  {
    id: (0, pg_core_1.text)('id')
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    organizationId: (0, pg_core_1.text)('organizationId')
      .notNull()
      .references(() => exports.organization.id, { onDelete: 'cascade' }),
    name: (0, pg_core_1.text)('name').notNull(),
    type: (0, exports.dataSourceTypeEnum)('type').notNull(),
    encryptedConfig: (0, pg_core_1.text)('encryptedConfig').notNull(),
    fileStoragePath: (0, pg_core_1.text)('fileStoragePath'),
    isActive: (0, pg_core_1.boolean)('isActive').default(true).notNull(),
    createdAt: (0, pg_core_1.timestamp)('createdAt', { withTimezone: true, mode: 'date' })
      .defaultNow()
      .notNull(),
    updatedAt: (0, pg_core_1.timestamp)('updatedAt', {
      withTimezone: true,
      mode: 'date',
    }).notNull(),
  },
  (t) => [(0, pg_core_1.index)('DataSource_organizationId_idx').on(t.organizationId)]
);
exports.channel = (0, pg_core_1.pgTable)(
  'Channel',
  {
    id: (0, pg_core_1.text)('id')
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    organizationId: (0, pg_core_1.text)('organizationId')
      .notNull()
      .references(() => exports.organization.id, { onDelete: 'cascade' }),
    name: (0, pg_core_1.text)('name').notNull(),
    type: (0, exports.channelTypeEnum)('type').notNull(),
    encryptedConfig: (0, pg_core_1.text)('encryptedConfig').notNull(),
    isActive: (0, pg_core_1.boolean)('isActive').default(true).notNull(),
    status: (0, exports.channelStatusEnum)('status').default('INACTIVE').notNull(),
    lastTestedAt: (0, pg_core_1.timestamp)('lastTestedAt', { withTimezone: true, mode: 'date' }),
    errorMessage: (0, pg_core_1.text)('errorMessage'),
    createdAt: (0, pg_core_1.timestamp)('createdAt', { withTimezone: true, mode: 'date' })
      .defaultNow()
      .notNull(),
    updatedAt: (0, pg_core_1.timestamp)('updatedAt', {
      withTimezone: true,
      mode: 'date',
    }).notNull(),
  },
  (t) => [(0, pg_core_1.index)('Channel_organizationId_idx').on(t.organizationId)]
);
exports.agentConfig = (0, pg_core_1.pgTable)(
  'AgentConfig',
  {
    id: (0, pg_core_1.text)('id')
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    organizationId: (0, pg_core_1.text)('organizationId')
      .notNull()
      .references(() => exports.organization.id, { onDelete: 'cascade' }),
    agentType: (0, exports.agentTypeEnum)('agentType').notNull(),
    name: (0, pg_core_1.text)('name').notNull(),
    description: (0, pg_core_1.text)('description'),
    prompt: (0, pg_core_1.text)('prompt'),
    isActive: (0, pg_core_1.boolean)('isActive').default(true).notNull(),
    createdAt: (0, pg_core_1.timestamp)('createdAt', { withTimezone: true, mode: 'date' })
      .defaultNow()
      .notNull(),
    updatedAt: (0, pg_core_1.timestamp)('updatedAt', {
      withTimezone: true,
      mode: 'date',
    }).notNull(),
  },
  (t) => [
    (0, pg_core_1.uniqueIndex)('AgentConfig_organizationId_agentType_key').on(
      t.organizationId,
      t.agentType
    ),
    (0, pg_core_1.index)('AgentConfig_organizationId_idx').on(t.organizationId),
  ]
);
exports.agentDataSource = (0, pg_core_1.pgTable)(
  'AgentDataSource',
  {
    id: (0, pg_core_1.text)('id')
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    agentConfigId: (0, pg_core_1.text)('agentConfigId')
      .notNull()
      .references(() => exports.agentConfig.id, { onDelete: 'cascade' }),
    dataSourceId: (0, pg_core_1.text)('dataSourceId')
      .notNull()
      .references(() => exports.dataSource.id, { onDelete: 'cascade' }),
  },
  (t) => [
    (0, pg_core_1.uniqueIndex)('AgentDataSource_agentConfigId_dataSourceId_key').on(
      t.agentConfigId,
      t.dataSourceId
    ),
  ]
);
exports.agentChannel = (0, pg_core_1.pgTable)(
  'AgentChannel',
  {
    id: (0, pg_core_1.text)('id')
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    agentConfigId: (0, pg_core_1.text)('agentConfigId')
      .notNull()
      .references(() => exports.agentConfig.id, { onDelete: 'cascade' }),
    channelId: (0, pg_core_1.text)('channelId')
      .notNull()
      .references(() => exports.channel.id, { onDelete: 'cascade' }),
  },
  (t) => [
    (0, pg_core_1.uniqueIndex)('AgentChannel_agentConfigId_channelId_key').on(
      t.agentConfigId,
      t.channelId
    ),
  ]
);
exports.tool = (0, pg_core_1.pgTable)(
  'Tool',
  {
    id: (0, pg_core_1.text)('id')
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    organizationId: (0, pg_core_1.text)('organizationId')
      .notNull()
      .references(() => exports.organization.id, { onDelete: 'cascade' }),
    name: (0, pg_core_1.text)('name').notNull(),
    type: (0, exports.toolTypeEnum)('type').notNull(),
    encryptedConfig: (0, pg_core_1.text)('encryptedConfig').notNull(),
    isActive: (0, pg_core_1.boolean)('isActive').default(true).notNull(),
    createdAt: (0, pg_core_1.timestamp)('createdAt', { withTimezone: true, mode: 'date' })
      .defaultNow()
      .notNull(),
    updatedAt: (0, pg_core_1.timestamp)('updatedAt', {
      withTimezone: true,
      mode: 'date',
    }).notNull(),
  },
  (t) => [(0, pg_core_1.index)('Tool_organizationId_idx').on(t.organizationId)]
);
exports.agentTool = (0, pg_core_1.pgTable)(
  'AgentTool',
  {
    id: (0, pg_core_1.text)('id')
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    agentConfigId: (0, pg_core_1.text)('agentConfigId')
      .notNull()
      .references(() => exports.agentConfig.id, { onDelete: 'cascade' }),
    toolId: (0, pg_core_1.text)('toolId')
      .notNull()
      .references(() => exports.tool.id, { onDelete: 'cascade' }),
  },
  (t) => [
    (0, pg_core_1.uniqueIndex)('AgentTool_agentConfigId_toolId_key').on(t.agentConfigId, t.toolId),
  ]
);
exports.oAuthState = (0, pg_core_1.pgTable)(
  'OAuthState',
  {
    id: (0, pg_core_1.text)('id')
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    state: (0, pg_core_1.text)('state').notNull().unique(),
    provider: (0, pg_core_1.text)('provider').notNull(),
    organizationId: (0, pg_core_1.text)('organizationId').notNull(),
    expiresAt: (0, pg_core_1.timestamp)('expiresAt', {
      withTimezone: true,
      mode: 'date',
    }).notNull(),
    createdAt: (0, pg_core_1.timestamp)('createdAt', { withTimezone: true, mode: 'date' })
      .defaultNow()
      .notNull(),
  },
  (t) => [(0, pg_core_1.index)('OAuthState_state_expiresAt_idx').on(t.state, t.expiresAt)]
);
exports.auditLog = (0, pg_core_1.pgTable)(
  'AuditLog',
  {
    id: (0, pg_core_1.text)('id')
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    organizationId: (0, pg_core_1.text)('organizationId')
      .notNull()
      .references(() => exports.organization.id, { onDelete: 'cascade' }),
    userId: (0, pg_core_1.text)('userId')
      .notNull()
      .references(() => exports.user.id, { onDelete: 'cascade' }),
    action: (0, exports.actionTypeEnum)('action').notNull(),
    resourceType: (0, exports.resourceTypeEnum)('resourceType').notNull(),
    resourceId: (0, pg_core_1.text)('resourceId'),
    metadata: (0, pg_core_1.text)('metadata'),
    ipAddress: (0, pg_core_1.text)('ipAddress'),
    userAgent: (0, pg_core_1.text)('userAgent'),
    createdAt: (0, pg_core_1.timestamp)('createdAt', { withTimezone: true, mode: 'date' })
      .defaultNow()
      .notNull(),
  },
  (t) => [
    (0, pg_core_1.index)('AuditLog_organizationId_idx').on(t.organizationId),
    (0, pg_core_1.index)('AuditLog_userId_idx').on(t.userId),
    (0, pg_core_1.index)('AuditLog_action_idx').on(t.action),
    (0, pg_core_1.index)('AuditLog_resourceType_idx').on(t.resourceType),
    (0, pg_core_1.index)('AuditLog_createdAt_idx').on(t.createdAt),
    (0, pg_core_1.index)('AuditLog_organizationId_createdAt_idx').on(t.organizationId, t.createdAt),
  ]
);
exports.organizationSettings = (0, pg_core_1.pgTable)('OrganizationSettings', {
  id: (0, pg_core_1.text)('id')
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  organizationId: (0, pg_core_1.text)('organizationId')
    .notNull()
    .unique()
    .references(() => exports.organization.id, { onDelete: 'cascade' }),
  name: (0, pg_core_1.text)('name').notNull(),
  metadata: (0, pg_core_1.text)('metadata'),
  timezone: (0, pg_core_1.text)('timezone').default('UTC').notNull(),
  locale: (0, pg_core_1.text)('locale').default('en-US').notNull(),
  createdAt: (0, pg_core_1.timestamp)('createdAt', { withTimezone: true, mode: 'date' })
    .defaultNow()
    .notNull(),
  updatedAt: (0, pg_core_1.timestamp)('updatedAt', { withTimezone: true, mode: 'date' }).notNull(),
});
exports.securitySettings = (0, pg_core_1.pgTable)('SecuritySettings', {
  id: (0, pg_core_1.text)('id')
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  organizationId: (0, pg_core_1.text)('organizationId')
    .notNull()
    .unique()
    .references(() => exports.organization.id, { onDelete: 'cascade' }),
  sessionTimeout: (0, pg_core_1.integer)('sessionTimeout').default(900).notNull(),
  passwordMinLength: (0, pg_core_1.integer)('passwordMinLength').default(8).notNull(),
  requireMFA: (0, pg_core_1.boolean)('requireMFA').default(false).notNull(),
  allowedIPs: (0, pg_core_1.text)('allowedIPs'),
  createdAt: (0, pg_core_1.timestamp)('createdAt', { withTimezone: true, mode: 'date' })
    .defaultNow()
    .notNull(),
  updatedAt: (0, pg_core_1.timestamp)('updatedAt', { withTimezone: true, mode: 'date' }).notNull(),
});
exports.moduleSettings = (0, pg_core_1.pgTable)('ModuleSettings', {
  id: (0, pg_core_1.text)('id')
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  organizationId: (0, pg_core_1.text)('organizationId')
    .notNull()
    .unique()
    .references(() => exports.organization.id, { onDelete: 'cascade' }),
  agentsEnabled: (0, pg_core_1.boolean)('agentsEnabled').default(true).notNull(),
  channelsEnabled: (0, pg_core_1.boolean)('channelsEnabled').default(true).notNull(),
  dataSourcesEnabled: (0, pg_core_1.boolean)('dataSourcesEnabled').default(true).notNull(),
  analyticsEnabled: (0, pg_core_1.boolean)('analyticsEnabled').default(true).notNull(),
  createdAt: (0, pg_core_1.timestamp)('createdAt', { withTimezone: true, mode: 'date' })
    .defaultNow()
    .notNull(),
  updatedAt: (0, pg_core_1.timestamp)('updatedAt', { withTimezone: true, mode: 'date' }).notNull(),
});
exports.paymentMethod = (0, pg_core_1.pgTable)(
  'PaymentMethod',
  {
    id: (0, pg_core_1.text)('id')
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    organizationId: (0, pg_core_1.text)('organizationId')
      .notNull()
      .references(() => exports.organization.id, { onDelete: 'cascade' }),
    stripePaymentMethodId: (0, pg_core_1.text)('stripePaymentMethodId').notNull().unique(),
    type: (0, pg_core_1.text)('type').notNull(),
    last4: (0, pg_core_1.text)('last4').notNull(),
    brand: (0, pg_core_1.text)('brand').notNull(),
    expMonth: (0, pg_core_1.integer)('expMonth').notNull(),
    expYear: (0, pg_core_1.integer)('expYear').notNull(),
    isDefault: (0, pg_core_1.boolean)('isDefault').default(false).notNull(),
    createdAt: (0, pg_core_1.timestamp)('createdAt', { withTimezone: true, mode: 'date' })
      .defaultNow()
      .notNull(),
    updatedAt: (0, pg_core_1.timestamp)('updatedAt', {
      withTimezone: true,
      mode: 'date',
    }).notNull(),
  },
  (t) => [
    (0, pg_core_1.index)('PaymentMethod_organizationId_idx').on(t.organizationId),
    (0, pg_core_1.index)('PaymentMethod_stripePaymentMethodId_idx').on(t.stripePaymentMethodId),
  ]
);
exports.invoice = (0, pg_core_1.pgTable)(
  'Invoice',
  {
    id: (0, pg_core_1.text)('id')
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    organizationId: (0, pg_core_1.text)('organizationId')
      .notNull()
      .references(() => exports.organization.id, { onDelete: 'cascade' }),
    stripeInvoiceId: (0, pg_core_1.text)('stripeInvoiceId').notNull().unique(),
    number: (0, pg_core_1.text)('number'),
    status: (0, exports.invoiceStatusEnum)('status').notNull(),
    amountDue: (0, pg_core_1.integer)('amountDue').notNull(),
    amountPaid: (0, pg_core_1.integer)('amountPaid').notNull(),
    currency: (0, pg_core_1.text)('currency').default('usd').notNull(),
    created: (0, pg_core_1.timestamp)('created', { withTimezone: true, mode: 'date' }).notNull(),
    dueDate: (0, pg_core_1.timestamp)('dueDate', { withTimezone: true, mode: 'date' }),
    pdfUrl: (0, pg_core_1.text)('pdfUrl'),
    hostedInvoiceUrl: (0, pg_core_1.text)('hostedInvoiceUrl'),
    createdAt: (0, pg_core_1.timestamp)('createdAt', { withTimezone: true, mode: 'date' })
      .defaultNow()
      .notNull(),
    updatedAt: (0, pg_core_1.timestamp)('updatedAt', {
      withTimezone: true,
      mode: 'date',
    }).notNull(),
  },
  (t) => [
    (0, pg_core_1.index)('Invoice_organizationId_idx').on(t.organizationId),
    (0, pg_core_1.index)('Invoice_stripeInvoiceId_idx').on(t.stripeInvoiceId),
    (0, pg_core_1.index)('Invoice_status_idx').on(t.status),
    (0, pg_core_1.index)('Invoice_created_idx').on(t.created),
  ]
);
exports.organizationRelations = (0, drizzle_orm_1.relations)(exports.organization, ({ many }) => ({
  members: many(exports.organizationMember),
}));
exports.userRelations = (0, drizzle_orm_1.relations)(exports.user, ({ many }) => ({
  organizations: many(exports.organizationMember),
  auditLogs: many(exports.auditLog),
}));
exports.organizationMemberRelations = (0, drizzle_orm_1.relations)(
  exports.organizationMember,
  ({ one }) => ({
    organization: one(exports.organization),
    user: one(exports.user),
  })
);
exports.auditLogRelations = (0, drizzle_orm_1.relations)(exports.auditLog, ({ one }) => ({
  user: one(exports.user),
}));
exports.sessionRelations = (0, drizzle_orm_1.relations)(exports.session, ({ one }) => ({
  user: one(exports.user),
}));
//# sourceMappingURL=schema.js.map
