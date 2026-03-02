import { useQuery } from '@tanstack/react-query';
import { datasourcesApi } from '@/lib/api/datasources';
import { datasourcesKeys } from './datasources.keys';

export function useConnectors() {
  return useQuery({
    queryKey: datasourcesKeys.connectors(),
    queryFn: datasourcesApi.getConnectors,
  });
}

export function useDataSources() {
  return useQuery({
    queryKey: datasourcesKeys.list(),
    queryFn: datasourcesApi.list,
  });
}
