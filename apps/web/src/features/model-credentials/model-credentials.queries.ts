import { useQuery } from '@tanstack/react-query';
import { modelCredentialsApi } from '@/lib/api/model-credentials';
import { modelCredentialsKeys } from './model-credentials.keys';

export function useModelCredentials() {
  return useQuery({
    queryKey: modelCredentialsKeys.summary(),
    queryFn: modelCredentialsApi.get,
  });
}
