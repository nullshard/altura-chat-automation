export declare const planEnum: import('node_modules/drizzle-orm/pg-core').PgEnum<
  ['FREE', 'BASIC', 'PREMIUM', 'ENTERPRISE']
>;
export declare const subscriptionStatusEnum: import('node_modules/drizzle-orm/pg-core').PgEnum<
  ['ACTIVE', 'TRIALING', 'PAST_DUE', 'CANCELED', 'INCOMPLETE', 'INCOMPLETE_EXPIRED', 'INACTIVE']
>;
export declare const roleEnum: import('node_modules/drizzle-orm/pg-core').PgEnum<
  ['ADMIN', 'EDITOR', 'VIEWER']
>;
export declare const otpTypeEnum: import('node_modules/drizzle-orm/pg-core').PgEnum<
  ['REGISTRATION', 'FORGOT_PASSWORD']
>;
export declare const executionStatusEnum: import('node_modules/drizzle-orm/pg-core').PgEnum<
  ['PENDING', 'RUNNING', 'SUCCESS', 'ERROR', 'CANCELLED']
>;
export declare const dataSourceTypeEnum: import('node_modules/drizzle-orm/pg-core').PgEnum<
  ['POSTGRES', 'MONGODB', 'GOOGLE_SHEETS', 'HTTP_API', 'CSV', 'EXCEL_ONLINE', 'WEBHOOK']
>;
export declare const channelTypeEnum: import('node_modules/drizzle-orm/pg-core').PgEnum<
  ['WHATSAPP', 'EMAIL', 'INSTAGRAM', 'FACEBOOK_MESSENGER', 'WEBHOOK']
>;
export declare const channelStatusEnum: import('node_modules/drizzle-orm/pg-core').PgEnum<
  ['ACTIVE', 'INACTIVE', 'ERROR']
>;
export declare const agentTypeEnum: import('node_modules/drizzle-orm/pg-core').PgEnum<
  ['SALES', 'SUPPORT', 'CODE_ASSISTANT']
>;
export declare const toolTypeEnum: import('node_modules/drizzle-orm/pg-core').PgEnum<
  ['CALCULATOR', 'WEB_SEARCH', 'CODE_INTERPRETER', 'CUSTOM_API']
>;
export declare const actionTypeEnum: import('node_modules/drizzle-orm/pg-core').PgEnum<
  ['CREATE', 'UPDATE', 'DELETE', 'EXECUTE', 'LOGIN', 'LOGOUT']
>;
export declare const resourceTypeEnum: import('node_modules/drizzle-orm/pg-core').PgEnum<
  ['AGENT', 'DATASOURCE', 'CHANNEL', 'EXECUTION', 'USER', 'ORGANIZATION']
>;
export declare const invoiceStatusEnum: import('node_modules/drizzle-orm/pg-core').PgEnum<
  ['DRAFT', 'OPEN', 'PAID', 'VOID', 'UNCOLLECTIBLE']
