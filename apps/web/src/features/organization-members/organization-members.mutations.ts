import { useMutation, useQueryClient } from '@tanstack/react-query';
import { organizationMembersApi } from '@/lib/api/organization-members';
import type { MemberRole } from '@/lib/api/organization-members';
import { organizationMembersKeys } from './organization-members.keys';

export function useAddMember(organizationId: string | null) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (body: { email: string; role: MemberRole }) =>
      organizationMembersApi.add(organizationId!, body),
    onSuccess: () => {
      if (organizationId) {
        queryClient.invalidateQueries({
          queryKey: organizationMembersKeys.list(organizationId),
        });
      }
    },
  });
}

export function useUpdateMemberRole(organizationId: string | null) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ userId, role }: { userId: string; role: MemberRole }) =>
      organizationMembersApi.updateRole(organizationId!, userId, role),
    onSuccess: () => {
      if (organizationId) {
        queryClient.invalidateQueries({
          queryKey: organizationMembersKeys.list(organizationId),
        });
      }
    },
  });
}

export function useRemoveMember(organizationId: string | null) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (userId: string) => organizationMembersApi.remove(organizationId!, userId),
    onSuccess: () => {
      if (organizationId) {
        queryClient.invalidateQueries({
          queryKey: organizationMembersKeys.list(organizationId),
        });
      }
    },
  });
}
