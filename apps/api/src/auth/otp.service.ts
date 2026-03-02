import { Injectable, BadRequestException } from '@nestjs/common';
import { DrizzleService } from '../drizzle/drizzle.service';
import { otp } from '@repo/drizzle';
import { eq, and } from 'drizzle-orm';
import * as crypto from 'crypto';

const OTP_LENGTH = 6;
const OTP_TTL_MINUTES = 10;
const OTP_SALT = process.env.OTP_PEPPER || 'otp-default-pepper-change-in-production';

export type OtpType = 'REGISTRATION' | 'FORGOT_PASSWORD';

@Injectable()
export class OtpService {
  constructor(private db: DrizzleService) {}

  private generateOtp(): string {
    const digits = '0123456789';
    let result = '';
    const randomBytes = crypto.randomBytes(OTP_LENGTH);
    for (let i = 0; i < OTP_LENGTH; i++) {
      result += digits[randomBytes[i]! % 10];
    }
    return result;
  }

  private hashOtp(otpValue: string): string {
    return crypto.createHmac('sha256', OTP_SALT).update(otpValue).digest('hex');
  }

  private getExpiresAt(): Date {
    const expires = new Date();
    expires.setMinutes(expires.getMinutes() + OTP_TTL_MINUTES);
    return expires;
  }

  async createAndSend(email: string, type: OtpType): Promise<{ expiresInMinutes: number }> {
    const otpValue = this.generateOtp();
    const otpHash = this.hashOtp(otpValue);
    const expiresAt = this.getExpiresAt();
    const emailLower = email.toLowerCase();

    const existing = await this.db.db
      .select()
      .from(otp)
      .where(and(eq(otp.email, emailLower), eq(otp.type, type)))
      .limit(1);

    if (existing.length > 0) {
      await this.db.db
        .update(otp)
        .set({ otpHash, expiresAt })
        .where(and(eq(otp.email, emailLower), eq(otp.type, type)));
    } else {
      await this.db.db.insert(otp).values({
        email: emailLower,
        otpHash,
        type,
        expiresAt,
      });
    }

    await this.sendOtp(email, otpValue, type);
    return { expiresInMinutes: OTP_TTL_MINUTES };
  }

  protected async sendOtp(email: string, otpValue: string, _type: OtpType): Promise<void> {
    if (process.env.NODE_ENV !== 'production') {
      console.log(`[OTP] ${email} (${_type}): ${otpValue}`);
    }
  }

  async verifyAndConsume(email: string, otpValue: string, type: OtpType): Promise<boolean> {
    const emailLower = email.toLowerCase();
    const [record] = await this.db.db
      .select()
      .from(otp)
      .where(and(eq(otp.email, emailLower), eq(otp.type, type)));

    if (!record) {
      throw new BadRequestException('Invalid or expired OTP');
    }

    if (new Date() > record.expiresAt) {
      await this.db.db.delete(otp).where(eq(otp.id, record.id));
      throw new BadRequestException('OTP has expired');
    }

    const inputHash = this.hashOtp(otpValue);
    if (inputHash !== record.otpHash) {
      throw new BadRequestException('Invalid OTP');
    }

    await this.db.db.delete(otp).where(eq(otp.id, record.id));
    return true;
  }
}
