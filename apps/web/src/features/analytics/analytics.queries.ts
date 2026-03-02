import { useQuery } from '@tanstack/react-query';
import { analyticsApi, type GetAnalyticsQuery } from '@/lib/api/analytics';
import { analyticsKeys } from './analytics.keys';

export const useAnalyticsSummary = () => {
  return useQuery({
    queryKey: analyticsKeys.summary(),
    queryFn: () => analyticsApi.getSummary(),
  });
};

export const useAnalyticsMetrics = (query: GetAnalyticsQuery = {}) => {
  const key = JSON.stringify(query || {});
  return useQuery({
    queryKey: analyticsKeys.metrics(key),
    queryFn: () => analyticsApi.getMetrics(query),
  });
};

export const useExecutionsOverTime = (query: GetAnalyticsQuery = {}) => {
  const key = JSON.stringify(query || {});
  return useQuery({
    queryKey: analyticsKeys.executionsOverTime(key),
    queryFn: () => analyticsApi.getExecutionsOverTime(query),
  });
};
