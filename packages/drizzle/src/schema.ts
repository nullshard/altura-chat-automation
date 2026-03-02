import {
  pgTable,
  text,
  timestamp,
  boolean,
  integer,
  uniqueIndex,
  index,
  pgEnum,
  primaryKey,
} from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// ============ Enums (match Prisma) ============
export const planEnum = pgEnum('Plan', ['FREE', 'BASIC', 'PREMIUM', 'ENTERPRISE']);
export const subscriptionStatusEnum = pgEnum('SubscriptionStatus', [
  'ACTIVE',
  'TRIALING',
  'PAST_DUE',
  'CANCELED',
  'INCOMPLETE',
  'INCOMPLETE_EXPIRED',
  'INACTIVE',
]);
export const roleEnum = pgEnum('Role', ['ADMIN', 'EDITOR', 'VIEWER']);
export const otpTypeEnum = pgEnum('OtpType', ['REGISTRATION', 'FORGOT_PASSWORD']);
export const executionStatusEnum = pgEnum('ExecutionStatus', [
  'PENDING',
  'RUNNING',
  'SUCCESS',
  'ERROR',
  'CANCELLED',
]);
export const dataSourceTypeEnum = pgEnum('DataSourceType', [
  'POSTGRES',
  'MONGODB',
  'GOOGLE_SHEETS',
  'HTTP_API',
  'CSV',
  'EXCEL_ONLINE',
  'WEBHOOK',
]);
export const modelProviderEnum = pgEnum('ModelProvider', ['GEMINI', 'OPENAI']);
export const databaseProviderEnum = pgEnum('DatabaseProvider', ['POSTGRES', 'MONGODB']);
export const channelTypeEnum = pgEnum('ChannelType', [
  'WHATSAPP',
  'EMAIL',
  'INSTAGRAM',
  'FACEBOOK_MESSENGER',
  'WEBHOOK',
]);
export const channelStatusEnum = pgEnum('ChannelStatus', ['ACTIVE', 'INACTIVE', 'ERROR']);
export const agentTypeEnum = pgEnum('AgentType', ['SALES', 'SUPPORT', 'CODE_ASSISTANT']);
export const toolTypeEnum = pgEnum('ToolType', [
  'CALCULATOR',
  'WEB_SEARCH',
  'CODE_INTERPRETER',
  'CUSTOM_API',
]);
export const actionTypeEnum = pgEnum('ActionType', [
  'CREATE',
  'UPDATE',
  'DELETE',
  'EXECUTE',
  'LOGIN',
  'LOGOUT',
]);
export const resourceTypeEnum = pgEnum('ResourceType', [
  'AGENT',
  'DATASOURCE',
  'CHANNEL',
  'EXECUTION',
  'USER',
  'ORGANIZATION',
]);
export const invoiceStatusEnum = pgEnum('InvoiceStatus', [
  'DRAFT',
  'OPEN',
  'PAID',
  'VOID',
  'UNCOLLECTIBLE',
]);

