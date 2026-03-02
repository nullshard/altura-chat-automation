import { useQuery } from '@tanstack/react-query';
import { authApi } from '@/lib/api/auth';
import { authKeys } from './auth.keys';

export function useMe() {
  return useQuery({
    queryKey: authKeys.me(),
    queryFn: authApi.getMe,
    retry: false, // VERY important for auth
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}
