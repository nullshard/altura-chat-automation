'use client';

import React, { useState, ChangeEvent, FormEvent, useMemo, useEffect } from 'react';

export interface WhatsAppConnectionData {
  connectionName: string;
  clientId: string;
  clientSecret: string;
  accessToken: string;
  businessAccountId: string;
}

const defaultFormData: WhatsAppConnectionData = {
  connectionName: 'Sales Line',
  clientId: '',
  clientSecret: '',
  accessToken: '',
  businessAccountId: '',
};

interface WhatsAppFormProps {
  initialData?: Partial<WhatsAppConnectionData>;
  onSuccess?: () => void;
  onCancel?: () => void;
  onTest?: (data: WhatsAppConnectionData) => Promise<void>;
  onSubmit?: (data: WhatsAppConnectionData) => Promise<void> | void;
}

export default function WhatsAppConnectionForm({
  initialData,
  onSuccess = () => {},
  onCancel = () => {},
  onTest,
  onSubmit,
}: WhatsAppFormProps) {
  const [loading, setLoading] = useState(false);
  const [testing, setTesting] = useState(false);
  const initial = useMemo(() => ({ ...defaultFormData, ...initialData }), [initialData]);
  const [formData, setFormData] = useState<WhatsAppConnectionData>(initial);
  useEffect(() => {
    if (initialData && Object.keys(initialData).length > 0) {
      setFormData((prev) => ({ ...defaultFormData, ...initialData }));
    }
  }, [initialData]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleTestConnection = async () => {
    setTesting(true);
    try {
      console.log('Testing connection with:', formData);
      if (onTest) await onTest(formData);
      else await new Promise((res) => setTimeout(res, 1000)); // Mock delay
      alert('Connection test successful!');
    } catch (error) {
      console.error('Test failed:', error);
    } finally {
      setTesting(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (onSubmit) {
        await onSubmit(formData);
      } else {
        console.log('Connecting WhatsApp API:', formData);
        alert('WhatsApp connected successfully!');
      }
      onSuccess();
    } catch (error) {
      console.error('Connection error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl pb-3">
      <form onSubmit={handleSubmit} className="space-y-2">
        {/* Connection Name */}
        <div className="border border-gray-200 px-4 py-2 rounded-xl">
          <div className="flex flex-col gap-1">
            <label className="text-base font-medium text-gray-800">Connection Name</label>
            <input
              type="text"
              name="connectionName"
              placeholder="Sales Line"
              value={formData.connectionName}
              onChange={handleChange}
              className="border border-green-400 rounded-lg px-2.5 py-1.5 outline-none focus:ring-2 focus:ring-green-100 transition-all"
            />
          </div>
        </div>

        {/* Client ID */}
        <div className="border border-gray-200 px-4 py-2 rounded-xl">
          <div className="flex flex-col gap-1">
            <label className="text-base font-medium text-gray-800">Client ID</label>
            <input
              type="text"
              name="clientId"
              placeholder="App ID..."
              value={formData.clientId}
              onChange={handleChange}
              className="border border-green-400 rounded-lg px-2.5 py-1.5 outline-none focus:ring-2 focus:ring-green-100 transition-all"
            />
          </div>
        </div>

        {/* Client Secret */}
        <div className="border border-gray-200 px-4 py-2 rounded-xl">
          <div className="flex flex-col gap-1">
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

        {/* Access Token */}
        <div className="border border-gray-200 px-4 py-2 rounded-xl">
          <div className="flex flex-col gap-1">
            <label className="text-base font-medium text-gray-800">Access Token</label>
            <input
              type="text"
              name="accessToken"
              placeholder="EAAG..."
              value={formData.accessToken}
              onChange={handleChange}
              className="border border-green-400 rounded-lg px-2.5 py-1.5 outline-none focus:ring-2 focus:ring-green-100 transition-all"
            />
          </div>
        </div>

        {/* Business Account Id */}
        <div className="border border-gray-200 px-4 py-2 rounded-xl">
          <div className="flex flex-col gap-1">
            <label className="text-base font-medium text-gray-800">Business Account Id</label>
            <input
              type="text"
              name="businessAccountId"
              placeholder="123456..."
              value={formData.businessAccountId}
              onChange={handleChange}
              className="border border-green-400 rounded-lg px-2.5 py-1.5 outline-none focus:ring-2 focus:ring-green-100 transition-all"
            />
          </div>
        </div>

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
