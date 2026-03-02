'use client';

import AnalyticsHeader from '@/app/components/Analytics/AnalyticsHeader';
import ConversationalChart from '@/app/components/Analytics/ConversationsChart';
import ExecutionStatusChart from '@/app/components/Analytics/ExecutionStatusChart';
import StatsCards from '@/app/components/Analytics/StatsCards';
import TimeRangeSelector from '@/app/components/Analytics/TimeRangeSelector';
import TrendingTopics from '@/app/components/Analytics/TrendingTopics';
import { useAnalyticsMetrics, useExecutionsOverTime } from '@/features/analytics';

export default function Analytics() {
  // For now, use default analytics range (backend decides). TimeRangeSelector remains UI-only.
  const { data: executionsOverTime } = useExecutionsOverTime({ interval: 'daily' });
  const { data: metrics } = useAnalyticsMetrics({});

  const conversationData =
    executionsOverTime?.map((p) => ({
      month: p.date,
      value: p.count,
    })) ?? [];

  const trendingTopics =
    metrics?.topAgents.map((a) => ({
      name: a.agentType,
      value: Math.round(a.successRate),
    })) ?? [];

  const trendData =
    metrics?.errorTrends.map((e) => ({
      name: e.date,
      value: e.errorRate,
    })) ?? [];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <AnalyticsHeader />

      {/* Time Range Selector */}
      <TimeRangeSelector />

      {/* Stats Cards */}
      <StatsCards />

      {/* Charts Row */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        {/* Conversations Over Time */}
        <ConversationalChart data={conversationData} />

        {/* Execution Status */}
        <ExecutionStatusChart />
      </div>

      {/* Trending Topics */}
      <TrendingTopics topics={trendingTopics} trendData={trendData} />
    </div>
  );
}
