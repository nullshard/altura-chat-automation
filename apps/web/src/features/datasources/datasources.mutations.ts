import { useMutation, useQueryClient } from '@tanstack/react-query';
import { datasourcesApi } from '@/lib/api/datasources';
import type {
  CreateDataSourceBody,
  UpdateDataSourceBody,
  ValidateDataSourceBody,
  ValidateDataSourceResult,
} from '@/lib/api/datasources';
import { datasourcesKeys } from './datasources.keys';

export function useCreateDataSource() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (body: CreateDataSourceBody) => datasourcesApi.create(body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: datasourcesKeys.list() });
    },
  });
}

export function useUpdateDataSource() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, body }: { id: string; body: UpdateDataSourceBody }) =>
      datasourcesApi.update(id, body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: datasourcesKeys.list() });
    },
  });
}

export function useRemoveDataSource() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => datasourcesApi.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: datasourcesKeys.list() });
    },
  });
}

export function useTestConnection() {
  return useMutation({
    mutationFn: (id: string) => datasourcesApi.testConnection(id),
  });
}

export function useValidateDataSource() {
  return useMutation<ValidateDataSourceResult, unknown, ValidateDataSourceBody>({
    mutationFn: (body) => datasourcesApi.validate(body),
  });
}

export function useUploadCsv() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, files }: { id: string; files: File[] }) =>
      datasourcesApi.uploadCsv(id, files),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: datasourcesKeys.list() });
      queryClient.invalidateQueries({ queryKey: datasourcesKeys.detail(id) });
    },
  });
}
