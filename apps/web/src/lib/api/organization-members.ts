import { axiosClient } from './axiosClient';

export type MemberRole = 'ADMIN' | 'EDITOR' | 'VIEWER';

export interface OrganizationMember {
  userId: string;
  email: string;
  fullName?: string;
  role: MemberRole;
  isActive: boolean;
  executionCount: number;
  lastActiveAt?: string;
  assignedAt: string;
}

export interface GetMembersResponse {
  members: OrganizationMember[];
  total: number;
}

export interface AddMemberBody {
  email: string;
  role: MemberRole;
}

export const organizationMembersApi = {
  list: async (organizationId: string): Promise<GetMembersResponse> => {
    const res = await axiosClient.get<GetMembersResponse>(
      `/organizations/${organizationId}/members`
    );
    return res.data;
  },

  add: async (organizationId: string, body: AddMemberBody) => {
    const res = await axiosClient.post(`/organizations/${organizationId}/members`, body);
    return res.data;
  },

  updateRole: async (organizationId: string, userId: string, role: MemberRole) => {
    const res = await axiosClient.patch(`/organizations/${organizationId}/members/${userId}`, {
      role,
    });
    return res.data;
  },

  remove: async (organizationId: string, userId: string) => {
    await axiosClient.delete(`/organizations/${organizationId}/members/${userId}`);
  },
};
