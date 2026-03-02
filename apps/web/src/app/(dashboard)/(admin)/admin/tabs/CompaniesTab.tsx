'use client';

import React, { useState } from 'react';
import Table from '@/app/components/Table/Table';
import { Edit2Icon, Plus } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useOrganizations, useCreateOrganization } from '@/features/organizations';
type CompanyRow = Record<string, unknown> & { id: string; company: string; legal: string };
import Modal from '@/app/components/Modal/Modal';

export function CompaniesTab() {
  const { t } = useTranslation();
  const { data: organizations, isLoading, isError, refetch } = useOrganizations();
  const createMutation = useCreateOrganization();
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [newName, setNewName] = useState('');

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const name = newName.trim();
    if (!name) return;
    try {
      await createMutation.mutateAsync(name);
      setNewName('');
      setIsCreateOpen(false);
    } catch {
      // Error shown in form
    }
  };

  const columns = [
    { key: 'company', header: t('companies.company') },
    { key: 'legal', header: t('companies.legal') },
    {
      key: 'status',
      header: t('companies.status'),
      render: () => (
        <span className="px-2 py-0.5 rounded-full bg-green-100 text-green-800 text-xs">
          {t('common.active')}
        </span>
      ),
    },
    { key: 'created', header: t('companies.created') },
    {
      key: 'actions',
      header: t('companies.actions'),
      render: () => (
        <button
          type="button"
          className="text-primary-600 cursor-pointer flex items-center justify-center bg-gray-100 hover:bg-white p-2 rounded-full mx-auto"
          aria-label={t('common.edit')}
        >
          <Edit2Icon className="inline" size={16} />
        </button>
      ),
    },
  ];

  const tableData: CompanyRow[] =
    organizations?.map((org) => ({
      id: org.id,
      company: org.name,
      legal: org.role,
      status: 'active',
      created: '—',
      actions: null,
    })) ?? [];

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">{t('tabs.companies')}</h2>
        <button
          type="button"
          onClick={() => setIsCreateOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700"
        >
          <Plus size={18} />
          {t('companies.createCompany')}
        </button>
      </div>

      {isError && (
        <p className="text-sm text-red-500 py-4">
          Failed to load companies.
          <button type="button" onClick={() => refetch()} className="ml-2 underline">
            Retry
          </button>
        </p>
      )}

      <Table<CompanyRow>
        columns={columns}
        data={tableData}
        keyExtractor={(row) => String(row.id)}
        loading={isLoading}
        emptyState={
          !isLoading && !isError && tableData.length === 0 ? (
            <p className="text-gray-500 py-8 text-center">
              No companies yet. Create one to get started.
            </p>
          ) : undefined
        }
      />

      <Modal
        isOpen={isCreateOpen}
        onClose={() => {
          setIsCreateOpen(false);
          setNewName('');
          createMutation.reset();
        }}
        header={
          <div className="p-2 py-3">
            <h2 className="text-lg font-space-grotesk font-semibold">
              {t('companies.createCompany')}
            </h2>
          </div>
        }
        size="sm"
      >
        <form onSubmit={handleCreate} className="p-4 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700">
              {t('companies.company')}
            </label>
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="e.g. Acme Corp"
              className="w-full p-3 bg-[#F3F4F6] border border-gray-200 rounded-lg placeholder:text-gray-400 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
              autoFocus
            />
          </div>
          {createMutation.isError && (
            <p className="text-sm text-red-500">
              {(createMutation.error as Error)?.message ?? 'Failed to create company'}
            </p>
          )}
          <div className="flex gap-2 justify-end">
            <button
              type="button"
              onClick={() => {
                setIsCreateOpen(false);
                setNewName('');
                createMutation.reset();
              }}
              className="px-4 py-2 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50"
            >
              {t('common.cancel')}
            </button>
            <button
              type="submit"
              disabled={createMutation.isPending || !newName.trim()}
              className="px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:pointer-events-none"
            >
              {createMutation.isPending ? 'Creating...' : t('companies.createCompany')}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
