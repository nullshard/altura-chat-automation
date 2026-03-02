import { ApiProperty } from '@nestjs/swagger';
import { Role } from '@repo/drizzle';

export class MemberDto {
  @ApiProperty({ description: 'User ID' })
  userId: string;

  @ApiProperty({ description: 'Email address' })
  email: string;

  @ApiProperty({ description: 'User full name', required: false })
  fullName?: string;

  @ApiProperty({ enum: Role, description: 'User role in organization' })
  role: Role;

  @ApiProperty({ description: 'Whether user is active' })
  isActive: boolean;

  @ApiProperty({ description: 'Total execution count' })
  executionCount: number;

  @ApiProperty({ description: 'Last active timestamp', required: false })
  lastActiveAt?: Date;

  @ApiProperty({ description: 'When user was added to organization' })
  assignedAt: Date;
}

export class GetMembersResponseDto {
  @ApiProperty({ type: [MemberDto], description: 'List of members' })
  members: MemberDto[];

  @ApiProperty({ description: 'Total number of members' })
  total: number;
}