// Re-export enum value types for use in app code (replacing @prisma/client enums)
export type Plan = (typeof planEnum.enumValues)[number];
export const Plan = {
  FREE: 'FREE',
  BASIC: 'BASIC',
  PREMIUM: 'PREMIUM',
  ENTERPRISE: 'ENTERPRISE',
} as const satisfies Record<string, Plan>;
export type SubscriptionStatus = (typeof subscriptionStatusEnum.enumValues)[number];
export const SubscriptionStatus = {
  ACTIVE: 'ACTIVE',
  TRIALING: 'TRIALING',
  PAST_DUE: 'PAST_DUE',
  CANCELED: 'CANCELED',
  INCOMPLETE: 'INCOMPLETE',
  INCOMPLETE_EXPIRED: 'INCOMPLETE_EXPIRED',
  INACTIVE: 'INACTIVE',
} as const satisfies Record<string, SubscriptionStatus>;
export type Role = (typeof roleEnum.enumValues)[number];
/** Role enum object for Role.ADMIN, Role.EDITOR, Role.VIEWER */
export const Role = {
  ADMIN: 'ADMIN',
  EDITOR: 'EDITOR',
  VIEWER: 'VIEWER',
} as const satisfies Record<string, Role>;
export type OtpType = (typeof otpTypeEnum.enumValues)[number];
export type ExecutionStatus = (typeof executionStatusEnum.enumValues)[number];
export const ExecutionStatus = {
  PENDING: 'PENDING',
  RUNNING: 'RUNNING',
  SUCCESS: 'SUCCESS',
  ERROR: 'ERROR',
  CANCELLED: 'CANCELLED',
} as const satisfies Record<string, ExecutionStatus>;
export type DataSourceType = (typeof dataSourceTypeEnum.enumValues)[number];
export const DataSourceType = {
  POSTGRES: 'POSTGRES',
  MONGODB: 'MONGODB',
  GOOGLE_SHEETS: 'GOOGLE_SHEETS',
  HTTP_API: 'HTTP_API',
  CSV: 'CSV',
  EXCEL_ONLINE: 'EXCEL_ONLINE',
  WEBHOOK: 'WEBHOOK',
} as const satisfies Record<string, DataSourceType>;
export type ModelProvider = (typeof modelProviderEnum.enumValues)[number];
export const ModelProvider = {
  GEMINI: 'GEMINI',
  OPENAI: 'OPENAI',
} as const satisfies Record<string, ModelProvider>;
export type DatabaseProvider = (typeof databaseProviderEnum.enumValues)[number];
export const DatabaseProvider = {
  POSTGRES: 'POSTGRES',
  MONGODB: 'MONGODB',
} as const satisfies Record<string, DatabaseProvider>;
export type ChannelType = (typeof channelTypeEnum.enumValues)[number];
export const ChannelType = {
  WHATSAPP: 'WHATSAPP',
  EMAIL: 'EMAIL',
  INSTAGRAM: 'INSTAGRAM',
  FACEBOOK_MESSENGER: 'FACEBOOK_MESSENGER',
  WEBHOOK: 'WEBHOOK',
} as const satisfies Record<string, ChannelType>;

export type ChannelStatus = (typeof channelStatusEnum.enumValues)[number];
export const ChannelStatus = {
  ACTIVE: 'ACTIVE',
  INACTIVE: 'INACTIVE',
  ERROR: 'ERROR',
} as const satisfies Record<string, ChannelStatus>;
export type AgentType = (typeof agentTypeEnum.enumValues)[number];
export const AgentType = {
  SALES: 'SALES',
  SUPPORT: 'SUPPORT',
  CODE_ASSISTANT: 'CODE_ASSISTANT',
} as const satisfies Record<string, AgentType>;
export type ToolType = (typeof toolTypeEnum.enumValues)[number];
export type ActionType = (typeof actionTypeEnum.enumValues)[number];
export const ActionType = {
  CREATE: 'CREATE',
  UPDATE: 'UPDATE',
  DELETE: 'DELETE',
  EXECUTE: 'EXECUTE',
  LOGIN: 'LOGIN',
  LOGOUT: 'LOGOUT',
} as const satisfies Record<string, ActionType>;
export type ResourceType = (typeof resourceTypeEnum.enumValues)[number];
export const ResourceType = {
  AGENT: 'AGENT',
  DATASOURCE: 'DATASOURCE',
  CHANNEL: 'CHANNEL',
  EXECUTION: 'EXECUTION',
  USER: 'USER',
  ORGANIZATION: 'ORGANIZATION',
} as const satisfies Record<string, ResourceType>;
export type InvoiceStatus = (typeof invoiceStatusEnum.enumValues)[number];
export const InvoiceStatus = {
  DRAFT: 'DRAFT',
  OPEN: 'OPEN',
  PAID: 'PAID',
  VOID: 'VOID',
  UNCOLLECTIBLE: 'UNCOLLECTIBLE',
} as const satisfies Record<string, InvoiceStatus>;

// ============ Tables ============
export const organization = pgTable(
  'Organization',
  {
    id: text('id')
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    name: text('name').notNull(),
    createdAt: timestamp('createdAt', { withTimezone: true, mode: 'date' }).defaultNow().notNull(),
    plan: planEnum('plan').default('FREE').notNull(),
    stripeCustomerId: text('stripeCustomerId'),
    stripeSubscriptionId: text('stripeSubscriptionId'),
    subscriptionStatus: subscriptionStatusEnum('subscriptionStatus').default('INACTIVE').notNull(),
    currentPeriodStart: timestamp('currentPeriodStart', { withTimezone: true, mode: 'date' }),
    currentPeriodEnd: timestamp('currentPeriodEnd', { withTimezone: true, mode: 'date' }),
    cancelAtPeriodEnd: boolean('cancelAtPeriodEnd').default(false).notNull(),
    trialEnd: timestamp('trialEnd', { withTimezone: true, mode: 'date' }),
  },
  (t) => [
    uniqueIndex('Organization_stripeCustomerId_key').on(t.stripeCustomerId),
    uniqueIndex('Organization_stripeSubscriptionId_key').on(t.stripeSubscriptionId),
    index('Organization_stripeCustomerId_idx').on(t.stripeCustomerId),
    index('Organization_subscriptionStatus_idx').on(t.subscriptionStatus),
  ]
);

