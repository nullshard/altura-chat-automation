'use client';

import React, { useState, ChangeEvent, FormEvent } from 'react';
import { useCreateDataSource, useValidateDataSource } from '@/features/datasources';

export interface GoogleSheetFormData {
  connectionName: string;
  spreadsheetId: string;
  redirectUrl: string;
  clientId: string;
  clientSecret: string;
}

interface GoogleSheetFormProps {
  onSuccess?: () => void;
  onCancel?: () => void;
}

export default function GoogleSheetForm({
  onSuccess = () => {},
  onCancel = () => {},
}: GoogleSheetFormProps) {
  const [loading, setLoading] = useState(false);
  const [testing, setTesting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState<GoogleSheetFormData>({
    connectionName: '',
    spreadsheetId: '',
    redirectUrl: '',
    clientId: '',
    clientSecret: '',
  });
  const createDataSource = useCreateDataSource();
  const validateDataSource = useValidateDataSource();

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleTestConnection = async () => {
    setTesting(true);
    setError(null);
    try {
      const res = await validateDataSource.mutateAsync({
        type: 'GOOGLE_SHEETS',
        config: { spreadsheetId: formData.spreadsheetId },
      });
      if (!res.valid) {
        setError(res.errors?.join(', ') || 'Validation failed');
      } else {
        alert('Google Sheets configuration is valid.');
      }
    } catch (err) {
      setError((err as Error)?.message ?? 'Validation failed');
    } finally {
      setTesting(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await createDataSource.mutateAsync({
        name: formData.connectionName || 'Google Sheets',
        type: 'GOOGLE_SHEETS',
        config: {
          spreadsheetId: formData.spreadsheetId,
          redirectUrl: formData.redirectUrl,
          clientId: formData.clientId,
          clientSecret: formData.clientSecret,
        },
      });
      onSuccess();
    } catch (err) {
      setError((err as Error)?.message ?? 'Failed to create data source');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl pb-3 px-2">
      <form onSubmit={handleSubmit} className="space-y-2">
        {/* Connection Name */}
        <div className="border border-gray-200 px-4 py-2 rounded-xl">
          <div className="flex flex-col gap-1">
            <label className="text-base font-medium text-gray-800">Connection Name</label>
            <input
              type="text"
              name="connectionName"
              placeholder="My Data Source"
              value={formData.connectionName}
              onChange={handleChange}
              className="border border-green-400 rounded-lg px-2.5 py-1.5 outline-none focus:ring-2 focus:ring-green-100 transition-all"
            />
          </div>
        </div>

        {/* Spreadsheet ID */}
        <div className="border border-gray-200 px-4 py-2 rounded-xl">
          <div className="flex flex-col gap-1">
            <label className="text-base font-medium text-gray-800">Spreadsheet ID</label>
            <input
              type="text"
              name="spreadsheetId"
              placeholder="1abc... spreadsheet id"
              value={formData.spreadsheetId}
              onChange={handleChange}
              className="border border-green-400 rounded-lg px-2.5 py-1.5 outline-none focus:ring-2 focus:ring-green-100 transition-all"
            />
          </div>
        </div>

        {/* Redirect URL */}
        <div className="border border-gray-200 px-4 py-2 rounded-xl">
          <div className="flex flex-col gap-1">
            <label className="text-base font-medium text-gray-800">Redirect URL</label>
            <input
              type="text"
              name="redirectUrl"
              placeholder="https://app.onesource.com/callback/google"
              value={formData.redirectUrl}
              onChange={handleChange}
              className="border border-green-400 rounded-lg px-2.5 py-1.5 outline-none focus:ring-2 focus:ring-green-100 transition-all"
            />
          </div>
        </div>

        {/* Client Secret */}
        <div className="border border-gray-200 px-4 py-2 rounded-x flex gap-4">
          <div className="flex flex-col gap-1 flex-1">
            <label className="text-base font-medium text-gray-800">Client Id</label>
            <input
              type="password"
              name="clientId"
              placeholder="..."
              value={formData.clientId}
              onChange={handleChange}
              className="border border-green-400 rounded-lg px-2.5 py-1.5 outline-none focus:ring-2 focus:ring-green-100 transition-all"
            />
          </div>

          <div className="flex flex-col gap-1 flex-1">
            <label className="text-base font-medium text-gray-800">Client Secret</label>
            <input
              type="password"
              name="clientSecret"
              placeholder="..."
              value={formData.clientSecret}
              onChange={handleChange}
              className="border border-green-400 rounded-lg px-2.5 py-1.5 outline-none focus:ring-2 focus:ring-green-100 transition-all"
            />
          </div>
        </div>

        {error && <p className="text-sm text-red-500">{error}</p>}

        {/* Action Footer */}
        <div className="flex justify-end items-center gap-3 pt-4">
          <button
            type="button"
            onClick={onCancel}
            className="px-10 py-2 border border-red-400 text-red-500 rounded-lg font-medium hover:bg-red-50 transition-colors"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleTestConnection}
            disabled={testing}
            className="px-6 py-2 bg-[#90fba7] text-gray-700 rounded-lg font-medium hover:bg-[#7ee894] transition-all disabled:opacity-50"
          >
            {testing ? 'Testing...' : 'Test Connection'}
          </button>

          <button
            type="submit"
            disabled={loading}
            className="px-12 py-2 bg-primary text-btn-color rounded-lg font-semibold hover:opacity-90 transition-all shadow-md active:scale-95 disabled:opacity-50"
          >
            {loading ? 'Connecting...' : 'Connect'}
          </button>
        </div>
      </form>
    </div>
  );
}
