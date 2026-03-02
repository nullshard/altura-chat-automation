import { useQuery } from '@tanstack/react-query';
import { organizationsApi } from '@/lib/api/organizations';
import { organizationsKeys } from './organizations.keys';

export function useOrganizations() {
  return useQuery({
    queryKey: organizationsKeys.list(),
    queryFn: organizationsApi.list,
  });
}

export function useOrganization(id: string | null) {
  return useQuery({
    queryKey: organizationsKeys.detail(id ?? ''),
    queryFn: () => organizationsApi.get(id!),
    enabled: !!id,
  });
}
