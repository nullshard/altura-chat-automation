-- CreateEnum
CREATE TYPE "OtpType" AS ENUM ('REGISTRATION', 'FORGOT_PASSWORD');

-- CreateTable
CREATE TABLE "Otp" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "otpHash" TEXT NOT NULL,
    "type" "OtpType" NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Otp_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Otp_email_type_key" ON "Otp"("email", "type");

-- CreateIndex
CREATE INDEX "Otp_email_type_idx" ON "Otp"("email", "type");
