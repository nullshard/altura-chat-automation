import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { OrganizationRepository } from './organization.repository';
import { Role } from '@repo/drizzle';
import { GetMembersResponseDto } from './dto/member.dto';
import { InviteMemberDto } from './dto/member-actions.dto';

@Injectable()
export class OrganizationService {
  constructor(private readonly orgRepo: OrganizationRepository) {}

  async createOrganization(name: string, userId: string) {
    const org = await this.orgRepo.createOrganization(name);
    if (!org) throw new NotFoundException('Failed to create organization');

    await this.orgRepo.addMember({
      userId,
      organizationId: org.id,
      role: 'ADMIN',
    } as any);

    return this.orgRepo.findOrganizationById(org.id);
  }

  async getUserOrganizations(userId: string) {
    const members = await this.orgRepo.findMembersByUserId(userId);
    return members.map((m) => ({
      id: m.organizationId,
      name: m.organization!.name,
      role: m.role,
    }));
  }

  async getOrganizationById(organizationId: string) {
    return this.orgRepo.findOrganizationById(organizationId);
  }

  async addMember(organizationId: string, email: string, role: Role) {
    const u = await this.orgRepo.findUserByEmail(email);
    if (!u) throw new NotFoundException('User not found');

    const existing = await this.orgRepo.findMember(organizationId, u.id);
    if (existing) throw new BadRequestException('User is already a member of this organization');

    const member = await this.orgRepo.addMember({
      userId: u.id,
      organizationId,
      role,
    } as any);
    return member!;
  }

  async updateMemberRole(organizationId: string, userId: string, role: Role) {
    const updated = await this.orgRepo.updateMemberRole(organizationId, userId, role);
    return updated!;
  }

  async getMember(organizationId: string, userId: string) {
    return this.orgRepo.findMember(organizationId, userId);
  }

  async getMembers(organizationId: string): Promise<GetMembersResponseDto> {
    const members = await this.orgRepo.findMembersByOrgId(organizationId);

    const membersWithActivity = await Promise.all(
      members.map(async (member) => {
        const executionCount = await this.orgRepo.getUserExecutionCount(
          member.userId,
          organizationId
        );
        const lastEx = await this.orgRepo.getLastExecution(member.userId, organizationId);

        return {
          userId: member.userId,
          email: member.user!.email,
          fullName: member.user!.fullName ?? null,
          role: member.role,
          isActive: member.user!.isActive,
          executionCount: executionCount ?? 0,
          lastActiveAt: lastEx?.createdAt,
          assignedAt: member.assignedAt,
        };
      })
    );

    return {
      members: membersWithActivity,
      total: members.length,
    };
  }

  async removeMember(organizationId: string, userId: string, requestingUserId: string) {
    const adminCount = await this.orgRepo.countAdmins(organizationId);
    const member = await this.orgRepo.findMember(organizationId, userId);
    if (!member) throw new NotFoundException('Member not found');

    if (member.role === 'ADMIN' && adminCount === 1) {
      throw new BadRequestException('Cannot remove the last Admin from organization');
    }
    if (userId === requestingUserId && member.role === 'ADMIN' && adminCount === 1) {
      throw new BadRequestException('Cannot remove yourself as the last Admin');
    }

    await this.orgRepo.removeMember(organizationId, userId);
    return member;
  }

  async inviteMember(organizationId: string, dto: InviteMemberDto) {
    const u = await this.orgRepo.findUserByEmail(dto.email);
    if (!u) {
      throw new BadRequestException('User must register before being added to organization');
    }
    return this.addMember(organizationId, dto.email, dto.role);
  }
}
