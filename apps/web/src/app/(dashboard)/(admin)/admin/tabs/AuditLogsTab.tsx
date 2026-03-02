'use client';

import { useState, useMemo } from 'react';
import Table from '@/app/components/Table/Table';
import { useTranslation } from 'react-i18next';
import { useAuditLogs } from '@/features/audit-logs';
import type { AuditLog, ActionType, ResourceType } from '@/lib/api/audit-logs';

const ACTION_CHIP_CLASS: Record<ActionType, string> = {
  CREATE: 'bg-green-100 text-green-800',
  UPDATE: 'bg-blue-100 text-blue-800',
  DELETE: 'bg-red-100 text-red-800',
  EXECUTE: 'bg-purple-100 text-purple-800',
  LOGIN: 'bg-gray-100 text-gray-800',
  LOGOUT: 'bg-gray-100 text-gray-700',
};

function formatTimestamp(createdAt: string): string {
  try {
    const d = new Date(createdAt);
    return d.toLocaleString(undefined, {
      dateStyle: 'short',
      timeStyle: 'medium',
    });
  } catch {
    return String(createdAt);
  }
}

export function AuditLogsTab() {
  const { t } = useTranslation();
  const [page, setPage] = useState(1);
  const [actionFilter, setActionFilter] = useState<ActionType | ''>('');
  const [resourceFilter, setResourceFilter] = useState<ResourceType | ''>('');
  const limit = 20;

  const query = useMemo(
    () => ({
      page,
      limit,
      ...(actionFilter && { action: actionFilter }),
      ...(resourceFilter && { resourceType: resourceFilter }),
    }),
    [page, limit, actionFilter, resourceFilter]
  );

  const { data, isLoading, isError, error } = useAuditLogs(query);

  const columns = useMemo(
    () => [
      {
        key: 'timestamp',
        header: t('audit.time'),
        render: (item: AuditLog) => formatTimestamp(item.createdAt),
      },
      { key: 'userName', header: t('audit.user') },
      {
        key: 'action',
        header: t('audit.action'),
        render: (item: AuditLog) => (
          <span
            className={`px-2 py-0.5 rounded-full text-xs font-medium ${
              ACTION_CHIP_CLASS[item.action] ?? 'bg-gray-100 text-gray-800'
            }`}
          >
            {item.action}
          </span>
        ),
      },
      {
        key: 'details',
        header: t('audit.details'),
        render: (item: AuditLog) =>
          item.resourceId
            ? `${item.resourceType} · ${item.resourceId.slice(0, 8)}…`
            : item.resourceType,
      },
      {
        key: 'ip',
        header: t('audit.ip'),
        render: () => '—',
      },
    ],
    [t]
  );

  const tableData = data?.data ?? [];
  const total = data?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / limit));

  return (
    <div className="">
      <h2 className="text-lg font-semibold mb-4">{t('tabs.audit')}</h2>

      <div className="flex flex-wrap items-center gap-3 mb-4">
        <label className="flex items-center gap-2 text-sm text-gray-700">
          <span>{t('audit.action')}</span>
          <select
            value={actionFilter}
            onChange={(e) => {
              setActionFilter((e.target.value || '') as ActionType | '');
              setPage(1);
            }}
            className="border border-gray-300 rounded-md px-2 py-1.5 text-sm"
          >
            <option value="">All</option>
            <option value="CREATE">CREATE</option>
            <option value="UPDATE">UPDATE</option>
            <option value="DELETE">DELETE</option>
            <option value="EXECUTE">EXECUTE</option>
            <option value="LOGIN">LOGIN</option>
            <option value="LOGOUT">LOGOUT</option>
          </select>
        </label>
        <label className="flex items-center gap-2 text-sm text-gray-700">
          <span>Resource type</span>
          <select
            value={resourceFilter}
            onChange={(e) => {
              setResourceFilter((e.target.value || '') as ResourceType | '');
              setPage(1);
            }}
            className="border border-gray-300 rounded-md px-2 py-1.5 text-sm"
          >
            <option value="">All</option>
            <option value="AGENT">AGENT</option>
            <option value="DATASOURCE">DATASOURCE</option>
            <option value="CHANNEL">CHANNEL</option>
            <option value="EXECUTION">EXECUTION</option>
            <option value="USER">USER</option>
            <option value="ORGANIZATION">ORGANIZATION</option>
          </select>
        </label>
      </div>

      {isError && (
        <p className="text-sm text-red-600 mb-4">
          {error instanceof Error ? error.message : 'Failed to load audit logs'}
        </p>
      )}

      <Table<AuditLog>
        columns={columns}
        data={tableData}
        keyExtractor={(a) => a.id}
        loading={isLoading}
        pagination={
          totalPages > 1
            ? {
                currentPage: page,
                totalPages,
                totalItems: total,
                itemsPerPage: limit,
                onPageChange: setPage,
              }
            : undefined
        }
        emptyState={
          !isLoading && tableData.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="px-6 py-12 text-center text-gray-500">
                No audit logs found.
              </td>
            </tr>
          ) : undefined
        }
      />
    </div>
  );
}
