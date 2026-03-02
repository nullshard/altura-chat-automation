import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsEnum, IsString, IsOptional } from 'class-validator';
import { Role } from '@repo/drizzle';

export class InviteMemberDto {
  @ApiProperty({ description: 'Email address of user to invite' })
  @IsEmail()
  email: string;

  @ApiProperty({ enum: Role, description: 'Role to assign' })
  @IsEnum(Role)
  role: Role;

  @ApiProperty({ required: false, description: 'Optional invitation message' })
  @IsString()
  @IsOptional()
  invitationMessage?: string;
}

export class RemoveMemberDto {
  @ApiProperty({ required: false, description: 'Reason for removal' })
  @IsString()
  @IsOptional()
  reason?: string;
}

export class DeactivateUserDto {
  @ApiProperty({ required: false, description: 'Reason for deactivation' })
  @IsString()
  @IsOptional()
  reason?: string;
}
