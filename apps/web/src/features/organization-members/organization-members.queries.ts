import { useQuery } from '@tanstack/react-query';
import { organizationMembersApi } from '@/lib/api/organization-members';
import { organizationMembersKeys } from './organization-members.keys';

export function useOrganizationMembers(organizationId: string | null) {
  return useQuery({
    queryKey: organizationMembersKeys.list(organizationId ?? ''),
    queryFn: () => organizationMembersApi.list(organizationId!),
    enabled: !!organizationId,
  });
}
