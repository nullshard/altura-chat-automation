CREATE TYPE "public"."ActionType" AS ENUM('CREATE', 'UPDATE', 'DELETE', 'EXECUTE', 'LOGIN', 'LOGOUT');--> statement-breakpoint
CREATE TYPE "public"."AgentType" AS ENUM('SALES', 'SUPPORT', 'CODE_ASSISTANT');--> statement-breakpoint
CREATE TYPE "public"."ChannelStatus" AS ENUM('ACTIVE', 'INACTIVE', 'ERROR');--> statement-breakpoint
CREATE TYPE "public"."ChannelType" AS ENUM('WHATSAPP', 'EMAIL', 'INSTAGRAM', 'FACEBOOK_MESSENGER', 'WEBHOOK');--> statement-breakpoint
CREATE TYPE "public"."DataSourceType" AS ENUM('POSTGRES', 'MONGODB', 'GOOGLE_SHEETS', 'HTTP_API', 'CSV', 'EXCEL_ONLINE', 'WEBHOOK');--> statement-breakpoint
CREATE TYPE "public"."ExecutionStatus" AS ENUM('PENDING', 'RUNNING', 'SUCCESS', 'ERROR', 'CANCELLED');--> statement-breakpoint
CREATE TYPE "public"."InvoiceStatus" AS ENUM('DRAFT', 'OPEN', 'PAID', 'VOID', 'UNCOLLECTIBLE');--> statement-breakpoint
CREATE TYPE "public"."OtpType" AS ENUM('REGISTRATION', 'FORGOT_PASSWORD');--> statement-breakpoint
CREATE TYPE "public"."Plan" AS ENUM('FREE', 'BASIC', 'PREMIUM', 'ENTERPRISE');--> statement-breakpoint
CREATE TYPE "public"."ResourceType" AS ENUM('AGENT', 'DATASOURCE', 'CHANNEL', 'EXECUTION', 'USER', 'ORGANIZATION');--> statement-breakpoint
CREATE TYPE "public"."Role" AS ENUM('ADMIN', 'EDITOR', 'VIEWER');--> statement-breakpoint
CREATE TYPE "public"."SubscriptionStatus" AS ENUM('ACTIVE', 'TRIALING', 'PAST_DUE', 'CANCELED', 'INCOMPLETE', 'INCOMPLETE_EXPIRED', 'INACTIVE');--> statement-breakpoint
CREATE TYPE "public"."ToolType" AS ENUM('CALCULATOR', 'WEB_SEARCH', 'CODE_INTERPRETER', 'CUSTOM_API');--> statement-breakpoint
CREATE TABLE "AgentChannel" (
	"id" text PRIMARY KEY NOT NULL,
	"agentConfigId" text NOT NULL,
	"channelId" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "AgentConfig" (
	"id" text PRIMARY KEY NOT NULL,
	"organizationId" text NOT NULL,
	"agentType" "AgentType" NOT NULL,
	"name" text NOT NULL,
	"description" text,
	"prompt" text,
	"isActive" boolean DEFAULT true NOT NULL,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL,
	"updatedAt" timestamp with time zone NOT NULL
);
--> statement-breakpoint
CREATE TABLE "AgentDataSource" (
	"id" text PRIMARY KEY NOT NULL,
	"agentConfigId" text NOT NULL,
	"dataSourceId" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "AgentExecution" (
	"id" text PRIMARY KEY NOT NULL,
	"userId" text NOT NULL,
	"organizationId" text NOT NULL,
	"agentType" text NOT NULL,
	"agentConfigId" text,
	"status" "ExecutionStatus" DEFAULT 'PENDING' NOT NULL,
	"input" text NOT NULL,
	"output" text,
	"error" text,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL,
	"startedAt" timestamp with time zone,
	"completedAt" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "AgentTool" (
	"id" text PRIMARY KEY NOT NULL,
	"agentConfigId" text NOT NULL,
	"toolId" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "AuditLog" (
	"id" text PRIMARY KEY NOT NULL,
	"organizationId" text NOT NULL,
	"userId" text NOT NULL,
	"action" "ActionType" NOT NULL,
	"resourceType" "ResourceType" NOT NULL,
	"resourceId" text,
	"metadata" text,
	"ipAddress" text,
	"userAgent" text,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "Channel" (
	"id" text PRIMARY KEY NOT NULL,
	"organizationId" text NOT NULL,
	"name" text NOT NULL,
	"type" "ChannelType" NOT NULL,
	"encryptedConfig" text NOT NULL,
	"isActive" boolean DEFAULT true NOT NULL,
	"status" "ChannelStatus" DEFAULT 'INACTIVE' NOT NULL,
	"lastTestedAt" timestamp with time zone,
	"errorMessage" text,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL,
	"updatedAt" timestamp with time zone NOT NULL
);
--> statement-breakpoint
CREATE TABLE "DataSource" (
	"id" text PRIMARY KEY NOT NULL,
	"organizationId" text NOT NULL,
	"name" text NOT NULL,
	"type" "DataSourceType" NOT NULL,
	"encryptedConfig" text NOT NULL,
	"fileStoragePath" text,
	"isActive" boolean DEFAULT true NOT NULL,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL,
	"updatedAt" timestamp with time zone NOT NULL
);
--> statement-breakpoint
CREATE TABLE "Invoice" (
	"id" text PRIMARY KEY NOT NULL,
	"organizationId" text NOT NULL,
	"stripeInvoiceId" text NOT NULL,
	"number" text,
	"status" "InvoiceStatus" NOT NULL,
	"amountDue" integer NOT NULL,
	"amountPaid" integer NOT NULL,
	"currency" text DEFAULT 'usd' NOT NULL,
	"created" timestamp with time zone NOT NULL,
	"dueDate" timestamp with time zone,
	"pdfUrl" text,
	"hostedInvoiceUrl" text,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL,
	"updatedAt" timestamp with time zone NOT NULL,
	CONSTRAINT "Invoice_stripeInvoiceId_unique" UNIQUE("stripeInvoiceId")
);
--> statement-breakpoint
CREATE TABLE "ModuleSettings" (
	"id" text PRIMARY KEY NOT NULL,
	"organizationId" text NOT NULL,
	"agentsEnabled" boolean DEFAULT true NOT NULL,
	"channelsEnabled" boolean DEFAULT true NOT NULL,
	"dataSourcesEnabled" boolean DEFAULT true NOT NULL,
	"analyticsEnabled" boolean DEFAULT true NOT NULL,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL,
	"updatedAt" timestamp with time zone NOT NULL,
	CONSTRAINT "ModuleSettings_organizationId_unique" UNIQUE("organizationId")
);
--> statement-breakpoint
CREATE TABLE "OAuthState" (
	"id" text PRIMARY KEY NOT NULL,
	"state" text NOT NULL,
	"provider" text NOT NULL,
	"organizationId" text NOT NULL,
	"expiresAt" timestamp with time zone NOT NULL,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "OAuthState_state_unique" UNIQUE("state")
);
--> statement-breakpoint
CREATE TABLE "Organization" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL,
	"plan" "Plan" DEFAULT 'FREE' NOT NULL,
	"stripeCustomerId" text,
	"stripeSubscriptionId" text,
	"subscriptionStatus" "SubscriptionStatus" DEFAULT 'INACTIVE' NOT NULL,
	"currentPeriodStart" timestamp with time zone,
	"currentPeriodEnd" timestamp with time zone,
	"cancelAtPeriodEnd" boolean DEFAULT false NOT NULL,
	"trialEnd" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "OrganizationMember" (
	"userId" text NOT NULL,
	"organizationId" text NOT NULL,
	"role" "Role" DEFAULT 'VIEWER' NOT NULL,
	"assignedAt" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "OrganizationMember_userId_organizationId_pk" PRIMARY KEY("userId","organizationId")
);
--> statement-breakpoint
CREATE TABLE "OrganizationSettings" (
	"id" text PRIMARY KEY NOT NULL,
	"organizationId" text NOT NULL,
	"name" text NOT NULL,
	"metadata" text,
	"timezone" text DEFAULT 'UTC' NOT NULL,
	"locale" text DEFAULT 'en-US' NOT NULL,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL,
	"updatedAt" timestamp with time zone NOT NULL,
	CONSTRAINT "OrganizationSettings_organizationId_unique" UNIQUE("organizationId")
);
--> statement-breakpoint
CREATE TABLE "Otp" (
	"id" text PRIMARY KEY NOT NULL,
	"email" text NOT NULL,
	"otpHash" text NOT NULL,
	"type" "OtpType" NOT NULL,
	"expiresAt" timestamp with time zone NOT NULL,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "PaymentMethod" (
	"id" text PRIMARY KEY NOT NULL,
	"organizationId" text NOT NULL,
	"stripePaymentMethodId" text NOT NULL,
	"type" text NOT NULL,
	"last4" text NOT NULL,
	"brand" text NOT NULL,
	"expMonth" integer NOT NULL,
	"expYear" integer NOT NULL,
	"isDefault" boolean DEFAULT false NOT NULL,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL,
	"updatedAt" timestamp with time zone NOT NULL,
	CONSTRAINT "PaymentMethod_stripePaymentMethodId_unique" UNIQUE("stripePaymentMethodId")
);
--> statement-breakpoint
CREATE TABLE "SecuritySettings" (
	"id" text PRIMARY KEY NOT NULL,
	"organizationId" text NOT NULL,
	"sessionTimeout" integer DEFAULT 900 NOT NULL,
	"passwordMinLength" integer DEFAULT 8 NOT NULL,
	"requireMFA" boolean DEFAULT false NOT NULL,
	"allowedIPs" text,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL,
	"updatedAt" timestamp with time zone NOT NULL,
	CONSTRAINT "SecuritySettings_organizationId_unique" UNIQUE("organizationId")
);
--> statement-breakpoint
CREATE TABLE "Session" (
	"id" text PRIMARY KEY NOT NULL,
	"userId" text NOT NULL,
	"refreshToken" text NOT NULL,
	"expiresAt" timestamp with time zone NOT NULL,
	"revokedAt" timestamp with time zone,
	"userAgent" text,
	"ipAddress" text,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "Session_refreshToken_unique" UNIQUE("refreshToken")
);
--> statement-breakpoint
CREATE TABLE "Tool" (
	"id" text PRIMARY KEY NOT NULL,
	"organizationId" text NOT NULL,
	"name" text NOT NULL,
	"type" "ToolType" NOT NULL,
	"encryptedConfig" text NOT NULL,
	"isActive" boolean DEFAULT true NOT NULL,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL,
	"updatedAt" timestamp with time zone NOT NULL
);
--> statement-breakpoint
CREATE TABLE "User" (
	"id" text PRIMARY KEY NOT NULL,
	"email" text NOT NULL,
	"password" text NOT NULL,
	"name" text,
	"isActive" boolean DEFAULT true NOT NULL,
	"deactivatedAt" timestamp with time zone,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "User_email_unique" UNIQUE("email")
);
--> statement-breakpoint
ALTER TABLE "AgentChannel" ADD CONSTRAINT "AgentChannel_agentConfigId_AgentConfig_id_fk" FOREIGN KEY ("agentConfigId") REFERENCES "public"."AgentConfig"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "AgentChannel" ADD CONSTRAINT "AgentChannel_channelId_Channel_id_fk" FOREIGN KEY ("channelId") REFERENCES "public"."Channel"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "AgentConfig" ADD CONSTRAINT "AgentConfig_organizationId_Organization_id_fk" FOREIGN KEY ("organizationId") REFERENCES "public"."Organization"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "AgentDataSource" ADD CONSTRAINT "AgentDataSource_agentConfigId_AgentConfig_id_fk" FOREIGN KEY ("agentConfigId") REFERENCES "public"."AgentConfig"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "AgentDataSource" ADD CONSTRAINT "AgentDataSource_dataSourceId_DataSource_id_fk" FOREIGN KEY ("dataSourceId") REFERENCES "public"."DataSource"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "AgentExecution" ADD CONSTRAINT "AgentExecution_userId_User_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "AgentExecution" ADD CONSTRAINT "AgentExecution_organizationId_Organization_id_fk" FOREIGN KEY ("organizationId") REFERENCES "public"."Organization"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "AgentTool" ADD CONSTRAINT "AgentTool_agentConfigId_AgentConfig_id_fk" FOREIGN KEY ("agentConfigId") REFERENCES "public"."AgentConfig"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "AgentTool" ADD CONSTRAINT "AgentTool_toolId_Tool_id_fk" FOREIGN KEY ("toolId") REFERENCES "public"."Tool"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "AuditLog" ADD CONSTRAINT "AuditLog_organizationId_Organization_id_fk" FOREIGN KEY ("organizationId") REFERENCES "public"."Organization"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "AuditLog" ADD CONSTRAINT "AuditLog_userId_User_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "Channel" ADD CONSTRAINT "Channel_organizationId_Organization_id_fk" FOREIGN KEY ("organizationId") REFERENCES "public"."Organization"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "DataSource" ADD CONSTRAINT "DataSource_organizationId_Organization_id_fk" FOREIGN KEY ("organizationId") REFERENCES "public"."Organization"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "Invoice" ADD CONSTRAINT "Invoice_organizationId_Organization_id_fk" FOREIGN KEY ("organizationId") REFERENCES "public"."Organization"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ModuleSettings" ADD CONSTRAINT "ModuleSettings_organizationId_Organization_id_fk" FOREIGN KEY ("organizationId") REFERENCES "public"."Organization"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "OrganizationMember" ADD CONSTRAINT "OrganizationMember_userId_User_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "OrganizationMember" ADD CONSTRAINT "OrganizationMember_organizationId_Organization_id_fk" FOREIGN KEY ("organizationId") REFERENCES "public"."Organization"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "OrganizationSettings" ADD CONSTRAINT "OrganizationSettings_organizationId_Organization_id_fk" FOREIGN KEY ("organizationId") REFERENCES "public"."Organization"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "PaymentMethod" ADD CONSTRAINT "PaymentMethod_organizationId_Organization_id_fk" FOREIGN KEY ("organizationId") REFERENCES "public"."Organization"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "SecuritySettings" ADD CONSTRAINT "SecuritySettings_organizationId_Organization_id_fk" FOREIGN KEY ("organizationId") REFERENCES "public"."Organization"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "Session" ADD CONSTRAINT "Session_userId_User_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "Tool" ADD CONSTRAINT "Tool_organizationId_Organization_id_fk" FOREIGN KEY ("organizationId") REFERENCES "public"."Organization"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "AgentChannel_agentConfigId_channelId_key" ON "AgentChannel" USING btree ("agentConfigId","channelId");--> statement-breakpoint
CREATE UNIQUE INDEX "AgentConfig_organizationId_agentType_key" ON "AgentConfig" USING btree ("organizationId","agentType");--> statement-breakpoint
CREATE INDEX "AgentConfig_organizationId_idx" ON "AgentConfig" USING btree ("organizationId");--> statement-breakpoint
CREATE UNIQUE INDEX "AgentDataSource_agentConfigId_dataSourceId_key" ON "AgentDataSource" USING btree ("agentConfigId","dataSourceId");--> statement-breakpoint
CREATE INDEX "AgentExecution_organizationId_idx" ON "AgentExecution" USING btree ("organizationId");--> statement-breakpoint
CREATE INDEX "AgentExecution_userId_idx" ON "AgentExecution" USING btree ("userId");--> statement-breakpoint
CREATE INDEX "AgentExecution_agentType_idx" ON "AgentExecution" USING btree ("agentType");--> statement-breakpoint
CREATE INDEX "AgentExecution_status_idx" ON "AgentExecution" USING btree ("status");--> statement-breakpoint
CREATE INDEX "AgentExecution_organizationId_createdAt_idx" ON "AgentExecution" USING btree ("organizationId","createdAt");--> statement-breakpoint
CREATE UNIQUE INDEX "AgentTool_agentConfigId_toolId_key" ON "AgentTool" USING btree ("agentConfigId","toolId");--> statement-breakpoint
CREATE INDEX "AuditLog_organizationId_idx" ON "AuditLog" USING btree ("organizationId");--> statement-breakpoint
CREATE INDEX "AuditLog_userId_idx" ON "AuditLog" USING btree ("userId");--> statement-breakpoint
CREATE INDEX "AuditLog_action_idx" ON "AuditLog" USING btree ("action");--> statement-breakpoint
CREATE INDEX "AuditLog_resourceType_idx" ON "AuditLog" USING btree ("resourceType");--> statement-breakpoint
CREATE INDEX "AuditLog_createdAt_idx" ON "AuditLog" USING btree ("createdAt");--> statement-breakpoint
CREATE INDEX "AuditLog_organizationId_createdAt_idx" ON "AuditLog" USING btree ("organizationId","createdAt");--> statement-breakpoint
CREATE INDEX "Channel_organizationId_idx" ON "Channel" USING btree ("organizationId");--> statement-breakpoint
CREATE INDEX "DataSource_organizationId_idx" ON "DataSource" USING btree ("organizationId");--> statement-breakpoint
CREATE INDEX "Invoice_organizationId_idx" ON "Invoice" USING btree ("organizationId");--> statement-breakpoint
CREATE INDEX "Invoice_stripeInvoiceId_idx" ON "Invoice" USING btree ("stripeInvoiceId");--> statement-breakpoint
CREATE INDEX "Invoice_status_idx" ON "Invoice" USING btree ("status");--> statement-breakpoint
CREATE INDEX "Invoice_created_idx" ON "Invoice" USING btree ("created");--> statement-breakpoint
CREATE INDEX "OAuthState_state_expiresAt_idx" ON "OAuthState" USING btree ("state","expiresAt");--> statement-breakpoint
CREATE UNIQUE INDEX "Organization_stripeCustomerId_key" ON "Organization" USING btree ("stripeCustomerId");--> statement-breakpoint
CREATE UNIQUE INDEX "Organization_stripeSubscriptionId_key" ON "Organization" USING btree ("stripeSubscriptionId");--> statement-breakpoint
CREATE INDEX "Organization_stripeCustomerId_idx" ON "Organization" USING btree ("stripeCustomerId");--> statement-breakpoint
CREATE INDEX "Organization_subscriptionStatus_idx" ON "Organization" USING btree ("subscriptionStatus");--> statement-breakpoint
CREATE UNIQUE INDEX "Otp_email_type_key" ON "Otp" USING btree ("email","type");--> statement-breakpoint
CREATE INDEX "Otp_email_type_idx" ON "Otp" USING btree ("email","type");--> statement-breakpoint
CREATE INDEX "PaymentMethod_organizationId_idx" ON "PaymentMethod" USING btree ("organizationId");--> statement-breakpoint
CREATE INDEX "PaymentMethod_stripePaymentMethodId_idx" ON "PaymentMethod" USING btree ("stripePaymentMethodId");--> statement-breakpoint
CREATE INDEX "Tool_organizationId_idx" ON "Tool" USING btree ("organizationId");--> statement-breakpoint
CREATE INDEX "User_isActive_idx" ON "User" USING btree ("isActive");