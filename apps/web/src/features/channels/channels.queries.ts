import { useQuery } from '@tanstack/react-query';
import { channelsApi } from '@/lib/api';
import { channelsKeys } from './channels.keys';

export const useChannels = () => {
  return useQuery({
    queryKey: channelsKeys.list(),
    queryFn: () => channelsApi.list(),
  });
};

export const useChannel = (id: string | null) => {
  return useQuery({
    queryKey: channelsKeys.detail(id),
    queryFn: () => channelsApi.get(id!),
    enabled: !!id,
  });
};

export const useChannelProviders = () => {
  return useQuery({
    queryKey: channelsKeys.providers(),
    queryFn: () => channelsApi.providers(),
  });
};
