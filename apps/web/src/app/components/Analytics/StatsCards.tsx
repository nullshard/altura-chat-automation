'use client';

import { HelpCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import * as Tooltip from '@radix-ui/react-tooltip';
import { useAnalyticsSummary } from '@/features/analytics';

export default function StatsCards() {
  const { t } = useTranslation();
  const { data, isLoading } = useAnalyticsSummary();

  const StatTooltip = ({ content }: { content: string }) => (
    <Tooltip.Provider delayDuration={200}>
      <Tooltip.Root>
        <Tooltip.Trigger asChild>
          <button className="cursor-help outline-none">
            <HelpCircle className="w-4 h-4 text-gray-400 hover:text-gray-600 transition-colors" />
          </button>
        </Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Content
            sideOffset={5}
            className="z-50 overflow-hidden rounded-md bg-gray-900 px-3 py-1.5 text-xs text-white animate-in fade-in zoom-in duration-200"
          >
            {content}
            <Tooltip.Arrow className="fill-gray-900" />
          </Tooltip.Content>
        </Tooltip.Portal>
      </Tooltip.Root>
    </Tooltip.Provider>
  );

  return (
    <div className="grid grid-cols-4 gap-4 mb-6">
      {/* Total Agents */}
      <div className="bg-white rounded-xl p-5 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs text-gray-500 uppercase">
            {t('analytics.stats.totalAgents')}
          </span>
          <StatTooltip content={t('analytics.tooltips.totalAgents')} />
        </div>
        <div className="text-3xl font-bold text-gray-900 mb-1">
          {/* Placeholder for total agents – backend doesn't expose this yet */}
          {isLoading ? '—' : '—'}
        </div>
      </div>

      {/* Total Executions */}
      <div className="bg-white rounded-xl p-5 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs text-gray-500 uppercase">
            {t('analytics.stats.totalExecutions')}
          </span>
          <StatTooltip content={t('analytics.tooltips.totalExecutions')} />
        </div>
        <div className="text-3xl font-bold text-gray-900 mb-1">
          {isLoading ? '—' : (data?.totalExecutions ?? 0)}
        </div>
        <div className="text-xs text-green-600 font-medium">+18%</div>
      </div>

      {/* Cost */}
      <div className="bg-white rounded-xl p-5 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs text-gray-500 uppercase">{t('analytics.stats.cost')}</span>
          <StatTooltip content={t('analytics.tooltips.cost')} />
        </div>
        <div className="text-3xl font-bold text-gray-900 mb-1">
          {/* Cost is not available from backend yet */}
          {isLoading ? '—' : '$0.00'}
        </div>
        <div className="text-xs text-green-600 font-medium">+24%</div>
      </div>

      {/* Errors */}
      <div className="bg-white rounded-xl p-5 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs text-gray-500 uppercase">{t('analytics.stats.errors')}</span>
          <StatTooltip content={t('analytics.tooltips.errors')} />
        </div>
        <div className="text-3xl font-bold text-gray-900 mb-1">
          {isLoading ? '—' : (data?.errorCount ?? 0)}
        </div>
        <div className="text-xs text-red-600 font-medium">-8%</div>
      </div>
    </div>
  );
}
