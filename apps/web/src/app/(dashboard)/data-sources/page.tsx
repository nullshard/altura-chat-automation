'use client';

import { dollarIcon } from '@/app/assets';
import HelloUser from '@/app/components/HelloUser/hello';
import Modal from '@/app/components/Modal/Modal';
import SourceCard from '@/app/components/SourceCardProps/SourceCardProps';
import Image from 'next/image';
import React, { useMemo } from 'react';
import GoogleSheetForm from './components/GoogleSheetForm';
import CSVForm from './components/CsvUploadForm';
import ApiConnectionForm from './components/ApiConnectionForm';
import ExcelOnlineForm from './components/ExcelOnlineForm';
import WebhookConnectionForm from './components/WebhookConnectionForm';
import { useDataSources, useConnectors } from '@/features/datasources';
import { useRemoveDataSource, useUpdateDataSource } from '@/features/datasources';
import type { DataSourceType } from '@/lib/api/datasources';

/** Backend types that have a modal + form on the frontend (same 5 as backend API supports) */
const CONNECTOR_TYPES_WITH_MODAL: DataSourceType[] = [
  'EXCEL_ONLINE',
  'GOOGLE_SHEETS',
  'CSV',
  'HTTP_API',
  'WEBHOOK',
];

/** Map backend type to modal key used in switch(selectedSource) */
const TYPE_TO_MODAL_KEY: Record<DataSourceType, string> = {
  EXCEL_ONLINE: 'excelOnline',
  GOOGLE_SHEETS: 'googleSheets',
  CSV: 'csv',
  HTTP_API: 'api',
  WEBHOOK: 'webhooks',
  POSTGRES: 'postgres',
  MONGODB: 'mongodb',
};

