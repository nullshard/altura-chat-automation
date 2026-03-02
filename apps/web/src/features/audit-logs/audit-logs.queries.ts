import { useQuery } from '@tanstack/react-query';
import { auditLogsApi, type GetAuditLogsQuery } from '@/lib/api/audit-logs';
import { auditLogsKeys } from './audit-logs.keys';

export const useAuditLogs = (query: GetAuditLogsQuery = {}) => {
  return useQuery({
    queryKey: auditLogsKeys.list(query),
    queryFn: () => auditLogsApi.list(query),
  });
};

export const useAuditLog = (id: string | null) => {
  return useQuery({
    queryKey: auditLogsKeys.detail(id),
    queryFn: () => auditLogsApi.get(id!),
    enabled: !!id,
  });
};
