import type { GetAuditLogsQuery } from '@/lib/api/audit-logs';

export const auditLogsKeys = {
  all: ['audit-logs'] as const,
  list: (query: GetAuditLogsQuery) => [...auditLogsKeys.all, 'list', query] as const,
  detail: (id: string | null) => [...auditLogsKeys.all, 'detail', id] as const,
};