export const user = pgTable(
  'User',
  {
    // id must match auth.users(id) from Supabase Auth
    // No default function - id comes from Supabase auth.uid()
    id: text('id').primaryKey(),
    email: text('email'), // Optional - can be synced from JWT but kept for convenience
    fullName: text('fullName'), // Renamed from 'name' to 'fullName'
    avatar: text('avatar'), // Avatar URL
    isActive: boolean('isActive').default(true).notNull(),
    deactivatedAt: timestamp('deactivatedAt', { withTimezone: true, mode: 'date' }),
    createdAt: timestamp('createdAt', { withTimezone: true, mode: 'date' }).defaultNow().notNull(),
    updatedAt: timestamp('updatedAt', { withTimezone: true, mode: 'date' })
      .defaultNow()
      .notNull()
      .$onUpdate(() => new Date()),
  },
  (t) => [
    index('User_isActive_idx').on(t.isActive),
    index('User_email_idx').on(t.email), // Index for email lookups
  ]
);

export const organizationMember = pgTable(
  'OrganizationMember',
  {
    userId: text('userId')
      .notNull()
      .references(() => user.id, { onDelete: 'cascade' }),
    organizationId: text('organizationId')
      .notNull()
      .references(() => organization.id, { onDelete: 'cascade' }),
    role: roleEnum('role').default('VIEWER').notNull(),
    assignedAt: timestamp('assignedAt', { withTimezone: true, mode: 'date' })
      .defaultNow()
      .notNull(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.organizationId] })]
);

export const session = pgTable('Session', {
  id: text('id')
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  userId: text('userId')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
  refreshToken: text('refreshToken').notNull().unique(),
  expiresAt: timestamp('expiresAt', { withTimezone: true, mode: 'date' }).notNull(),
  revokedAt: timestamp('revokedAt', { withTimezone: true, mode: 'date' }),
  userAgent: text('userAgent'),
  ipAddress: text('ipAddress'),
  createdAt: timestamp('createdAt', { withTimezone: true, mode: 'date' }).defaultNow().notNull(),
});

export const otp = pgTable(
  'Otp',
  {
    id: text('id')
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    email: text('email').notNull(),
    otpHash: text('otpHash').notNull(),
    type: otpTypeEnum('type').notNull(),
    expiresAt: timestamp('expiresAt', { withTimezone: true, mode: 'date' }).notNull(),
    createdAt: timestamp('createdAt', { withTimezone: true, mode: 'date' }).defaultNow().notNull(),
  },
  (t) => [
    uniqueIndex('Otp_email_type_key').on(t.email, t.type),
    index('Otp_email_type_idx').on(t.email, t.type),
  ]
);

export const agentExecution = pgTable(
  'AgentExecution',
  {
    id: text('id')
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    userId: text('userId')
      .notNull()
      .references(() => user.id, { onDelete: 'cascade' }),
    organizationId: text('organizationId')
      .notNull()
      .references(() => organization.id, { onDelete: 'cascade' }),
    agentType: text('agentType').notNull(),
    agentConfigId: text('agentConfigId'),
    status: executionStatusEnum('status').default('PENDING').notNull(),
    input: text('input').notNull(),
    output: text('output'),
    error: text('error'),
    createdAt: timestamp('createdAt', { withTimezone: true, mode: 'date' }).defaultNow().notNull(),
    startedAt: timestamp('startedAt', { withTimezone: true, mode: 'date' }),
    completedAt: timestamp('completedAt', { withTimezone: true, mode: 'date' }),
  },
  (t) => [
    index('AgentExecution_organizationId_idx').on(t.organizationId),
    index('AgentExecution_userId_idx').on(t.userId),
    index('AgentExecution_agentType_idx').on(t.agentType),
    index('AgentExecution_status_idx').on(t.status),
    index('AgentExecution_organizationId_createdAt_idx').on(t.organizationId, t.createdAt),
  ]
);

