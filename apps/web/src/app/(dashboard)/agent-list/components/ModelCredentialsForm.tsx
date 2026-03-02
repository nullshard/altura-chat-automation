'use client';

import React, { useEffect, useState } from 'react';
import { useModelCredentials, useUpsertModelCredentials } from '@/features/model-credentials';

type TabType = 'ai' | 'db';

interface ModelCredentialsFormProps {
  initialTab?: TabType;
  onSave?: (data: any) => void;
  onCancel?: () => void;
}

export default function ModelCredentialsForm({
  initialTab = 'ai',
  onSave,
  onCancel,
}: ModelCredentialsFormProps) {
  const [activeTab, setActiveTab] = useState<TabType>(initialTab);

  const card = 'border border-gray-200 rounded-xl px-4 py-3';
  const input =
    'border border-green-400 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-green-100 transition-all';

  const { data, isLoading } = useModelCredentials();
  const upsertMutation = useUpsertModelCredentials();
  const [error, setError] = useState<string | null>(null);

  /* ---------------- AI STATE ---------------- */
  const [gemini, setGemini] = useState({
    host: 'generativelanguage.googleapis.com',
    apiKey: '',
    connected: false,
  });

  const [openai, setOpenai] = useState({
    host: 'https://api.openai.com/v1',
    apiKey: '',
    connected: false,
  });

  /* ---------------- DB STATE ---------------- */
  const [postgres, setPostgres] = useState({
    connectionString: '',
    connected: false,
  });

  const [mongo, setMongo] = useState({
    connectionString: '',
    connected: false,
  });

  useEffect(() => {
    if (!data) return;
    setGemini((prev) => ({
      ...prev,
      host: data.gemini.host || prev.host,
      connected: data.gemini.connected,
    }));
    setOpenai((prev) => ({
      ...prev,
      host: data.openai.host || prev.host,
      connected: data.openai.connected,
    }));
    setPostgres((prev) => ({
      ...prev,
      connectionString: data.postgres.connectionString || prev.connectionString,
      connected: data.postgres.connected,
    }));
    setMongo((prev) => ({
      ...prev,
      connectionString: data.mongo.connectionString || prev.connectionString,
      connected: data.mongo.connected,
    }));
  }, [data]);

  const statusBadge = (connected: boolean) => (
    <span
      className={`px-3 py-1 rounded-md border text-xs font-medium flex items-center gap-4 pl-4 ${
        connected ? 'bg-green-100 text-green-700' : 'bg-gray-200 text-gray-600'
      }`}
    >
      <span className={`h-3 w-3 rounded-full ${connected ? 'bg-green-500' : 'bg-gray-500'}`}></span>
      {connected ? 'Connected' : 'Not Connected'}
    </span>
  );

  return (
    <div className="w-full max-w-3xl bg-white rounded-xl p-4">
      {/* Tabs */}
      <div className="flex bg-gray-100 rounded-lg p-1 mb-4">
        <button
          onClick={() => setActiveTab('ai')}
          className={`flex-1 py-2 rounded-md text-sm font-medium transition-all ${
            activeTab === 'ai' ? 'bg-white shadow text-gray-900' : 'text-gray-500'
          }`}
        >
          AI Credentials
        </button>
        <button
          onClick={() => setActiveTab('db')}
          className={`flex-1 py-2 rounded-md text-sm font-medium transition-all ${
            activeTab === 'db' ? 'bg-white shadow text-gray-900' : 'text-gray-500'
          }`}
        >
          Data Base Credentials
        </button>
      </div>

      {/* ---------------- AI TAB ---------------- */}
      {activeTab === 'ai' && (
        <div className="space-y-4">
          {/* Google Gemini */}
          <div className={card}>
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-semibold">Google Gemini</h3>
              {statusBadge(gemini.connected)}
            </div>

            <label className="text-sm font-medium">Credentials Fields Host</label>
            <input
              className={`${input} w-full mt-1`}
              value={gemini.host}
              onChange={(e) => setGemini((prev) => ({ ...prev, host: e.target.value }))}
            />

            <label className="text-sm font-medium mt-3 block">Credentials Fields Apikey</label>
            <input
              className={`${input} w-full mt-1`}
              placeholder="sk-..."
              value={gemini.apiKey}
              onChange={(e) => setGemini((prev) => ({ ...prev, apiKey: e.target.value }))}
            />

            <p className="text-xs text-gray-500 mt-2">
              Used for Gemini 1.5, 2.5, Flash, 3.0 Pro Models.
            </p>
          </div>

          {/* OpenAI */}
          <div className={card}>
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-semibold">OpenAI</h3>
              {statusBadge(openai.connected)}
            </div>

            <label className="text-sm font-medium">Credentials Fields Host</label>
            <input
              className={`${input} w-full mt-1`}
              value={openai.host}
              onChange={(e) => setOpenai((prev) => ({ ...prev, host: e.target.value }))}
            />

            <label className="text-sm font-medium mt-3 block">Credentials Fields Apikey</label>
            <input
              className={`${input} w-full mt-1`}
              placeholder="sk-..."
              value={openai.apiKey}
              onChange={(e) => setOpenai((prev) => ({ ...prev, apiKey: e.target.value }))}
            />
          </div>
        </div>
      )}

      {/* ---------------- DB TAB ---------------- */}
      {activeTab === 'db' && (
        <div className="space-y-4">
          {/* PostgreSQL */}
          <div className={card}>
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-semibold">PostgreSQL</h3>
              {statusBadge(postgres.connected)}
            </div>

            <label className="text-sm font-medium">Connection String</label>
            <input
              className={`${input} w-full mt-1`}
              placeholder="postgresql://user:password@host:port/db"
              value={postgres.connectionString}
              onChange={(e) =>
                setPostgres((prev) => ({
                  ...prev,
                  connectionString: e.target.value,
                }))
              }
            />
          </div>

          {/* MongoDB */}
          <div className={card}>
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-semibold">MongoDB</h3>
              {statusBadge(mongo.connected)}
            </div>

            <label className="text-sm font-medium">Connection String</label>
            <input
              className={`${input} w-full mt-1`}
              placeholder="mongodb+srv://user:password@cluster.mongodb.net/db"
              value={mongo.connectionString}
              onChange={(e) =>
                setMongo((prev) => ({
                  ...prev,
                  connectionString: e.target.value,
                }))
              }
            />
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="flex flex-col items-end gap-2 mt-6">
        {error && <p className="text-sm text-red-500">{error}</p>}
        <div className="flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="px-8 py-2 border border-red-400 text-red-500 rounded-lg hover:bg-red-50"
          >
            Cancel
          </button>
          <button
            disabled={upsertMutation.isPending || isLoading}
            onClick={async () => {
              setError(null);
              try {
                await upsertMutation.mutateAsync({
                  gemini: { host: gemini.host, apiKey: gemini.apiKey || undefined },
                  openai: { host: openai.host, apiKey: openai.apiKey || undefined },
                  postgres: { connectionString: postgres.connectionString },
                  mongo: { connectionString: mongo.connectionString },
                });
                onSave?.({ gemini, openai, postgres, mongo });
                onCancel?.();
              } catch (err) {
                setError((err as Error)?.message ?? 'Failed to save credentials');
              }
            }}
            className="px-8 py-2 bg-green-500 text-white rounded-lg font-semibold hover:opacity-90 disabled:opacity-50"
          >
            {upsertMutation.isPending ? 'Saving...' : 'Save'}
          </button>
        </div>
      </div>
    </div>
  );
}
