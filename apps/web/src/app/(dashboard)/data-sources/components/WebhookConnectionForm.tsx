'use client';

import React, { useState, ChangeEvent, FormEvent } from 'react';
import { useCreateDataSource, useValidateDataSource } from '@/features/datasources';

export interface WebhookConnectionFormData {
  connectionName: string;
  pathPrefix: string;
  pathSuffix: string;
  method: string;
  authentication: string;
}

interface WebhookFormProps {
  onSuccess?: () => void;
  onCancel?: () => void;
}

export default function WebhookConnectionForm({
  onSuccess = () => {},
  onCancel = () => {},
}: WebhookFormProps) {
  const [loading, setLoading] = useState(false);
  const [testing, setTesting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState<WebhookConnectionFormData>({
    connectionName: '',
    pathPrefix: '/hooks',
    pathSuffix: '',
    method: 'Post',
    authentication: 'None',
  });
  const createDataSource = useCreateDataSource();
  const validateDataSource = useValidateDataSource();

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const buildConfig = () => {
    const path = `${formData.pathPrefix}${formData.pathSuffix}`;
    const method = formData.method.toUpperCase();
    let authType: string = 'none';
    switch (formData.authentication) {
      case 'Bearer':
        authType = 'bearer';
        break;
      case 'Basic':
        authType = 'basic';
        break;
      default:
        authType = 'none';
    }
    return { path, method, authType };
  };

  const handleTestConnection = async () => {
    setTesting(true);
    setError(null);
    try {
      const config = buildConfig();
      const res = await validateDataSource.mutateAsync({
        type: 'WEBHOOK',
        config,
      });
      if (!res.valid) {
        setError(res.errors?.join(', ') || 'Validation failed');
      } else {
        alert('Webhook configuration is valid.');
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
      const config = buildConfig();
      await createDataSource.mutateAsync({
        name: formData.connectionName || 'Webhook',
        type: 'WEBHOOK',
        config,
      });
      onSuccess();
    } catch (err) {
      setError((err as Error)?.message ?? 'Failed to create data source');
    } finally {
      setLoading(false);
    }
  };

  const inputStyles =
    'border border-green-400 rounded-lg px-2.5 py-1.5 outline-none focus:ring-2 focus:ring-green-100 transition-all text-gray-600 bg-white w-full';
  const labelStyles = 'text-base font-medium text-gray-800';
  const containerStyles = 'border border-gray-200 px-4 py-2 rounded-xl shadow-sm space-y-2';

  return (
    <div className="max-w-xl py-3 px-2">
      <form onSubmit={handleSubmit} className="space-y-2">
        {/* Connection Name */}
        <div className={containerStyles}>
          <label className={labelStyles}>Connection Name</label>
          <input
            type="text"
            name="connectionName"
            placeholder="My Data Source"
            value={formData.connectionName}
            onChange={handleChange}
            className={inputStyles}
          />
        </div>

        {/* Path Section */}
        <div className={containerStyles}>
          <label className={labelStyles}>Path</label>
          <div className="flex gap-3">
            <select
              name="pathPrefix"
              value={formData.pathPrefix}
              onChange={handleChange}
              className={`${inputStyles} flex-1`}
            >
              <option value="/hooks">/hooks</option>
              <option value="/api">/api</option>
            </select>
            <input
              type="text"
              name="pathSuffix"
              placeholder="/my-webhook"
              value={formData.pathSuffix}
              onChange={handleChange}
              className={`${inputStyles} flex-[2]`}
            />
          </div>
        </div>

        {/* Method & Authentication Row */}
        <div className={containerStyles}>
          <div className="flex gap-4">
            <div className="flex flex-col gap-1 flex-1">
              <label className={labelStyles}>Method</label>
              <select
                name="method"
                value={formData.method}
                onChange={handleChange}
                className={inputStyles}
              >
                <option value="Post">Post</option>
                <option value="Get">Get</option>
                <option value="Put">Put</option>
              </select>
            </div>
            <div className="flex flex-col gap-1 flex-1">
              <label className={labelStyles}>Authentication</label>
              <select
                name="authentication"
                value={formData.authentication}
                onChange={handleChange}
                className={inputStyles}
              >
                <option value="None">None</option>
                <option value="Bearer">Bearer Token</option>
                <option value="Basic">Basic Auth</option>
              </select>
            </div>
          </div>
        </div>

        {/* URLs Section */}
        <div className={containerStyles}>
          <label className={labelStyles}>URLs</label>

          <div className="space-y-1">
            <label className="text-sm text-gray-500">TEST</label>
            <input
              readOnly
              value={`https://api-test.onesource.com${formData.pathPrefix}${formData.pathSuffix}`}
              className={`${inputStyles} bg-gray-50 text-gray-400 cursor-not-allowed`}
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm text-gray-500">Production</label>
            <input
              readOnly
              value={`https://api.onesource.com${formData.pathPrefix}${formData.pathSuffix}`}
              className={`${inputStyles} bg-gray-50 text-gray-400 cursor-not-allowed`}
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
            className="px-12 py-2 bg-[#10e352] text-white rounded-lg font-semibold hover:opacity-90 transition-all shadow-md active:scale-95 disabled:opacity-50"
          >
            {loading ? 'Connecting...' : 'Connect'}
          </button>
        </div>
      </form>
    </div>
  );
}