export const dataSource = pgTable(
  'DataSource',
  {
    id: text('id')
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    organizationId: text('organizationId')
      .notNull()
      .references(() => organization.id, { onDelete: 'cascade' }),
    name: text('name').notNull(),
    type: dataSourceTypeEnum('type').notNull(),
    encryptedConfig: text('encryptedConfig').notNull(),
    fileStoragePath: text('fileStoragePath'),
    isActive: boolean('isActive').default(true).notNull(),
    createdAt: timestamp('createdAt', { withTimezone: true, mode: 'date' }).defaultNow().notNull(),
    updatedAt: timestamp('updatedAt', { withTimezone: true, mode: 'date' }).notNull(),
  },
  (t) => [index('DataSource_organizationId_idx').on(t.organizationId)]
);

export const modelCredential = pgTable(
  'ModelCredential',
  {
    id: text('id')
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    organizationId: text('organizationId')
      .notNull()
      .references(() => organization.id, { onDelete: 'cascade' }),
    provider: modelProviderEnum('provider').notNull(),
    name: text('name'),
    encryptedConfig: text('encryptedConfig').notNull(),
    isActive: boolean('isActive').default(true).notNull(),
    createdAt: timestamp('createdAt', { withTimezone: true, mode: 'date' }).defaultNow().notNull(),
    updatedAt: timestamp('updatedAt', { withTimezone: true, mode: 'date' }).notNull(),
  },
  (t) => [
    uniqueIndex('ModelCredential_organizationId_provider_key').on(t.organizationId, t.provider),
    index('ModelCredential_organizationId_idx').on(t.organizationId),
  ]
);

export const databaseConfig = pgTable(
  'DatabaseConfig',
  {
    id: text('id')
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    organizationId: text('organizationId')
      .notNull()
      .references(() => organization.id, { onDelete: 'cascade' }),
    provider: databaseProviderEnum('provider').notNull(),
    name: text('name').notNull(),
    encryptedConfig: text('encryptedConfig').notNull(),
    isActive: boolean('isActive').default(true).notNull(),
    createdAt: timestamp('createdAt', { withTimezone: true, mode: 'date' }).defaultNow().notNull(),
    updatedAt: timestamp('updatedAt', { withTimezone: true, mode: 'date' }).notNull(),
  },
  (t) => [
    uniqueIndex('DatabaseConfig_organizationId_name_key').on(t.organizationId, t.name),
    index('DatabaseConfig_organizationId_provider_idx').on(t.organizationId, t.provider),
  ]
);

export const channel = pgTable(
  'Channel',
  {
    id: text('id')
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    organizationId: text('organizationId')
      .notNull()
      .references(() => organization.id, { onDelete: 'cascade' }),
    name: text('name').notNull(),
    type: channelTypeEnum('type').notNull(),
    encryptedConfig: text('encryptedConfig').notNull(),
    isActive: boolean('isActive').default(true).notNull(),
    status: channelStatusEnum('status').default('INACTIVE').notNull(),
    lastTestedAt: timestamp('lastTestedAt', { withTimezone: true, mode: 'date' }),
    errorMessage: text('errorMessage'),
    createdAt: timestamp('createdAt', { withTimezone: true, mode: 'date' }).defaultNow().notNull(),
    updatedAt: timestamp('updatedAt', { withTimezone: true, mode: 'date' }).notNull(),
  },
  (t) => [index('Channel_organizationId_idx').on(t.organizationId)]
);

export const agentConfig = pgTable(
  'AgentConfig',
  {
    id: text('id')
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    organizationId: text('organizationId')
      .notNull()
      .references(() => organization.id, { onDelete: 'cascade' }),
    agentType: agentTypeEnum('agentType').notNull(),
    name: text('name').notNull(),
    description: text('description'),
    prompt: text('prompt'),
    model: text('model'),
    memory: text('memory'),
    isActive: boolean('isActive').default(true).notNull(),
    createdAt: timestamp('createdAt', { withTimezone: true, mode: 'date' }).defaultNow().notNull(),
    updatedAt: timestamp('updatedAt', { withTimezone: true, mode: 'date' }).notNull(),
  },
  (t) => [
    uniqueIndex('AgentConfig_organizationId_agentType_key').on(t.organizationId, t.agentType),
    index('AgentConfig_organizationId_idx').on(t.organizationId),
  ]
);

export const agentDataSource = pgTable(
  'AgentDataSource',
  {
    id: text('id')
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    agentConfigId: text('agentConfigId')
      .notNull()
      .references(() => agentConfig.id, { onDelete: 'cascade' }),
    dataSourceId: text('dataSourceId')
      .notNull()
      .references(() => dataSource.id, { onDelete: 'cascade' }),
  },
  (t) => [
    uniqueIndex('AgentDataSource_agentConfigId_dataSourceId_key').on(
      t.agentConfigId,
      t.dataSourceId
    ),
  ]
);

