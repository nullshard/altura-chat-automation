'use client';

import React, { Suspense } from 'react';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'next/navigation';
import TabSwitcher from './components/TabSwitcher';
import { AuditLogsTab } from './tabs/AuditLogsTab';
import { UsersTab } from './tabs/UsersTab';
import { RolesTab } from './tabs/RolesTab';
import { CompaniesTab } from './tabs/CompaniesTab';
import { SettingsTab } from './tabs/SettingsTab';
import { ModulesTab } from './tabs/ModulesTab';
import HelloUser from '@/app/components/HelloUser/hello';

export interface TabItem {
  tab: string;
  label: string;
  title?: string;
  subTitle?: string;
  component: React.ReactNode;
}

function AdminContent() {
  const { t } = useTranslation();
  const searchParams = useSearchParams();

  // Get active tab from URL, fallback to 'users'
  const activeTab = searchParams.get('tab') || 'users';

  const TABS: TabItem[] = [
    {
      tab: 'users',
      label: t('tabs.users'),
      title: 'System Administration',
      subTitle: 'Manage system settings, users, and platform configuration.',
      component: <UsersTab />,
    },
    {
      tab: 'roles',
      label: t('tabs.roles'),
      title: 'System Administration',
      subTitle: 'Define and manage user roles and permissions.',
      component: <RolesTab />,
    },
    {
      tab: 'companies',
      label: t('tabs.companies'),
      title: 'Company management',
      subTitle: 'Create, edit, and manage companies and their configurations.',
      component: <CompaniesTab />,
    },
    {
      tab: 'settings',
      label: t('tabs.settings'),
      title: 'System Settings',
      subTitle: 'View system activity and user actions.',
      component: <SettingsTab />,
    },
    {
      tab: 'modules',
      label: t('tabs.modules'),
      title: 'Modules Management',
      subTitle: 'Configure and manage system modules and their permissions.',
      component: <ModulesTab />,
    },
    {
      tab: 'audit',
      label: t('tabs.audit'),
      title: 'Audit Logs',
      subTitle: 'View system activity and user actions.',
      component: <AuditLogsTab />,
    },
  ];

  const activeContent = TABS.find((tab) => tab.tab === activeTab)?.component;

  return (
    <div className="p-6 bg-surface min-h-[calc(100dvh-4rem)]">
      <HelloUser name={'Carlos'} />

      <div className="pt-8">
        {TABS.find((tab) => tab.tab === activeTab) && (
          <div className="mb-4 font-space-grotesk">
            <h1 className="text-lg font-bold capitalize">
              {TABS.find((tab) => tab.tab === activeTab)?.title}
            </h1>
            <p className="text-gray-600 text-sm font-manrope">
              {TABS.find((tab) => tab.tab === activeTab)?.subTitle}
            </p>
          </div>
        )}
      </div>
      <div className="sticky top-16 z-20 bg-surface">
        <TabSwitcher tabs={TABS} activeTab={activeTab} />
      </div>
      <div className="py-6">{activeContent}</div>
    </div>
  );
}

// Wrap in Suspense to handle useSearchParams() during build-time
export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <AdminContent />
    </Suspense>
  );
}
