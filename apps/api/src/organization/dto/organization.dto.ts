import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsEnum, IsEmail } from 'class-validator';
import { Role } from '@repo/drizzle';

export class CreateOrganizationDto {
  @ApiProperty({ example: 'Acme Corp', description: 'Organization name' })
  @IsString()
  @IsNotEmpty()
  name: string;
}

export class AddMemberDto {
  @ApiProperty({ example: 'member@example.com', description: 'Email of user to add' })
  @IsEmail()
  email: string;

  @ApiProperty({ enum: Role, description: 'Member role' })
  @IsEnum(Role)
  role: Role;
}

export class UpdateMemberRoleDto {
  @ApiProperty({ enum: Role, description: 'New role for the member' })
  @IsEnum(Role)
  role: Role;
}