export const agentChannel = pgTable(
  'AgentChannel',
  {
    id: text('id')
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    agentConfigId: text('agentConfigId')
      .notNull()
      .references(() => agentConfig.id, { onDelete: 'cascade' }),
    channelId: text('channelId')
      .notNull()
      .references(() => channel.id, { onDelete: 'cascade' }),
  },
  (t) => [uniqueIndex('AgentChannel_agentConfigId_channelId_key').on(t.agentConfigId, t.channelId)]
);

export const tool = pgTable(
  'Tool',
  {
    id: text('id')
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    organizationId: text('organizationId')
      .notNull()
      .references(() => organization.id, { onDelete: 'cascade' }),
    name: text('name').notNull(),
    type: toolTypeEnum('type').notNull(),
    encryptedConfig: text('encryptedConfig').notNull(),
    isActive: boolean('isActive').default(true).notNull(),
    createdAt: timestamp('createdAt', { withTimezone: true, mode: 'date' }).defaultNow().notNull(),
    updatedAt: timestamp('updatedAt', { withTimezone: true, mode: 'date' }).notNull(),
  },
  (t) => [index('Tool_organizationId_idx').on(t.organizationId)]
);

export const agentTool = pgTable(
  'AgentTool',
  {
    id: text('id')
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    agentConfigId: text('agentConfigId')
      .notNull()
      .references(() => agentConfig.id, { onDelete: 'cascade' }),
    toolId: text('toolId')
      .notNull()
      .references(() => tool.id, { onDelete: 'cascade' }),
  },
  (t) => [uniqueIndex('AgentTool_agentConfigId_toolId_key').on(t.agentConfigId, t.toolId)]
);

export const oAuthState = pgTable(
  'OAuthState',
  {
    id: text('id')
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    state: text('state').notNull().unique(),
    provider: text('provider').notNull(),
    organizationId: text('organizationId').notNull(),
    expiresAt: timestamp('expiresAt', { withTimezone: true, mode: 'date' }).notNull(),
    createdAt: timestamp('createdAt', { withTimezone: true, mode: 'date' }).defaultNow().notNull(),
  },
  (t) => [index('OAuthState_state_expiresAt_idx').on(t.state, t.expiresAt)]
);

export const auditLog = pgTable(
  'AuditLog',
  {
    id: text('id')
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    organizationId: text('organizationId')
      .notNull()
      .references(() => organization.id, { onDelete: 'cascade' }),
    userId: text('userId')
      .notNull()
      .references(() => user.id, { onDelete: 'cascade' }),
    action: actionTypeEnum('action').notNull(),
    resourceType: resourceTypeEnum('resourceType').notNull(),
    resourceId: text('resourceId'),
    metadata: text('metadata'),
    ipAddress: text('ipAddress'),
    userAgent: text('userAgent'),
    createdAt: timestamp('createdAt', { withTimezone: true, mode: 'date' }).defaultNow().notNull(),
  },
  (t) => [
    index('AuditLog_organizationId_idx').on(t.organizationId),
    index('AuditLog_userId_idx').on(t.userId),
    index('AuditLog_action_idx').on(t.action),
    index('AuditLog_resourceType_idx').on(t.resourceType),
    index('AuditLog_createdAt_idx').on(t.createdAt),
    index('AuditLog_organizationId_createdAt_idx').on(t.organizationId, t.createdAt),
  ]
);

export const organizationSettings = pgTable('OrganizationSettings', {
  id: text('id')
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  organizationId: text('organizationId')
    .notNull()
    .unique()
    .references(() => organization.id, { onDelete: 'cascade' }),
  name: text('name').notNull(),
  metadata: text('metadata'),
  timezone: text('timezone').default('UTC').notNull(),
  locale: text('locale').default('en-US').notNull(),
  createdAt: timestamp('createdAt', { withTimezone: true, mode: 'date' }).defaultNow().notNull(),
  updatedAt: timestamp('updatedAt', { withTimezone: true, mode: 'date' }).notNull(),
});

