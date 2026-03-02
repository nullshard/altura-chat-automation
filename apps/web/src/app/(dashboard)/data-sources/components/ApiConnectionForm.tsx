'use client';

import React, { useState, ChangeEvent, FormEvent } from 'react';
import { useCreateDataSource, useValidateDataSource } from '@/features/datasources';

interface ApiConnectionFormData {
  connectionName: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  url: string;
  authentication: 'none' | 'basic' | 'bearer';
  headers: string;
  parameters: string;
  body: string;
}

export default function ApiConnectionForm({ onSuccess }: { onSuccess?: () => void } = {}) {
  const [loading, setLoading] = useState(false);
  const [testing, setTesting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const createDataSource = useCreateDataSource();
  const validateDataSource = useValidateDataSource();

  const [formData, setFormData] = useState<ApiConnectionFormData>({
    connectionName: '',
    method: 'GET',
    url: '',
    authentication: 'none',
    headers: '{ "Content-Type": "application/json" }',
    parameters: '{ "limit": 10 }',
    body: '{ "key": "value" }',
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleTest = async () => {
    setTesting(true);
    setError(null);
    try {
      let headers: unknown = {};
      let params: unknown = {};
      let body: unknown = undefined;
      try {
        headers = formData.headers ? JSON.parse(formData.headers) : {};
        params = formData.parameters ? JSON.parse(formData.parameters) : {};
        body = formData.body ? JSON.parse(formData.body) : undefined;
      } catch (err) {
        setError('Headers, Parameters, and Body must be valid JSON.');
        return;
      }
      const res = await validateDataSource.mutateAsync({
        type: 'HTTP_API',
        config: {
          method: formData.method,
          url: formData.url,
          headers,
          params,
          body,
          authType: formData.authentication,
        },
      });
      if (!res.valid) {
        setError(res.errors?.join(', ') || 'Validation failed');
      } else {
        alert('HTTP API configuration is valid.');
      }
    } catch (err) {
      setError((err as Error)?.message ?? 'Validation failed');
    } finally {
      setTesting(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    (async () => {
      try {
        let headers: unknown = {};
        let params: unknown = {};
        let body: unknown = undefined;
        try {
          headers = formData.headers ? JSON.parse(formData.headers) : {};
          params = formData.parameters ? JSON.parse(formData.parameters) : {};
          body = formData.body ? JSON.parse(formData.body) : undefined;
        } catch {
          setError('Headers, Parameters, and Body must be valid JSON.');
          return;
        }
        await createDataSource.mutateAsync({
          name: formData.connectionName || 'HTTP API',
          type: 'HTTP_API',
          config: {
            method: formData.method,
            url: formData.url,
            headers,
            params,
            body,
            authType: formData.authentication,
          },
        });
        onSuccess?.();
      } catch (err) {
        setError((err as Error)?.message ?? 'Failed to create data source');
      } finally {
        setLoading(false);
      }
    })();
  };

  const card = 'border border-gray-200 rounded-xl px-4 py-2';
  const input =
    'border border-green-400 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-green-100 transition-all';

  return (
    <div className="max-w-2xl px-2 py-4">
      <form onSubmit={handleSubmit} className="space-y-2">
        {/* Connection Name */}
        <div className={card}>
          <label className="font-medium text-gray-800">Connection Name</label>
          <input
            className={`${input} mt-1 w-full`}
            name="connectionName"
            placeholder="My Data Source"
            value={formData.connectionName}
            onChange={handleChange}
          />
        </div>

        {/* Method + URL */}
        <div className={card}>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="font-medium text-gray-800">Method</label>
              <select
                name="method"
                value={formData.method}
                onChange={handleChange}
                className={`${input} mt-1 w-full`}
              >
                <option>GET</option>
                <option>POST</option>
                <option>PUT</option>
                <option>DELETE</option>
              </select>
            </div>

            <div className="col-span-2">
              <label className="font-medium text-gray-800">URL</label>
              <input
                name="url"
                placeholder="https://api.example.com/data"
                value={formData.url}
                onChange={handleChange}
                className={`${input} mt-1 w-full`}
              />
            </div>
          </div>
        </div>

        {/* Authentication */}
        <div className={card}>
          <label className="font-medium text-gray-800">Authentication</label>
          <select
            name="authentication"
            value={formData.authentication}
            onChange={handleChange}
            className={`${input} mt-1 w-full`}
          >
            <option value="none">None</option>
            <option value="basic">Basic Auth</option>
            <option value="bearer">Bearer Token</option>
          </select>
        </div>

        {/* Headers */}
        <div className={card}>
          <label className="font-medium text-gray-800">Headers</label>
          <textarea
            name="headers"
            rows={3}
            value={formData.headers}
            onChange={handleChange}
            className={`${input} mt-1 w-full font-mono`}
          />
        </div>

        {/* Parameters */}
        <div className={card}>
          <label className="font-medium text-gray-800">Parameters</label>
          <textarea
            name="parameters"
            rows={3}
            value={formData.parameters}
            onChange={handleChange}
            className={`${input} mt-1 w-full font-mono`}
          />
        </div>

        {/* Body */}
        <div className={card}>
          <label className="font-medium text-gray-800">Body</label>
          <textarea
            name="body"
            rows={3}
            value={formData.body}
            onChange={handleChange}
            className={`${input} mt-1 w-full font-mono`}
          />
        </div>

        {/* Error */}
        {error && <p className="text-sm text-red-500">{error}</p>}

        {/* Footer */}
        <div className="flex justify-end gap-3 pt-4">
          <button
            type="button"
            className="px-8 py-2 border border-red-400 text-red-500 rounded-lg hover:bg-red-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleTest}
            disabled={testing}
            className="px-6 py-2 bg-green-200 text-gray-700 rounded-lg hover:bg-green-300 disabled:opacity-50"
          >
            {testing ? 'Testing...' : 'Test Connection'}
          </button>

          <button
            type="submit"
            disabled={loading}
            className="px-10 py-2 bg-green-500 text-white rounded-lg font-semibold hover:opacity-90 disabled:opacity-50"
          >
            {loading ? 'Connecting...' : 'Connect'}
          </button>
        </div>
      </form>
    </div>
  );
}
