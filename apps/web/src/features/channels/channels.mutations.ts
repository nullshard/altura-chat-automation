import { useMutation, useQueryClient } from '@tanstack/react-query';
import { channelsApi, type CreateChannelBody, type UpdateChannelBody } from '@/lib/api/channels';
import { channelsKeys } from './channels.keys';

export const useCreateChannel = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: CreateChannelBody) => channelsApi.create(body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: channelsKeys.list() });
    },
  });
};

export const useUpdateChannel = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (params: { id: string; body: UpdateChannelBody }) =>
      channelsApi.update(params.id, params.body),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: channelsKeys.list() });
      queryClient.invalidateQueries({ queryKey: channelsKeys.detail(id) });
    },
  });
};

export const useDeleteChannel = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => channelsApi.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: channelsKeys.list() });
    },
  });
};

export const useTestChannel = () => {
  return useMutation({
    mutationFn: (id: string) => channelsApi.test(id),
  });
};

export const useValidateChannel = () => {
  return useMutation({
    mutationFn: channelsApi.validate,
  });
};