export const securitySettings = pgTable('SecuritySettings', {
  id: text('id')
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  organizationId: text('organizationId')
    .notNull()
    .unique()
    .references(() => organization.id, { onDelete: 'cascade' }),
  sessionTimeout: integer('sessionTimeout').default(900).notNull(),
  passwordMinLength: integer('passwordMinLength').default(8).notNull(),
  requireMFA: boolean('requireMFA').default(false).notNull(),
  allowedIPs: text('allowedIPs'),
  createdAt: timestamp('createdAt', { withTimezone: true, mode: 'date' }).defaultNow().notNull(),
  updatedAt: timestamp('updatedAt', { withTimezone: true, mode: 'date' }).notNull(),
});

export const moduleSettings = pgTable('ModuleSettings', {
  id: text('id')
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  organizationId: text('organizationId')
    .notNull()
    .unique()
    .references(() => organization.id, { onDelete: 'cascade' }),
  agentsEnabled: boolean('agentsEnabled').default(true).notNull(),
  channelsEnabled: boolean('channelsEnabled').default(true).notNull(),
  dataSourcesEnabled: boolean('dataSourcesEnabled').default(true).notNull(),
  analyticsEnabled: boolean('analyticsEnabled').default(true).notNull(),
  createdAt: timestamp('createdAt', { withTimezone: true, mode: 'date' }).defaultNow().notNull(),
  updatedAt: timestamp('updatedAt', { withTimezone: true, mode: 'date' }).notNull(),
});

export const paymentMethod = pgTable(
  'PaymentMethod',
  {
    id: text('id')
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    organizationId: text('organizationId')
      .notNull()
      .references(() => organization.id, { onDelete: 'cascade' }),
    stripePaymentMethodId: text('stripePaymentMethodId').notNull().unique(),
    type: text('type').notNull(),
    last4: text('last4').notNull(),
    brand: text('brand').notNull(),
    expMonth: integer('expMonth').notNull(),
    expYear: integer('expYear').notNull(),
    isDefault: boolean('isDefault').default(false).notNull(),
    createdAt: timestamp('createdAt', { withTimezone: true, mode: 'date' }).defaultNow().notNull(),
    updatedAt: timestamp('updatedAt', { withTimezone: true, mode: 'date' }).notNull(),
  },
  (t) => [
    index('PaymentMethod_organizationId_idx').on(t.organizationId),
    index('PaymentMethod_stripePaymentMethodId_idx').on(t.stripePaymentMethodId),
  ]
);

export const invoice = pgTable(
  'Invoice',
  {
    id: text('id')
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    organizationId: text('organizationId')
      .notNull()
      .references(() => organization.id, { onDelete: 'cascade' }),
    stripeInvoiceId: text('stripeInvoiceId').notNull().unique(),
    number: text('number'),
    status: invoiceStatusEnum('status').notNull(),
    amountDue: integer('amountDue').notNull(),
    amountPaid: integer('amountPaid').notNull(),
    currency: text('currency').default('usd').notNull(),
    created: timestamp('created', { withTimezone: true, mode: 'date' }).notNull(),
    dueDate: timestamp('dueDate', { withTimezone: true, mode: 'date' }),
    pdfUrl: text('pdfUrl'),
    hostedInvoiceUrl: text('hostedInvoiceUrl'),
    createdAt: timestamp('createdAt', { withTimezone: true, mode: 'date' }).defaultNow().notNull(),
    updatedAt: timestamp('updatedAt', { withTimezone: true, mode: 'date' }).notNull(),
  },
  (t) => [
    index('Invoice_organizationId_idx').on(t.organizationId),
    index('Invoice_stripeInvoiceId_idx').on(t.stripeInvoiceId),
    index('Invoice_status_idx').on(t.status),
    index('Invoice_created_idx').on(t.created),
  ]
);

// ============ Relations (for query API with `with`) ============
export const organizationRelations = relations(organization, ({ many }) => ({
  members: many(organizationMember),
}));

export const userRelations = relations(user, ({ many }) => ({
  organizations: many(organizationMember),
  auditLogs: many(auditLog),
}));

export const organizationMemberRelations = relations(organizationMember, ({ one }) => ({
  organization: one(organization, {
    fields: [organizationMember.organizationId],
    references: [organization.id],
  }),
  user: one(user, {
    fields: [organizationMember.userId],
    references: [user.id],
  }),
}));

export const auditLogRelations = relations(auditLog, ({ one }) => ({
  user: one(user, {
    fields: [auditLog.userId],
    references: [user.id],
  }),
  organization: one(organization, {
    fields: [auditLog.organizationId],
    references: [organization.id],
  }),
}));

export const sessionRelations = relations(session, ({ one }) => ({
  user: one(user, {
    fields: [session.userId],
    references: [user.id],
  }),
}));