const page = () => {
  const [selectedSource, setSelectedSource] = React.useState<string | null>(null);
  const [editingSource, setEditingSource] = React.useState<{
    id: string;
    name: string;
    isActive: boolean;
  } | null>(null);
  const { data: dataSources = [], isLoading, isError, refetch } = useDataSources();
  const { data: connectors = [], isLoading: connectorsLoading } = useConnectors();
  const removeDataSource = useRemoveDataSource();
  const updateDataSource = useUpdateDataSource();

  const availableConnectors = useMemo(() => {
    return connectors
      .filter((c) => CONNECTOR_TYPES_WITH_MODAL.includes(c.type))
      .map((c) => ({
        ...c,
        key: TYPE_TO_MODAL_KEY[c.type],
        modalTitle: c.name,
        modalSubTitle: c.description,
      }));
  }, [connectors]);

  const renderForm = () => {
    if (!selectedSource) return null;
    const onSuccess = () => setSelectedSource(null);
    switch (selectedSource) {
      case 'excelOnline':
        return <ExcelOnlineForm onSuccess={onSuccess} />;
      case 'googleSheets':
        return <GoogleSheetForm onSuccess={onSuccess} />;
      case 'csv':
        return <CSVForm onSuccess={onSuccess} />;
      case 'api':
        return <ApiConnectionForm onSuccess={onSuccess} />;
      case 'webhooks':
        return <WebhookConnectionForm onSuccess={onSuccess} />;
      default:
        return null;
    }
  };

  return (
    <div className="p-4 bg-[#fafafa]">
      <HelloUser name={'Carlos'} subtitle={'Integrate your data sources'} />

      <div className="h-10"></div>

      <div>
        <div className="pb-3.5">
          <h1 className="font-space-grotesk font-bold">Active Sources</h1>
        </div>

        {isError && (
          <p className="text-sm text-red-500 mb-2">
            Failed to load data sources.{' '}
            <button type="button" onClick={() => refetch()} className="underline">
              Retry
            </button>
          </p>
        )}
        {isLoading && <p className="text-sm text-gray-500 mb-2">Loading...</p>}
        <div className="flex gap-4 flex-wrap">
          {dataSources.map((ds) => (
            <SourceCard
              key={ds.id}
              title={ds.name}
              sourceType={ds.type.replace(/_/g, ' ')}
              isConnected={ds.isActive}
              onSettingsClick={() =>
                setEditingSource({ id: ds.id, name: ds.name, isActive: ds.isActive })
              }
              onDeleteClick={() => {
                if (window.confirm(`Delete data source "${ds.name}"? This cannot be undone.`)) {
                  removeDataSource.mutate(ds.id);
                }
              }}
            />
          ))}
          {!isLoading && dataSources.length === 0 && (
            <p className="text-gray-500 text-sm">No data sources yet. Add one below.</p>
          )}
        </div>
      </div>

      <div className="mt-8">
        <div className="pb-3.5">
          <h1 className="font-space-grotesk font-bold">Available Connectors</h1>
          {/* <p className="text-sm text-gray-500 mt-0.5">All 5 connectors are supported by the backend API (create, validate, OAuth for Sheets/Excel, CSV upload).</p> */}
        </div>

        {connectorsLoading && <p className="text-sm text-gray-500 mb-2">Loading connectors...</p>}
        <div className="grid grid-cols-3 gap-4">
          {availableConnectors.map((connector) => (
            <div
              onClick={() => connector.key && setSelectedSource(connector.key)}
              key={connector.type}
              className="flex bg-surface justify-between items-center p-4 border rounded-lg shadow-sm border-gray-300 cursor-pointer hover:border-primary-500 transition-colors"
            >
              <p>{connector.name}</p>
              <Image src={dollarIcon} alt="" className="w-6 h-6" />
            </div>
          ))}
        </div>
      </div>

      <Modal
        isOpen={!!selectedSource}
        onClose={() => setSelectedSource(null)}
        header={
          selectedSource ? (
            <div className="px-2 py-3 pb-0 flex flex-col gap-1 font-space-grotesk">
              <h2 className="text-xl pt-2 font-bold text-gray-800 leading-tight">
                {availableConnectors.find((c) => c.key === selectedSource)?.modalTitle ??
                  selectedSource}
              </h2>
              <p className="text-sm text-gray-500 font-medium">
                {availableConnectors.find((c) => c.key === selectedSource)?.modalSubTitle ?? ''}
              </p>
            </div>
          ) : (
            ''
          )
        }
        children={renderForm()}
      />

      {/* Edit datasource name / status */}
      <Modal
        isOpen={!!editingSource}
        onClose={() => setEditingSource(null)}
        header={
          editingSource ? (
            <div className="px-4 py-3 pb-0 font-space-grotesk">
              <h2 className="text-lg font-bold text-gray-800">Edit Data Source</h2>
              <p className="text-sm text-gray-500">Rename or toggle the connection status.</p>
            </div>
          ) : (
            ''
          )
        }
      >
        {editingSource && (
          <form
            className="p-4 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              updateDataSource.mutate({
                id: editingSource.id,
                body: { name: editingSource.name, isActive: editingSource.isActive },
              });
              setEditingSource(null);
            }}
          >
            <div>
              <label className="block text-sm font-medium mb-1 text-gray-700">Name</label>
              <input
                type="text"
                value={editingSource.name}
                onChange={(e) =>
                  setEditingSource((prev) => (prev ? { ...prev, name: e.target.value } : prev))
                }
                className="w-full p-2.5 bg-[#F3F4F6] border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
              />
            </div>
            <div className="flex items-center gap-2">
              <input
                id="edit-active"
                type="checkbox"
                checked={editingSource.isActive}
                onChange={(e) =>
                  setEditingSource((prev) =>
                    prev ? { ...prev, isActive: e.target.checked } : prev
                  )
                }
                className="h-4 w-4 text-primary-600 border-gray-300 rounded"
              />
              <label htmlFor="edit-active" className="text-sm text-gray-700">
                Active
              </label>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingSource(null)}
                className="px-4 py-2 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700"
              >
                Save
              </button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
};

export default page;
