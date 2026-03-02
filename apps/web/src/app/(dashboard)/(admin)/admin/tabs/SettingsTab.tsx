'use client';

import React from 'react';
import { ChevronDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Switch from '@/app/components/Switches/ToggleSwitch';

export function SettingsTab() {
  const { t } = useTranslation();
  const [is2FAEnabled, setIs2FAEnabled] = React.useState(false);

  return (
    <section className="">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-900">{t('settings.title')}</h2>
        <p className="text-sm text-gray-500">{t('settings.subtitle')}</p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* General Settings */}
        <div className="rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">{t('settings.general')}</h3>

          <div className="space-y-5">
            {/* System Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('settings.systemName')} <span className="text-green-600">*</span>
              </label>
              <div className="relative">
                <select
                  className="w-full appearance-none rounded-md border border-gray-300 bg-white px-3 py-2 pr-10 text-sm text-gray-900 focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500"
                  defaultValue="OneSource Platform"
                >
                  <option>OneSource Platform</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              </div>
            </div>

            {/* Default Language */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('settings.language')} <span className="text-green-600">*</span>
              </label>
              <div className="relative">
                <select
                  className="w-full appearance-none rounded-md border border-gray-300 bg-white px-3 py-2 pr-10 text-sm text-gray-900 focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500"
                  defaultValue="English"
                >
                  <option>English</option>
                  <option>Español</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              </div>
            </div>
          </div>
        </div>

        {/* Security Settings */}
        <div className="rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">{t('settings.security')}</h3>

          <div className="space-y-6">
            {/* 2FA */}
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">{t('settings.twoFactor')}</span>
              <Switch onChange={() => setIs2FAEnabled(!is2FAEnabled)} enabled={is2FAEnabled} />
            </div>

            {/* Session Timeout */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('settings.sessionTimeout')} <span className="text-green-600">*</span>
              </label>
              <div className="relative">
                <select
                  className="w-full appearance-none rounded-md border border-gray-300 bg-white px-3 py-2 pr-10 text-sm text-gray-900 focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500"
                  defaultValue="30"
                >
                  <option value="15">15 min</option>
                  <option value="30">30 min</option>
                  <option value="60">60 min</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
