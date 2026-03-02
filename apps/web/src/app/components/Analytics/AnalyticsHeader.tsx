'use client';

import { useTranslation } from 'react-i18next';

export default function AnalyticsHeader() {
  const { t } = useTranslation();

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-2">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">
            {t('analytics.header.greeting', { name: 'Carlos' })}
          </h1>
          <p className="text-sm text-gray-500">{t('analytics.header.subtitle')}</p>
        </div>
      </div>
    </div>
  );
}