>;
export type Plan = (typeof planEnum.enumValues)[number];
export declare const Plan: {
  readonly FREE: 'FREE';
  readonly BASIC: 'BASIC';
  readonly PREMIUM: 'PREMIUM';
  readonly ENTERPRISE: 'ENTERPRISE';
};
export type SubscriptionStatus = (typeof subscriptionStatusEnum.enumValues)[number];
export declare const SubscriptionStatus: {
  readonly ACTIVE: 'ACTIVE';
  readonly TRIALING: 'TRIALING';
  readonly PAST_DUE: 'PAST_DUE';
  readonly CANCELED: 'CANCELED';
  readonly INCOMPLETE: 'INCOMPLETE';
  readonly INCOMPLETE_EXPIRED: 'INCOMPLETE_EXPIRED';
  readonly INACTIVE: 'INACTIVE';
};
export type Role = (typeof roleEnum.enumValues)[number];
export declare const Role: {
  readonly ADMIN: 'ADMIN';
  readonly EDITOR: 'EDITOR';
  readonly VIEWER: 'VIEWER';
};
export type OtpType = (typeof otpTypeEnum.enumValues)[number];
export type ExecutionStatus = (typeof executionStatusEnum.enumValues)[number];
export declare const ExecutionStatus: {
  readonly PENDING: 'PENDING';
  readonly RUNNING: 'RUNNING';
  readonly SUCCESS: 'SUCCESS';
  readonly ERROR: 'ERROR';
  readonly CANCELLED: 'CANCELLED';
};
export type DataSourceType = (typeof dataSourceTypeEnum.enumValues)[number];
export declare const DataSourceType: {
  readonly POSTGRES: 'POSTGRES';
  readonly MONGODB: 'MONGODB';
  readonly GOOGLE_SHEETS: 'GOOGLE_SHEETS';
  readonly HTTP_API: 'HTTP_API';
  readonly CSV: 'CSV';
  readonly EXCEL_ONLINE: 'EXCEL_ONLINE';
  readonly WEBHOOK: 'WEBHOOK';
};
export type ChannelType = (typeof channelTypeEnum.enumValues)[number];
export type ChannelStatus = (typeof channelStatusEnum.enumValues)[number];
export type AgentType = (typeof agentTypeEnum.enumValues)[number];
export declare const AgentType: {
  readonly SALES: 'SALES';
  readonly SUPPORT: 'SUPPORT';
  readonly CODE_ASSISTANT: 'CODE_ASSISTANT';
};
export type ToolType = (typeof toolTypeEnum.enumValues)[number];
export type ActionType = (typeof actionTypeEnum.enumValues)[number];
export declare const ActionType: {
  readonly CREATE: 'CREATE';
  readonly UPDATE: 'UPDATE';
  readonly DELETE: 'DELETE';
  readonly EXECUTE: 'EXECUTE';
  readonly LOGIN: 'LOGIN';
  readonly LOGOUT: 'LOGOUT';
};
export type ResourceType = (typeof resourceTypeEnum.enumValues)[number];
export declare const ResourceType: {
  readonly AGENT: 'AGENT';
  readonly DATASOURCE: 'DATASOURCE';
  readonly CHANNEL: 'CHANNEL';
  readonly EXECUTION: 'EXECUTION';
  readonly USER: 'USER';
  readonly ORGANIZATION: 'ORGANIZATION';
};
export type InvoiceStatus = (typeof invoiceStatusEnum.enumValues)[number];
export declare const InvoiceStatus: {
  readonly DRAFT: 'DRAFT';
  readonly OPEN: 'OPEN';
  readonly PAID: 'PAID';
  readonly VOID: 'VOID';
  readonly UNCOLLECTIBLE: 'UNCOLLECTIBLE';
};
export declare const organization: import('node_modules/drizzle-orm/pg-core').PgTableWithColumns<{
  name: 'Organization';
  schema: undefined;
  columns: {
    id: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'id';
        tableName: 'Organization';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: true;
        isAutoincrement: false;
        hasRuntimeDefault: true;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    name: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'name';
        tableName: 'Organization';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    createdAt: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'createdAt';
        tableName: 'Organization';
        dataType: 'date';
        columnType: 'PgTimestamp';
        data: Date;
        driverParam: string;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    plan: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'plan';
        tableName: 'Organization';
        dataType: 'string';
        columnType: 'PgEnumColumn';
        data: 'FREE' | 'BASIC' | 'PREMIUM' | 'ENTERPRISE';
        driverParam: string;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: ['FREE', 'BASIC', 'PREMIUM', 'ENTERPRISE'];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    stripeCustomerId: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'stripeCustomerId';
        tableName: 'Organization';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: false;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    stripeSubscriptionId: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'stripeSubscriptionId';
        tableName: 'Organization';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: false;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    subscriptionStatus: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'subscriptionStatus';
        tableName: 'Organization';
        dataType: 'string';
        columnType: 'PgEnumColumn';
        data:
          | 'ACTIVE'
          | 'TRIALING'
          | 'PAST_DUE'
          | 'CANCELED'
          | 'INCOMPLETE'
          | 'INCOMPLETE_EXPIRED'
          | 'INACTIVE';
        driverParam: string;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [
          'ACTIVE',
          'TRIALING',
          'PAST_DUE',
          'CANCELED',
          'INCOMPLETE',
          'INCOMPLETE_EXPIRED',
          'INACTIVE',
        ];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    currentPeriodStart: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'currentPeriodStart';
        tableName: 'Organization';
        dataType: 'date';
        columnType: 'PgTimestamp';
        data: Date;
        driverParam: string;
        notNull: false;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    currentPeriodEnd: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'currentPeriodEnd';
        tableName: 'Organization';
        dataType: 'date';
        columnType: 'PgTimestamp';
        data: Date;
        driverParam: string;
        notNull: false;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    cancelAtPeriodEnd: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'cancelAtPeriodEnd';
        tableName: 'Organization';
        dataType: 'boolean';
        columnType: 'PgBoolean';
        data: boolean;
        driverParam: boolean;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    trialEnd: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'trialEnd';
        tableName: 'Organization';
        dataType: 'date';
        columnType: 'PgTimestamp';
        data: Date;
        driverParam: string;
        notNull: false;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
  };
  dialect: 'pg';
}>;
export declare const user: import('node_modules/drizzle-orm/pg-core').PgTableWithColumns<{
  name: 'User';
  schema: undefined;
  columns: {
    id: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'id';
        tableName: 'User';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: true;
        isAutoincrement: false;
        hasRuntimeDefault: true;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    email: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'email';
        tableName: 'User';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    name: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'name';
        tableName: 'User';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: false;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    isActive: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'isActive';
        tableName: 'User';
        dataType: 'boolean';
        columnType: 'PgBoolean';
        data: boolean;
        driverParam: boolean;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    deactivatedAt: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'deactivatedAt';
        tableName: 'User';
        dataType: 'date';
        columnType: 'PgTimestamp';
        data: Date;
        driverParam: string;
        notNull: false;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    createdAt: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'createdAt';
        tableName: 'User';
        dataType: 'date';
        columnType: 'PgTimestamp';
        data: Date;
        driverParam: string;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
  };
  dialect: 'pg';
}>;
export declare const organizationMember: import('node_modules/drizzle-orm/pg-core').PgTableWithColumns<{
  name: 'OrganizationMember';
  schema: undefined;
  columns: {
    userId: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'userId';
        tableName: 'OrganizationMember';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    organizationId: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'organizationId';
        tableName: 'OrganizationMember';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    role: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'role';
        tableName: 'OrganizationMember';
        dataType: 'string';
        columnType: 'PgEnumColumn';
        data: 'ADMIN' | 'EDITOR' | 'VIEWER';
        driverParam: string;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: ['ADMIN', 'EDITOR', 'VIEWER'];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    assignedAt: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'assignedAt';
        tableName: 'OrganizationMember';
        dataType: 'date';
        columnType: 'PgTimestamp';
        data: Date;
        driverParam: string;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
  };
  dialect: 'pg';
}>;
export declare const session: import('node_modules/drizzle-orm/pg-core').PgTableWithColumns<{
  name: 'Session';
  schema: undefined;
  columns: {
    id: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'id';
        tableName: 'Session';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: true;
        isAutoincrement: false;
        hasRuntimeDefault: true;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    userId: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'userId';
        tableName: 'Session';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    refreshToken: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'refreshToken';
        tableName: 'Session';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    expiresAt: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'expiresAt';
        tableName: 'Session';
        dataType: 'date';
        columnType: 'PgTimestamp';
        data: Date;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    revokedAt: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'revokedAt';
        tableName: 'Session';
        dataType: 'date';
        columnType: 'PgTimestamp';
        data: Date;
        driverParam: string;
        notNull: false;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    userAgent: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'userAgent';
        tableName: 'Session';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: false;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    ipAddress: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'ipAddress';
        tableName: 'Session';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: false;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    createdAt: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'createdAt';
        tableName: 'Session';
        dataType: 'date';
        columnType: 'PgTimestamp';
        data: Date;
        driverParam: string;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
  };
  dialect: 'pg';
}>;
export declare const otp: import('node_modules/drizzle-orm/pg-core').PgTableWithColumns<{
  name: 'Otp';
  schema: undefined;
  columns: {
    id: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'id';
        tableName: 'Otp';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: true;
        isAutoincrement: false;
        hasRuntimeDefault: true;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    email: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'email';
        tableName: 'Otp';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    otpHash: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'otpHash';
        tableName: 'Otp';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    type: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'type';
        tableName: 'Otp';
        dataType: 'string';
        columnType: 'PgEnumColumn';
        data: 'REGISTRATION' | 'FORGOT_PASSWORD';
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: ['REGISTRATION', 'FORGOT_PASSWORD'];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    expiresAt: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'expiresAt';
        tableName: 'Otp';
        dataType: 'date';
        columnType: 'PgTimestamp';
        data: Date;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    createdAt: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'createdAt';
        tableName: 'Otp';
        dataType: 'date';
        columnType: 'PgTimestamp';
        data: Date;
        driverParam: string;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
  };
  dialect: 'pg';
}>;
export declare const agentExecution: import('node_modules/drizzle-orm/pg-core').PgTableWithColumns<{
  name: 'AgentExecution';
  schema: undefined;
  columns: {
    id: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'id';
        tableName: 'AgentExecution';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: true;
        isAutoincrement: false;
        hasRuntimeDefault: true;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    userId: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'userId';
        tableName: 'AgentExecution';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    organizationId: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'organizationId';
        tableName: 'AgentExecution';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    agentType: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'agentType';
        tableName: 'AgentExecution';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    agentConfigId: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'agentConfigId';
        tableName: 'AgentExecution';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: false;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    status: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'status';
        tableName: 'AgentExecution';
        dataType: 'string';
        columnType: 'PgEnumColumn';
        data: 'PENDING' | 'RUNNING' | 'SUCCESS' | 'ERROR' | 'CANCELLED';
        driverParam: string;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: ['PENDING', 'RUNNING', 'SUCCESS', 'ERROR', 'CANCELLED'];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    input: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'input';
        tableName: 'AgentExecution';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    output: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'output';
        tableName: 'AgentExecution';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: false;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    error: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'error';
        tableName: 'AgentExecution';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: false;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    createdAt: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'createdAt';
        tableName: 'AgentExecution';
        dataType: 'date';
        columnType: 'PgTimestamp';
        data: Date;
        driverParam: string;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    startedAt: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'startedAt';
        tableName: 'AgentExecution';
        dataType: 'date';
        columnType: 'PgTimestamp';
        data: Date;
        driverParam: string;
        notNull: false;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    completedAt: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'completedAt';
        tableName: 'AgentExecution';
        dataType: 'date';
        columnType: 'PgTimestamp';
        data: Date;
        driverParam: string;
        notNull: false;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
  };
  dialect: 'pg';
}>;
export declare const dataSource: import('node_modules/drizzle-orm/pg-core').PgTableWithColumns<{
  name: 'DataSource';
  schema: undefined;
  columns: {
    id: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'id';
        tableName: 'DataSource';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: true;
        isAutoincrement: false;
        hasRuntimeDefault: true;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    organizationId: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'organizationId';
        tableName: 'DataSource';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    name: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'name';
        tableName: 'DataSource';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    type: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'type';
        tableName: 'DataSource';
        dataType: 'string';
        columnType: 'PgEnumColumn';
        data:
          | 'POSTGRES'
          | 'MONGODB'
          | 'GOOGLE_SHEETS'
          | 'HTTP_API'
          | 'CSV'
          | 'EXCEL_ONLINE'
          | 'WEBHOOK';
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [
          'POSTGRES',
          'MONGODB',
          'GOOGLE_SHEETS',
          'HTTP_API',
          'CSV',
          'EXCEL_ONLINE',
          'WEBHOOK',
        ];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    encryptedConfig: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'encryptedConfig';
        tableName: 'DataSource';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    fileStoragePath: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'fileStoragePath';
        tableName: 'DataSource';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: false;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    isActive: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'isActive';
        tableName: 'DataSource';
        dataType: 'boolean';
        columnType: 'PgBoolean';
        data: boolean;
        driverParam: boolean;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    createdAt: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'createdAt';
        tableName: 'DataSource';
        dataType: 'date';
        columnType: 'PgTimestamp';
        data: Date;
        driverParam: string;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    updatedAt: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'updatedAt';
        tableName: 'DataSource';
        dataType: 'date';
        columnType: 'PgTimestamp';
        data: Date;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
  };
  dialect: 'pg';
}>;
export declare const channel: import('node_modules/drizzle-orm/pg-core').PgTableWithColumns<{
  name: 'Channel';
  schema: undefined;
  columns: {
    id: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'id';
        tableName: 'Channel';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: true;
        isAutoincrement: false;
        hasRuntimeDefault: true;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    organizationId: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'organizationId';
        tableName: 'Channel';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    name: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'name';
        tableName: 'Channel';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    type: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'type';
        tableName: 'Channel';
        dataType: 'string';
        columnType: 'PgEnumColumn';
        data: 'WEBHOOK' | 'WHATSAPP' | 'EMAIL' | 'INSTAGRAM' | 'FACEBOOK_MESSENGER';
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: ['WHATSAPP', 'EMAIL', 'INSTAGRAM', 'FACEBOOK_MESSENGER', 'WEBHOOK'];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    encryptedConfig: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'encryptedConfig';
        tableName: 'Channel';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    isActive: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'isActive';
        tableName: 'Channel';
        dataType: 'boolean';
        columnType: 'PgBoolean';
        data: boolean;
        driverParam: boolean;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    status: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'status';
        tableName: 'Channel';
        dataType: 'string';
        columnType: 'PgEnumColumn';
        data: 'ACTIVE' | 'INACTIVE' | 'ERROR';
        driverParam: string;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: ['ACTIVE', 'INACTIVE', 'ERROR'];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    lastTestedAt: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'lastTestedAt';
        tableName: 'Channel';
        dataType: 'date';
        columnType: 'PgTimestamp';
        data: Date;
        driverParam: string;
        notNull: false;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    errorMessage: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'errorMessage';
        tableName: 'Channel';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: false;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    createdAt: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'createdAt';
        tableName: 'Channel';
        dataType: 'date';
        columnType: 'PgTimestamp';
        data: Date;
        driverParam: string;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    updatedAt: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'updatedAt';
        tableName: 'Channel';
        dataType: 'date';
        columnType: 'PgTimestamp';
        data: Date;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
  };
  dialect: 'pg';
}>;
export declare const agentConfig: import('node_modules/drizzle-orm/pg-core').PgTableWithColumns<{
  name: 'AgentConfig';
  schema: undefined;
  columns: {
    id: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'id';
        tableName: 'AgentConfig';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: true;
        isAutoincrement: false;
        hasRuntimeDefault: true;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    organizationId: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'organizationId';
        tableName: 'AgentConfig';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    agentType: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'agentType';
        tableName: 'AgentConfig';
        dataType: 'string';
        columnType: 'PgEnumColumn';
        data: 'SALES' | 'SUPPORT' | 'CODE_ASSISTANT';
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: ['SALES', 'SUPPORT', 'CODE_ASSISTANT'];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    name: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'name';
        tableName: 'AgentConfig';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    description: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'description';
        tableName: 'AgentConfig';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: false;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    prompt: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'prompt';
        tableName: 'AgentConfig';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: false;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    isActive: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'isActive';
        tableName: 'AgentConfig';
        dataType: 'boolean';
        columnType: 'PgBoolean';
        data: boolean;
        driverParam: boolean;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    createdAt: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'createdAt';
        tableName: 'AgentConfig';
        dataType: 'date';
        columnType: 'PgTimestamp';
        data: Date;
        driverParam: string;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    updatedAt: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'updatedAt';
        tableName: 'AgentConfig';
        dataType: 'date';
        columnType: 'PgTimestamp';
        data: Date;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
  };
  dialect: 'pg';
}>;
export declare const agentDataSource: import('node_modules/drizzle-orm/pg-core').PgTableWithColumns<{
  name: 'AgentDataSource';
  schema: undefined;
  columns: {
    id: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'id';
        tableName: 'AgentDataSource';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: true;
        isAutoincrement: false;
        hasRuntimeDefault: true;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    agentConfigId: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'agentConfigId';
        tableName: 'AgentDataSource';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    dataSourceId: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'dataSourceId';
        tableName: 'AgentDataSource';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
  };
  dialect: 'pg';
}>;
export declare const agentChannel: import('node_modules/drizzle-orm/pg-core').PgTableWithColumns<{
  name: 'AgentChannel';
  schema: undefined;
  columns: {
    id: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'id';
        tableName: 'AgentChannel';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: true;
        isAutoincrement: false;
        hasRuntimeDefault: true;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    agentConfigId: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'agentConfigId';
        tableName: 'AgentChannel';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    channelId: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'channelId';
        tableName: 'AgentChannel';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
  };
  dialect: 'pg';
}>;
export declare const tool: import('node_modules/drizzle-orm/pg-core').PgTableWithColumns<{
  name: 'Tool';
  schema: undefined;
  columns: {
    id: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'id';
        tableName: 'Tool';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: true;
        isAutoincrement: false;
        hasRuntimeDefault: true;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    organizationId: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'organizationId';
        tableName: 'Tool';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    name: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'name';
        tableName: 'Tool';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    type: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'type';
        tableName: 'Tool';
        dataType: 'string';
        columnType: 'PgEnumColumn';
        data: 'CALCULATOR' | 'WEB_SEARCH' | 'CODE_INTERPRETER' | 'CUSTOM_API';
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: ['CALCULATOR', 'WEB_SEARCH', 'CODE_INTERPRETER', 'CUSTOM_API'];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    encryptedConfig: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'encryptedConfig';
        tableName: 'Tool';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    isActive: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'isActive';
        tableName: 'Tool';
        dataType: 'boolean';
        columnType: 'PgBoolean';
        data: boolean;
        driverParam: boolean;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    createdAt: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'createdAt';
        tableName: 'Tool';
        dataType: 'date';
        columnType: 'PgTimestamp';
        data: Date;
        driverParam: string;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    updatedAt: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'updatedAt';
        tableName: 'Tool';
        dataType: 'date';
        columnType: 'PgTimestamp';
        data: Date;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
  };
  dialect: 'pg';
}>;
export declare const agentTool: import('node_modules/drizzle-orm/pg-core').PgTableWithColumns<{
  name: 'AgentTool';
  schema: undefined;
  columns: {
    id: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'id';
        tableName: 'AgentTool';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: true;
        isAutoincrement: false;
        hasRuntimeDefault: true;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    agentConfigId: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'agentConfigId';
        tableName: 'AgentTool';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    toolId: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'toolId';
        tableName: 'AgentTool';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
  };
  dialect: 'pg';
}>;
export declare const oAuthState: import('node_modules/drizzle-orm/pg-core').PgTableWithColumns<{
  name: 'OAuthState';
  schema: undefined;
  columns: {
    id: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'id';
        tableName: 'OAuthState';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: true;
        isAutoincrement: false;
        hasRuntimeDefault: true;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    state: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'state';
        tableName: 'OAuthState';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    provider: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'provider';
        tableName: 'OAuthState';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    organizationId: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'organizationId';
        tableName: 'OAuthState';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    expiresAt: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'expiresAt';
        tableName: 'OAuthState';
        dataType: 'date';
        columnType: 'PgTimestamp';
        data: Date;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    createdAt: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'createdAt';
        tableName: 'OAuthState';
        dataType: 'date';
        columnType: 'PgTimestamp';
        data: Date;
        driverParam: string;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
  };
  dialect: 'pg';
}>;
export declare const auditLog: import('node_modules/drizzle-orm/pg-core').PgTableWithColumns<{
  name: 'AuditLog';
  schema: undefined;
  columns: {
    id: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'id';
        tableName: 'AuditLog';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: true;
        isAutoincrement: false;
        hasRuntimeDefault: true;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    organizationId: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'organizationId';
        tableName: 'AuditLog';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    userId: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'userId';
        tableName: 'AuditLog';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    action: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'action';
        tableName: 'AuditLog';
        dataType: 'string';
        columnType: 'PgEnumColumn';
        data: 'CREATE' | 'UPDATE' | 'DELETE' | 'EXECUTE' | 'LOGIN' | 'LOGOUT';
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: ['CREATE', 'UPDATE', 'DELETE', 'EXECUTE', 'LOGIN', 'LOGOUT'];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    resourceType: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'resourceType';
        tableName: 'AuditLog';
        dataType: 'string';
        columnType: 'PgEnumColumn';
        data: 'AGENT' | 'DATASOURCE' | 'CHANNEL' | 'EXECUTION' | 'USER' | 'ORGANIZATION';
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: ['AGENT', 'DATASOURCE', 'CHANNEL', 'EXECUTION', 'USER', 'ORGANIZATION'];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    resourceId: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'resourceId';
        tableName: 'AuditLog';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: false;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    metadata: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'metadata';
        tableName: 'AuditLog';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: false;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    ipAddress: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'ipAddress';
        tableName: 'AuditLog';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: false;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    userAgent: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'userAgent';
        tableName: 'AuditLog';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: false;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    createdAt: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'createdAt';
        tableName: 'AuditLog';
        dataType: 'date';
        columnType: 'PgTimestamp';
        data: Date;
        driverParam: string;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
  };
  dialect: 'pg';
}>;
export declare const organizationSettings: import('node_modules/drizzle-orm/pg-core').PgTableWithColumns<{
  name: 'OrganizationSettings';
  schema: undefined;
  columns: {
    id: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'id';
        tableName: 'OrganizationSettings';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: true;
        isAutoincrement: false;
        hasRuntimeDefault: true;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    organizationId: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'organizationId';
        tableName: 'OrganizationSettings';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    name: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'name';
        tableName: 'OrganizationSettings';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    metadata: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'metadata';
        tableName: 'OrganizationSettings';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: false;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    timezone: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'timezone';
        tableName: 'OrganizationSettings';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    locale: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'locale';
        tableName: 'OrganizationSettings';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    createdAt: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'createdAt';
        tableName: 'OrganizationSettings';
        dataType: 'date';
        columnType: 'PgTimestamp';
        data: Date;
        driverParam: string;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    updatedAt: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'updatedAt';
        tableName: 'OrganizationSettings';
        dataType: 'date';
        columnType: 'PgTimestamp';
        data: Date;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
  };
  dialect: 'pg';
}>;
export declare const securitySettings: import('node_modules/drizzle-orm/pg-core').PgTableWithColumns<{
  name: 'SecuritySettings';
  schema: undefined;
  columns: {
    id: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'id';
        tableName: 'SecuritySettings';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: true;
        isAutoincrement: false;
        hasRuntimeDefault: true;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    organizationId: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'organizationId';
        tableName: 'SecuritySettings';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    sessionTimeout: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'sessionTimeout';
        tableName: 'SecuritySettings';
        dataType: 'number';
        columnType: 'PgInteger';
        data: number;
        driverParam: string | number;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    passwordMinLength: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'passwordMinLength';
        tableName: 'SecuritySettings';
        dataType: 'number';
        columnType: 'PgInteger';
        data: number;
        driverParam: string | number;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    requireMFA: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'requireMFA';
        tableName: 'SecuritySettings';
        dataType: 'boolean';
        columnType: 'PgBoolean';
        data: boolean;
        driverParam: boolean;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    allowedIPs: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'allowedIPs';
        tableName: 'SecuritySettings';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: false;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    createdAt: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'createdAt';
        tableName: 'SecuritySettings';
        dataType: 'date';
        columnType: 'PgTimestamp';
        data: Date;
        driverParam: string;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    updatedAt: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'updatedAt';
        tableName: 'SecuritySettings';
        dataType: 'date';
        columnType: 'PgTimestamp';
        data: Date;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
  };
  dialect: 'pg';
}>;
export declare const moduleSettings: import('node_modules/drizzle-orm/pg-core').PgTableWithColumns<{
  name: 'ModuleSettings';
  schema: undefined;
  columns: {
    id: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'id';
        tableName: 'ModuleSettings';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: true;
        isAutoincrement: false;
        hasRuntimeDefault: true;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    organizationId: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'organizationId';
        tableName: 'ModuleSettings';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    agentsEnabled: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'agentsEnabled';
        tableName: 'ModuleSettings';
        dataType: 'boolean';
        columnType: 'PgBoolean';
        data: boolean;
        driverParam: boolean;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    channelsEnabled: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'channelsEnabled';
        tableName: 'ModuleSettings';
        dataType: 'boolean';
        columnType: 'PgBoolean';
        data: boolean;
        driverParam: boolean;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    dataSourcesEnabled: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'dataSourcesEnabled';
        tableName: 'ModuleSettings';
        dataType: 'boolean';
        columnType: 'PgBoolean';
        data: boolean;
        driverParam: boolean;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    analyticsEnabled: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'analyticsEnabled';
        tableName: 'ModuleSettings';
        dataType: 'boolean';
        columnType: 'PgBoolean';
        data: boolean;
        driverParam: boolean;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    createdAt: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'createdAt';
        tableName: 'ModuleSettings';
        dataType: 'date';
        columnType: 'PgTimestamp';
        data: Date;
        driverParam: string;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    updatedAt: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'updatedAt';
        tableName: 'ModuleSettings';
        dataType: 'date';
        columnType: 'PgTimestamp';
        data: Date;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
  };
  dialect: 'pg';
}>;
export declare const paymentMethod: import('node_modules/drizzle-orm/pg-core').PgTableWithColumns<{
  name: 'PaymentMethod';
  schema: undefined;
  columns: {
    id: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'id';
        tableName: 'PaymentMethod';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: true;
        isAutoincrement: false;
        hasRuntimeDefault: true;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    organizationId: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'organizationId';
        tableName: 'PaymentMethod';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    stripePaymentMethodId: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'stripePaymentMethodId';
        tableName: 'PaymentMethod';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    type: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'type';
        tableName: 'PaymentMethod';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    last4: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'last4';
        tableName: 'PaymentMethod';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    brand: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'brand';
        tableName: 'PaymentMethod';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    expMonth: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'expMonth';
        tableName: 'PaymentMethod';
        dataType: 'number';
        columnType: 'PgInteger';
        data: number;
        driverParam: string | number;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    expYear: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'expYear';
        tableName: 'PaymentMethod';
        dataType: 'number';
        columnType: 'PgInteger';
        data: number;
        driverParam: string | number;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    isDefault: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'isDefault';
        tableName: 'PaymentMethod';
        dataType: 'boolean';
        columnType: 'PgBoolean';
        data: boolean;
        driverParam: boolean;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    createdAt: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'createdAt';
        tableName: 'PaymentMethod';
        dataType: 'date';
        columnType: 'PgTimestamp';
        data: Date;
        driverParam: string;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    updatedAt: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'updatedAt';
        tableName: 'PaymentMethod';
        dataType: 'date';
        columnType: 'PgTimestamp';
        data: Date;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
  };
  dialect: 'pg';
}>;
export declare const invoice: import('node_modules/drizzle-orm/pg-core').PgTableWithColumns<{
  name: 'Invoice';
  schema: undefined;
  columns: {
    id: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'id';
        tableName: 'Invoice';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: true;
        isAutoincrement: false;
        hasRuntimeDefault: true;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    organizationId: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'organizationId';
        tableName: 'Invoice';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    stripeInvoiceId: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'stripeInvoiceId';
        tableName: 'Invoice';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    number: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'number';
        tableName: 'Invoice';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: false;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    status: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'status';
        tableName: 'Invoice';
        dataType: 'string';
        columnType: 'PgEnumColumn';
        data: 'DRAFT' | 'OPEN' | 'PAID' | 'VOID' | 'UNCOLLECTIBLE';
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: ['DRAFT', 'OPEN', 'PAID', 'VOID', 'UNCOLLECTIBLE'];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    amountDue: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'amountDue';
        tableName: 'Invoice';
        dataType: 'number';
        columnType: 'PgInteger';
        data: number;
        driverParam: string | number;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    amountPaid: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'amountPaid';
        tableName: 'Invoice';
        dataType: 'number';
        columnType: 'PgInteger';
        data: number;
        driverParam: string | number;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    currency: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'currency';
        tableName: 'Invoice';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    created: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'created';
        tableName: 'Invoice';
        dataType: 'date';
        columnType: 'PgTimestamp';
        data: Date;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    dueDate: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'dueDate';
        tableName: 'Invoice';
        dataType: 'date';
        columnType: 'PgTimestamp';
        data: Date;
        driverParam: string;
        notNull: false;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    pdfUrl: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'pdfUrl';
        tableName: 'Invoice';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: false;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    hostedInvoiceUrl: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'hostedInvoiceUrl';
        tableName: 'Invoice';
        dataType: 'string';
        columnType: 'PgText';
        data: string;
        driverParam: string;
        notNull: false;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    createdAt: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'createdAt';
        tableName: 'Invoice';
        dataType: 'date';
        columnType: 'PgTimestamp';
        data: Date;
        driverParam: string;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
    updatedAt: import('node_modules/drizzle-orm/pg-core').PgColumn<
      {
        name: 'updatedAt';
        tableName: 'Invoice';
        dataType: 'date';
        columnType: 'PgTimestamp';
        data: Date;
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
      },
      {},
      {}
    >;
  };
  dialect: 'pg';
}>;
export declare const organizationRelations: import('node_modules/drizzle-orm').Relations<
  'Organization',
  {
    members: import('node_modules/drizzle-orm').Many<'OrganizationMember'>;
  }
>;
export declare const userRelations: import('node_modules/drizzle-orm').Relations<
  'User',
  {
    organizations: import('node_modules/drizzle-orm').Many<'OrganizationMember'>;
    auditLogs: import('node_modules/drizzle-orm').Many<'AuditLog'>;
  }
>;
export declare const organizationMemberRelations: import('node_modules/drizzle-orm').Relations<
  'OrganizationMember',
  {
    organization: import('node_modules/drizzle-orm').One<'Organization', false>;
    user: import('node_modules/drizzle-orm').One<'User', false>;
  }
>;
export declare const auditLogRelations: import('node_modules/drizzle-orm').Relations<
  'AuditLog',
  {
    user: import('node_modules/drizzle-orm').One<'User', false>;
  }
>;
export declare const sessionRelations: import('node_modules/drizzle-orm').Relations<
  'Session',
  {
    user: import('node_modules/drizzle-orm').One<'User', false>;
  }
>;
