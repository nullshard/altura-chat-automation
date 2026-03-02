'use client';

import { PieChart, Pie, Cell } from 'recharts';
import { useTranslation } from 'react-i18next';
import StatTooltip from '../common/StatToolTip';
import { useAnalyticsMetrics } from '@/features/analytics';

export default function ExecutionStatusChart() {
  const { t } = useTranslation();
  const { data, isLoading } = useAnalyticsMetrics();

  const chartData =
    !data || isLoading
      ? [
          { name: t('analytics.chart.execution.successful'), value: 0, color: '#22c55e' },
          { name: t('analytics.chart.execution.failed'), value: 0, color: '#065f46' },
        ]
      : [
          {
            name: t('analytics.chart.execution.successful'),
            value: Math.round(data.successRate),
            color: '#22c55e',
          },
          {
            name: t('analytics.chart.execution.failed'),
            value: Math.round(data.errorRate),
            color: '#065f46',
          },
        ];

  return (
    <div className="bg-white rounded-xl p-8 shadow-sm">
      <div className="flex justify-between items-center mb-8">
        <h3 className="text-xl font-semibold text-gray-900">
          {t('analytics.chart.execution.title')}
        </h3>
        <StatTooltip content={t('analytics.chart.execution.tooltip')} />
      </div>

      <div className="flex items-center justify-center mb-12">
        <div className="relative">
          <PieChart width={160} height={160}>
            <Pie
              data={chartData}
              dataKey="value"
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={70}
              startAngle={90}
              endAngle={-270}
              paddingAngle={3}
              stroke="none"
            >
              {chartData.map((entry, index) => (
                <Cell key={index} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>

          {chartData.map((entry, index) => {
            const total = chartData.reduce((acc, curr) => acc + curr.value, 0) || 1;
            const percentage = entry.value / total;

            // Calculate previous angles sum
            const prevValueSum = chartData
              .slice(0, index)
              .reduce((acc, curr) => acc + curr.value, 0);

            // Start angle is 90, we go clockwise (subtracting)
            // Each slice spans: (value / total) * 360
            const startAngle = 90 - (prevValueSum / total) * 360;
            const endAngle = startAngle - (entry.value / total) * 360;
            const midAngle = (startAngle + endAngle) / 2;

            // Convert to radians for math functions.
            // Recharts uses standard unit circle approaches but with 90deg start.
            // x = cx + r * cos(-angle_radians)
            // y = cy + r * sin(-angle_radians)
            const RADIAN = Math.PI / 180;
            const radius = 60; // Midpoint between inner 50 and outer 70
            const cx = 80; // half of width 160
            const cy = 80;

            const x = cx + radius * Math.cos(-midAngle * RADIAN);
            const y = cy + radius * Math.sin(-midAngle * RADIAN);

            return (
              <div
                key={entry.name}
                className="absolute bg-white rounded-full px-3 py-1 text-sm font-semibold shadow"
                style={{
                  left: `${x}px`,
                  top: `${y}px`,
                  transform: 'translate(-50%, -50%)',
                }}
              >
                {Math.round(percentage * 100)}%
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex justify-center gap-16">
        <div className="flex items-center gap-3">
          <span className="w-4 h-4 bg-green-500 rounded-full" />
          <span className="text-base text-gray-900">
            {t('analytics.chart.execution.successful')}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="w-4 h-4 bg-emerald-900 rounded-full" />
          <span className="text-base text-gray-900">{t('analytics.chart.execution.failed')}</span>
        </div>
      </div>
    </div>
  );
}
