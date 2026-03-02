import { axiosClient } from './axiosClient';

export type ActionType = 'CREATE' | 'UPDATE' | 'DELETE' | 'EXECUTE' | 'LOGIN' | 'LOGOUT';

export type ResourceType =
  | 'AGENT'
  | 'DATASOURCE'
  | 'CHANNEL'
  | 'EXECUTION'
  | 'USER'
  | 'ORGANIZATION';

export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  action: ActionType;
  resourceType: ResourceType;
  resourceId?: string;
  createdAt: string;
}

export interface AuditLogDetail extends AuditLog {
  metadata?: Record<string, unknown>;
  ipAddress?: string;
  userAgent?: string;
}

export interface GetAuditLogsQuery {
  userId?: string;
  action?: ActionType;
  resourceType?: ResourceType;
  startDate?: string;
  endDate?: string;
  page?: number;
  limit?: number;
}

export interface AuditLogsResponse {
  data: AuditLog[];
  total: number;
  page: number;
  limit: number;
}

export const auditLogsApi = {
  list: async (query: GetAuditLogsQuery = {}): Promise<AuditLogsResponse> => {
    const params = new URLSearchParams();
    if (query.userId) params.set('userId', query.userId);
    if (query.action) params.set('action', query.action);
    if (query.resourceType) params.set('resourceType', query.resourceType);
    if (query.startDate) params.set('startDate', query.startDate);
    if (query.endDate) params.set('endDate', query.endDate);
    if (query.page != null) params.set('page', String(query.page));
    if (query.limit != null) params.set('limit', String(query.limit));
    const res = await axiosClient.get<AuditLogsResponse>(
      `/audit-logs${params.toString() ? `?${params.toString()}` : ''}`
    );
    return res.data;
  },

  get: async (id: string): Promise<AuditLogDetail> => {
    const res = await axiosClient.get<AuditLogDetail>(`/audit-logs/${id}`);
    return res.data;
  },
};
