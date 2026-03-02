import { IsString, IsNumber, IsBoolean, IsEmail } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class EmailSmtpConfigDto {
  @ApiProperty({ example: 'smtp.gmail.com' })
  @IsString()
  host: string;

  @ApiProperty({ example: 587 })
  @IsNumber()
  port: number;

  @ApiProperty({ example: true })
  @IsBoolean()
  secure: boolean;

  @ApiProperty({ example: 'user@example.com' })
  @IsString()
  username: string;

  @ApiProperty({ example: '********' })
  @IsString()
  password: string;

  @ApiProperty({ example: 'noreply@example.com' })
  @IsEmail()
  from: string;
}
