ALTER TABLE "User" DROP CONSTRAINT "User_email_unique";--> statement-breakpoint
ALTER TABLE "User" ALTER COLUMN "email" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "User" ADD COLUMN "fullName" text;--> statement-breakpoint
ALTER TABLE "User" ADD COLUMN "avatar" text;--> statement-breakpoint
ALTER TABLE "User" ADD COLUMN "updatedAt" timestamp with time zone DEFAULT now() NOT NULL;--> statement-breakpoint
CREATE INDEX "User_email_idx" ON "User" USING btree ("email");--> statement-breakpoint
ALTER TABLE "User" DROP COLUMN "name";