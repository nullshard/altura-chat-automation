CREATE TYPE "public"."DatabaseProvider" AS ENUM('POSTGRES', 'MONGODB');--> statement-breakpoint
CREATE TYPE "public"."ModelProvider" AS ENUM('GEMINI', 'OPENAI');--> statement-breakpoint
CREATE TABLE "DatabaseConfig" (
	"id" text PRIMARY KEY NOT NULL,
	"organizationId" text NOT NULL,
	"provider" "DatabaseProvider" NOT NULL,
	"name" text NOT NULL,
	"encryptedConfig" text NOT NULL,
	"isActive" boolean DEFAULT true NOT NULL,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL,
	"updatedAt" timestamp with time zone NOT NULL
);
--> statement-breakpoint
CREATE TABLE "ModelCredential" (
	"id" text PRIMARY KEY NOT NULL,
	"organizationId" text NOT NULL,
	"provider" "ModelProvider" NOT NULL,
	"name" text,
	"encryptedConfig" text NOT NULL,
	"isActive" boolean DEFAULT true NOT NULL,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL,
	"updatedAt" timestamp with time zone NOT NULL
);
--> statement-breakpoint
ALTER TABLE "AgentConfig" ADD COLUMN "model" text;--> statement-breakpoint
ALTER TABLE "AgentConfig" ADD COLUMN "memory" text;--> statement-breakpoint
ALTER TABLE "DatabaseConfig" ADD CONSTRAINT "DatabaseConfig_organizationId_Organization_id_fk" FOREIGN KEY ("organizationId") REFERENCES "public"."Organization"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ModelCredential" ADD CONSTRAINT "ModelCredential_organizationId_Organization_id_fk" FOREIGN KEY ("organizationId") REFERENCES "public"."Organization"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "DatabaseConfig_organizationId_name_key" ON "DatabaseConfig" USING btree ("organizationId","name");--> statement-breakpoint
CREATE INDEX "DatabaseConfig_organizationId_provider_idx" ON "DatabaseConfig" USING btree ("organizationId","provider");--> statement-breakpoint
CREATE UNIQUE INDEX "ModelCredential_organizationId_provider_key" ON "ModelCredential" USING btree ("organizationId","provider");--> statement-breakpoint
CREATE INDEX "ModelCredential_organizationId_idx" ON "ModelCredential" USING btree ("organizationId");