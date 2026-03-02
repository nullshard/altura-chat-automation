import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  Patch,
  Delete,
  Req,
  UseGuards,
  UnauthorizedException,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBody,
  ApiParam,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { OrganizationService } from './organization.service';
import { UsersService } from '../users/users.service';
import { CreateOrganizationDto, AddMemberDto, UpdateMemberRoleDto } from './dto/organization.dto';
import { InviteMemberDto, DeactivateUserDto } from './dto/member-actions.dto';
import { GetMembersResponseDto } from './dto/member.dto';
import { UserActivityDto } from './dto/user-activity.dto';
import { Request } from 'express';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '@repo/drizzle';

@ApiTags('Organizations')
@ApiBearerAuth('access_token')
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('organizations')
export class OrganizationController {
  constructor(
    private readonly organizationService: OrganizationService,
    private readonly usersService: UsersService
  ) {}

  @Post()
  @ApiOperation({
    summary: 'Create organization',
    description: 'Create a new organization. Scoped to authenticated user.',
  })
  @ApiBody({ type: CreateOrganizationDto })
  @ApiResponse({ status: 201, description: 'Organization created.', schema: { type: 'object' } })
  async create(@Body() body: CreateOrganizationDto, @Req() req: Request) {
    const user = req['user'];
    if (!user) throw new UnauthorizedException();
    return this.organizationService.createOrganization(body.name, user.id);
  }

  @Get()
  @ApiOperation({
    summary: 'List organizations',
    description: 'Get organizations for the current user.',
  })
  @ApiResponse({ status: 200, description: 'List of organizations.', schema: { type: 'array' } })
  async list(@Req() req: Request) {
    const user = req['user'];
    if (!user) throw new UnauthorizedException();
    return this.organizationService.getUserOrganizations(user.id);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get organization', description: 'Get organization by ID.' })
  @ApiParam({ name: 'id', description: 'Organization ID' })
  @ApiResponse({ status: 200, description: 'Organization.', schema: { type: 'object' } })
  @ApiResponse({ status: 404, description: 'Organization not found.' })
  async get(@Param('id') id: string) {
    return this.organizationService.getOrganizationById(id);
  }

  @Post(':id/members')
  @Roles(Role.ADMIN)
  @ApiOperation({
    summary: 'Add member (ADMIN only)',
    description: 'Add a member to the organization. Requires ADMIN role.',
  })
  @ApiParam({ name: 'id', description: 'Organization ID' })
  @ApiBody({ type: AddMemberDto })
  @ApiResponse({ status: 201, description: 'Member added.', schema: { type: 'object' } })
  @ApiResponse({ status: 403, description: 'Forbidden.' })
  async addMember(@Param('id') id: string, @Body() body: AddMemberDto) {
    return this.organizationService.addMember(id, body.email, body.role);
  }

  @Patch(':id/members/:userId')
  @Roles(Role.ADMIN)
  @ApiOperation({
    summary: 'Update member role (ADMIN only)',
    description: "Update a member's role. Requires ADMIN role.",
  })
  @ApiParam({ name: 'id', description: 'Organization ID' })
  @ApiParam({ name: 'userId', description: 'User ID of the member' })
  @ApiBody({ type: UpdateMemberRoleDto })
  @ApiResponse({ status: 200, description: 'Member role updated.', schema: { type: 'object' } })
  @ApiResponse({ status: 403, description: 'Forbidden.' })
  async updateMember(
    @Param('id') id: string,
    @Param('userId') userId: string,
    @Body() body: UpdateMemberRoleDto
  ) {
    return this.organizationService.updateMemberRole(id, userId, body.role);
  }

  @Get(':id/members')
  @Roles(Role.ADMIN, Role.EDITOR)
  @ApiOperation({ summary: 'List organization members with activity' })
  @ApiParam({ name: 'id', description: 'Organization ID' })
  @ApiResponse({ status: 200, type: GetMembersResponseDto })
  async getMembers(@Param('id') id: string) {
    return this.organizationService.getMembers(id);
  }

  @Delete(':id/members/:userId')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Remove member from organization (Admin only)' })
  @ApiParam({ name: 'id', description: 'Organization ID' })
  @ApiParam({ name: 'userId', description: 'User ID to remove' })
  @ApiResponse({ status: 200, description: 'Member removed' })
  async removeMember(
    @Param('id') id: string,
    @Param('userId') userId: string,
    @Req() req: Request
  ) {
    const requestingUserId = req['user'].id;
    return this.organizationService.removeMember(id, userId, requestingUserId);
  }

  @Post(':id/members/invite')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Invite member to organization (Admin only)' })
  @ApiParam({ name: 'id', description: 'Organization ID' })
  @ApiBody({ type: InviteMemberDto })
  @ApiResponse({ status: 201, description: 'Member invited' })
  async inviteMember(@Param('id') id: string, @Body() dto: InviteMemberDto) {
    return this.organizationService.inviteMember(id, dto);
  }

  @Patch(':id/members/:userId/deactivate')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Deactivate user (Admin only)' })
  @ApiParam({ name: 'id', description: 'Organization ID' })
  @ApiParam({ name: 'userId', description: 'User ID to deactivate' })
  @ApiBody({ type: DeactivateUserDto })
  @ApiResponse({ status: 200, description: 'User deactivated' })
  async deactivateUser(@Param('userId') userId: string, @Body() dto: DeactivateUserDto) {
    return this.usersService.deactivateUser(userId, dto.reason);
  }

  @Patch(':id/members/:userId/activate')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Activate user (Admin only)' })
  @ApiParam({ name: 'id', description: 'Organization ID' })
  @ApiParam({ name: 'userId', description: 'User ID to activate' })
  @ApiResponse({ status: 200, description: 'User activated' })
  async activateUser(@Param('userId') userId: string) {
    return this.usersService.activateUser(userId);
  }

  @Get(':id/members/:userId/activity')
  @Roles(Role.ADMIN, Role.EDITOR)
  @ApiOperation({ summary: 'Get user activity summary' })
  @ApiParam({ name: 'id', description: 'Organization ID' })
  @ApiParam({ name: 'userId', description: 'User ID' })
  @ApiResponse({ status: 200, type: UserActivityDto })
  async getUserActivity(@Param('id') id: string, @Param('userId') userId: string) {
    return this.usersService.getUserActivity(userId, id);
  }
}
