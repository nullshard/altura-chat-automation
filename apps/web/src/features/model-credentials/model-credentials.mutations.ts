import { useMutation, useQueryClient } from '@tanstack/react-query';
import { modelCredentialsApi, type ModelCredentialsPayload } from '@/lib/api/model-credentials';
import { modelCredentialsKeys } from './model-credentials.keys';

export function useUpsertModelCredentials() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: ModelCredentialsPayload) => modelCredentialsApi.upsert(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: modelCredentialsKeys.summary() });
    },
  });
}
