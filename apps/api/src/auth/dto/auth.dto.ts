import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsOptional, IsString, Length, MinLength } from 'class-validator';

/**
 * Email/Password Signup
 */
export class SignupDto {
  @ApiProperty({ example: 'user@example.com', description: 'User email' })
  @IsEmail()
  email: string;

  @ApiProperty({
    example: 'SecurePassword123!',
    description: 'Password (min 8 characters)',
    minLength: 8,
  })
  @IsString()
  @MinLength(8)
  password: string;

  @ApiPropertyOptional({ example: 'John Doe', description: 'Full name' })
  @IsString()
  @IsOptional()
  fullName?: string;
}

/**
 * Email/Password Login
 */
export class LoginDto {
  @ApiProperty({ example: 'user@example.com', description: 'User email' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'SecurePassword123!', description: 'Password' })
  @IsString()
  @IsNotEmpty()
  password: string;
}

/**
 * OTP Signup - Send OTP
 */
export class OtpSignupDto {
  @ApiProperty({ example: 'user@example.com', description: 'Email to send OTP to' })
  @IsEmail()
  email: string;
}

/**
 * OTP Verification
 */
export class VerifyOtpDto {
  @ApiProperty({ example: 'user@example.com', description: 'Email used for OTP' })
  @IsEmail()
  email: string;

  @ApiProperty({
    example: '123456',
    minLength: 6,
    maxLength: 6,
    description: '6-digit OTP code',
  })
  @IsString()
  @Length(6, 6, { message: 'OTP must be 6 digits' })
  otp: string;
}

/**
 * Forgot Password
 */
export class ForgotPasswordDto {
  @ApiProperty({ example: 'user@example.com', description: 'Email to send reset link' })
  @IsEmail()
  email: string;
}

/**
 * Reset Password (handled by Supabase email link, but included for documentation)
 */
export class ResetPasswordDto {
  @ApiProperty({ example: 'NewSecurePassword123!', description: 'New password', minLength: 8 })
  @IsString()
  @MinLength(8)
  password: string;
}

/**
 * Legacy DTOs (kept for backward compatibility during migration)
 */
export class RegisterDto {
  @ApiProperty({ example: 'user@example.com', description: 'User email' })
  @IsEmail()
  email: string;

  @ApiPropertyOptional({ example: 'John Doe', description: 'Display name' })
  @IsString()
  @IsOptional()
  name?: string;
}

export class RefreshDto {
  @ApiProperty({ description: 'Refresh token (usually from cookie)' })
  @IsString()
  @IsNotEmpty()
  refreshToken: string;
}

export class LogoutDto {
  @ApiProperty({ description: 'Refresh token to revoke' })
  @IsString()
  @IsNotEmpty()
  refreshToken: string;
}

export class SendRegistrationOtpDto {
  @ApiProperty({ example: 'user@example.com', description: 'Email to send OTP to' })
  @IsEmail()
  email: string;
}

export class VerifyRegistrationOtpDto {
  @ApiProperty({ example: 'user@example.com', description: 'Email used for OTP' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: '123456', minLength: 6, maxLength: 6, description: '6-digit OTP' })
  @IsString()
  @Length(6, 6, { message: 'OTP must be 6 digits' })
  otp: string;

  @ApiPropertyOptional({ example: 'John Doe', description: 'Display name' })
  @IsString()
  @IsOptional()
  name?: string;
}
