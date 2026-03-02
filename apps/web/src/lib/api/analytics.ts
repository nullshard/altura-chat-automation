import { axiosClient } from './axiosClient';

export interface ExecutionSummary {
  totalExecutions: number;
  currentMonthExecutions: number;
  successCount: number;
  errorCount: number;
  lastExecutionAt: string | null;
}

export interface ExecutionsOverTimePoint {
  date: string;
  count: number;
  successCount: number;
  errorCount: number;
}

export interface TopAgent {
  agentType: string;
  count: number;
  successRate: number;
}

export interface ErrorTrend {
  date: string;
  errorCount: number;
  errorRate: number;
}

export interface AnalyticsMetrics {
  totalExecutions: number;
  successRate: number;
  errorRate: number;
  averageDuration: number;
  topAgents: TopAgent[];
  executionsOverTime: ExecutionsOverTimePoint[];
  errorTrends: ErrorTrend[];
}

export interface GetAnalyticsQuery {
  startDate?: string;
  endDate?: string;
  agentType?: string;
  status?: string;
  interval?: 'daily' | 'weekly';
}

export const analyticsApi = {
  getSummary: async (): Promise<ExecutionSummary> => {
    const res = await axiosClient.get<ExecutionSummary>('/analytics/summary');
    return res.data;
  },

  getExecutionsOverTime: async (
    query: GetAnalyticsQuery = {}
  ): Promise<ExecutionsOverTimePoint[]> => {
    const res = await axiosClient.get<ExecutionsOverTimePoint[]>(
      '/analytics/executions-over-time',
      {
        params: query,
      }
    );
    return res.data;
  },

  getMetrics: async (query: GetAnalyticsQuery = {}): Promise<AnalyticsMetrics> => {
    const res = await axiosClient.get<AnalyticsMetrics>('/analytics/metrics', {
      params: query,
    });
    return res.data;
  },
};
