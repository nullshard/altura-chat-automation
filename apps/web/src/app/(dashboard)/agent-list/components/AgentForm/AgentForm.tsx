'use client';

import { useState, useEffect, memo, useCallback, useRef } from 'react';
import { ModelSelector } from '@/app/components/ModelSelector/ModelSelector';
//get mantis upto 35
import { iconMap } from '@/lib/iconMapping';
import Image from 'next/image';
import ModelCredentialsForm from '../ModelCredentialsForm';
import Modal from '@/app/components/Modal/Modal';
import IconSelector from '../IconSelector';
import { useDataSources } from '@/features/datasources';
import type { DataSourceListItem } from '@/lib/api/datasources';

interface Agent {
  id: string;
  name: string;
  description: string;
  model: string;
  memory: string;
  tools: string;
  dataSourceIds?: string[];
  icon: string;
  instructions: string;
  toolsInstructions: string;
  response: string;
  createdAt?: Date;
  updatedAt?: Date;
}

interface AgentFormProps {
  agent?: Agent | null;
  onSave: (data: Partial<Agent>) => void;
  onCancel?: () => void;
  isLoading?: boolean;
  mode?: 'create' | 'edit' | 'view';
}

// Default empty agent for create mode
const defaultAgent: Partial<Agent> = {
  description: 'Main agent that routes user requests to specialist agents.',
  model: '',
  memory: 'none',
  tools: '',
  icon: '',
  instructions:
    "You are the Orchestrator. Your primary goal is to analyze the user request and route it to the most appropriate specialist agent. Do not attempt to answer the user's question directly unless it is a simple greeting.",
  toolsInstructions: '// Routing functions defined here',
  response: 'JSON object containing "next_agent_id" and "reason".',
};

const MemoizedModelSelector = memo(ModelSelector);

interface DataSourceMultiSelectProps {
  value: string[];
  onChange: (ids: string[]) => void;
  disabled?: boolean;
}

const DataSourceMultiSelect: React.FC<DataSourceMultiSelectProps> = ({
  value,
  onChange,
  disabled,
}) => {
  const { data: dataSources = [], isLoading, isError } = useDataSources();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggle = () => {
    if (!disabled) setOpen((prev) => !prev);
  };

  const handleToggleId = (id: string) => {
    if (disabled) return;
    if (value.includes(id)) {
      onChange(value.filter((v) => v !== id));
    } else {
      onChange([...value, id]);
    }
  };

  const selectedNames = (dataSources as DataSourceListItem[])
    .filter((ds) => value.includes(ds.id))
    .map((ds) => ds.name);

  let label: string;
  if (selectedNames.length === 0) {
    label = 'Select data sources';
  } else if (selectedNames.length === 1) {
    label = selectedNames[0];
  } else {
    label = `${selectedNames.length} data sources selected`;
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={toggle}
        disabled={disabled || isLoading || isError}
        className="w-full px-4 py-2.5 text-sm border rounded-lg bg-white hover:border-gray-400 focus:ring-2 focus:ring-primary-500 focus:outline-none flex items-center justify-between disabled:opacity-50"
      >
        <span className="truncate text-left">{label}</span>
        <svg
          className={`w-4 h-4 text-gray-500 transition-transform ml-2 ${open ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <div className="absolute z-20 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto text-sm">
          {isLoading && <div className="px-3 py-2 text-gray-500">Loading data sources...</div>}
          {isError && <div className="px-3 py-2 text-red-500">Failed to load data sources.</div>}
          {!isLoading && !isError && dataSources.length === 0 && (
            <div className="px-3 py-2 text-gray-500">No data sources found.</div>
          )}
          {(dataSources as DataSourceListItem[]).map((ds) => (
            <label
              key={ds.id}
              className="flex items-center px-3 py-1 cursor-pointer hover:bg-gray-50"
            >
              <input
                type="checkbox"
                className="mr-2"
                checked={value.includes(ds.id)}
                onChange={() => handleToggleId(ds.id)}
              />
              <span className="truncate">{ds.name}</span>
            </label>
          ))}
        </div>
      )}
    </div>
  );
};

const AgentForm: React.FC<AgentFormProps> = ({
  agent,
  onSave,
  onCancel,
  isLoading = false,
  mode = agent ? 'edit' : 'view',
}) => {
  const [formData, setFormData] = useState<Partial<Agent>>(defaultAgent);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [localLoading, setLocalLoading] = useState(false);
  const [modelCredentialsModalOpen, setModelCredentialsModalOpen] = useState(false);
  const closeModal = () => setModelCredentialsModalOpen(false);
  const [selectedTab, setSelectedTab] = useState<'ai' | 'db'>('ai');
  const [selectedDataSourceIds, setSelectedDataSourceIds] = useState<string[]>([]);

  // Use useCallback for handlers to prevent re-renders
  const handleChange = useCallback(
    (field: keyof Agent, value: string) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
      // Clear error if field is being edited
      if (errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: '' }));
      }
    },
    [errors]
  );

  const handleModelChange = useCallback(
    (modelId: string) => {
      handleChange('model', modelId);
    },
    [handleChange]
  );

  const handleMemoryChange = useCallback(
    (memoryId: string) => {
      handleChange('memory', memoryId);
    },
    [handleChange]
  );

  // Initialize form data when agent changes
  useEffect(() => {
    if (agent) {
      setFormData({
        name: agent.name,
        description: agent.description,
        model: agent.model,
        memory: agent.memory,
        tools: agent.tools,
        icon: agent.icon,
        instructions: agent.instructions,
        toolsInstructions: agent.toolsInstructions,
        response: agent.response,
      });
      setSelectedDataSourceIds(agent.dataSourceIds ?? []);
    } else {
      setFormData(defaultAgent);
      setSelectedDataSourceIds([]);
    }
  }, [agent]);

  // Keep tools field in sync with selectedDataSourceIds (for display/backwards compatibility)
  const { data: allDataSources = [] } = useDataSources();
  useEffect(() => {
    if (selectedDataSourceIds.length === 0) {
      handleChange('tools', '');
      return;
    }
    const names = (allDataSources as DataSourceListItem[])
      .filter((ds) => selectedDataSourceIds.includes(ds.id))
      .map((ds) => ds.name);
    handleChange('tools', names.join(', '));
  }, [selectedDataSourceIds, allDataSources, handleChange]);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();

      if (mode === 'view') return;

      const newErrors: Record<string, string> = {};

      if (!formData.name?.trim()) {
        newErrors.name = 'Agent name is required';
      }

      if (!formData.description?.trim()) {
        newErrors.description = 'Description is required';
      }

      if (!formData.model) {
        newErrors.model = 'Please select a model';
      }

      setErrors(newErrors);
      if (Object.keys(newErrors).length > 0) return;

      setLocalLoading(true);
      try {
        await onSave({
          ...(formData as Agent),
          // expose selected data source IDs so the caller can send them to the API
          dataSourceIds: selectedDataSourceIds,
        });
      } finally {
        setLocalLoading(false);
      }
    },
    [formData, mode, onSave, selectedDataSourceIds]
  );

  const isReadOnly = mode === 'view';
  const isSaving = localLoading || isLoading;

  // Model options
  const modelGroups = [
    {
      group: 'Google Gemini',
      items: [
        { id: 'gemini-3-pro', label: 'Gemini 3 Pro Preview' },
        { id: 'gemini-2.5-flash', label: 'Gemini 2.5 Flash' },
        { id: 'gemini-3-preview', label: 'Gemini 3 Preview' },
      ],
    },
    {
      group: 'Open AI',
      items: [
        { id: 'gpt-4o', label: 'GPT-4o' },
        { id: 'gpt-4-turbo', label: 'GPT-4 Turbo' },
        { id: 'gpt-3.5-turbo', label: 'GPT-3.5 Turbo' },
      ],
    },
  ];

  const memoryOptions = [
    {
      group: 'PostgreSQL',
      items: [
        { id: 'postgres-primary', label: 'Primary Database' },
        { id: 'postgres-analytics', label: 'Analytics Replica' },
      ],
    },
    {
      group: 'MongoDB',
      items: [
        { id: 'mongodb-cluster', label: 'MongoDB Cluster' },
        { id: 'mongodb-log-archive', label: 'Log Archive' },
      ],
    },
    {
      group: 'Legacy',
      items: [{ id: 'product-docs-vector', label: 'Product Docs (Vector)' }],
    },
  ];

  return (
    <div>
      <form onSubmit={handleSubmit} className="flex flex-col h-full">
        <div className="flex-1 overflow-y-auto p-6 font-space-grotesk">
          {/* Agent Name (only for create/edit) */}
          {mode !== 'view' && (
            <div className="mb-3 bg-[#F1F2F3] grid grid-cols-1 md:grid-cols-2 items-center gap-2 p-1.5 pt-2.5 md:pt-1.5 md:pl-6 rounded-xl">
              <label className="block flex-1 text-sm font-medium text-gray-700">Agent Name *</label>
              <input
                type="text"
                value={formData.name || ''}
                onChange={(e) => handleChange('name', e.target.value)}
                disabled={isReadOnly || isSaving}
                placeholder="e.g., Orchestrator, Storyteller, Code Assistant"
                className={`w-full flex-1 px-4 py-2.5 text-sm outline-none border rounded-lg focus:ring-2 focus:ring-primary-500 transition-colors ${
                  errors.name ? 'border-red-500' : 'border-gray-300'
                } ${isReadOnly ? 'bg-gray-50 text-gray-500' : 'bg-surface'}`}
              />
            </div>
          )}

          {/* Agent Description */}
          <div className="mb-3 bg-[#F1F2F3] grid grid-cols-1 md:grid-cols-2 items-center gap-2 p-1.5 pt-2.5 md:pt-1.5 md:pl-6 rounded-xl">
            <h2 className="text-sm flex-1 font-medium text-gray-700 ">Agent Description</h2>
            <input
              type="text"
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
              disabled={isReadOnly || isSaving}
              className={`w-full flex-1 px-4 py-2.5 text-sm border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 resize-none transition-colors ${
                errors.description ? 'border-red-500' : 'border-gray-300'
              } ${isReadOnly ? 'bg-gray-50 text-gray-500' : 'bg-white hover:border-gray-400'}`}
            />
            {errors.description && (
              <p className="mt-1 text-sm text-red-600">{errors.description}</p>
            )}
          </div>

          <div className="mb-3 bg-[#F1F2F3] grid grid-cols-1 md:grid-cols-2 items-center gap-2 p-1.5 pt-2.5 md:pt-1.5 md:pl-6 rounded-xl">
            <label className="block flex-1 text-sm font-medium text-gray-700">Agent Model *</label>
            {isReadOnly ? (
              <div className="px-4 flex-1 py-2.5 text-sm border border-gray-300 rounded-lg bg-gray-50 text-gray-700">
                {modelGroups.flatMap((g) => g.items).find((m) => m.id === formData.model)?.label ||
                  'Not selected'}
              </div>
            ) : (
              <div className="flex-1">
                <MemoizedModelSelector
                  groups={modelGroups}
                  value={formData.model}
                  onChange={handleModelChange}
                  onConfigureCredentials={() => {
                    setSelectedTab('ai');
                    setModelCredentialsModalOpen(true);
                  }}
                  actionTitle="Configure Credintials (Model)"
                  placeholder="Select AI model"
                  className="w-full"
                />
              </div>
            )}
            {errors.model && <p className="mt-1 text-sm text-red-600">{errors.model}</p>}
          </div>

          <div className="mb-3 bg-[#F1F2F3] grid grid-cols-1 md:grid-cols-2 items-center gap-2 p-1.5 pt-2.5 md:pt-1.5 md:pl-6 rounded-xl">
            <label className="block text-sm font-medium text-gray-700">Agent Memory</label>
            {isReadOnly ? (
              <div className="px-4 py-2.5 text-sm border border-gray-300 rounded-lg bg-gray-50 text-gray-700">
                {memoryOptions
                  .flatMap((group) => group.items)
                  .find((item) => item.id === formData.memory)?.label || 'None'}
              </div>
            ) : (
              <div className="flex-1">
                <MemoizedModelSelector
                  groups={memoryOptions}
                  value={formData.memory}
                  onChange={handleMemoryChange}
                  onConfigureCredentials={() => {
                    setSelectedTab('db');
                    setModelCredentialsModalOpen(true);
                  }}
                  actionTitle="Configure Credentials (Database)"
                  placeholder="Select memory database"
                  className="w-full"
                />
              </div>
            )}
          </div>

          <div className="mb-3 bg-[#F1F2F3] grid grid-cols-1 md:grid-cols-2 items-center gap-2 p-1.5 pt-2.5 md:pt-1.5 md:pl-6 rounded-xl">
            <label className="block text-sm font-medium text-gray-700">Tools / Data Source</label>
            {isReadOnly ? (
              <input
                type="text"
                value={formData.tools}
                readOnly
                className="w-full px-4 py-2.5 text-sm border rounded-lg bg-gray-50 text-gray-700 border-gray-300"
              />
            ) : (
              <DataSourceMultiSelect
                value={selectedDataSourceIds}
                onChange={setSelectedDataSourceIds}
                disabled={isSaving}
              />
            )}
          </div>

          {/* Agent Icon */}
          <div className="mb-3 bg-[#F1F2F3] grid grid-cols-1 md:grid-cols-2 items-center gap-2 p-1.5 pt-2.5 md:pt-1.5 md:pl-6 rounded-xl">
            <label className="block text-sm font-medium text-gray-700">Agent Icon</label>
            {isReadOnly ? (
              <div className="flex items-center gap-3">
                {formData.icon && iconMap[formData.icon] ? (
                  <div className="w-10 h-10 relative rounded-lg overflow-hidden bg-gray-100">
                    <Image
                      src={iconMap[formData.icon]}
                      alt={formData.icon}
                      width={40}
                      height={40}
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="w-10 h-10 flex items-center justify-center bg-gray-200 rounded-lg">
                    <span className="text-gray-500">?</span>
                  </div>
                )}
                <span className="text-sm text-gray-700">
                  {formData.icon
                    ? formData.icon.charAt(0).toUpperCase() + formData.icon.slice(1)
                    : 'No icon'}
                </span>
              </div>
            ) : (
              <IconSelector
                value={formData.icon || ''}
                onChange={(value) => handleChange('icon', value)}
                disabled={isSaving}
                className="w-full"
              />
            )}
          </div>

          {/* Divider */}
          <div className="border-t border-gray-200 pt-6 mb-6">
            <h2 className="text-sm font-medium text-gray-700 mb-3">Agent Instructions</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  System Instructions
                </label>
                <textarea
                  value={formData.instructions}
                  onChange={(e) => handleChange('instructions', e.target.value)}
                  disabled={isReadOnly || isSaving}
                  rows={4}
                  className={`w-full px-4 py-3 text-sm border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 resize-none font-mono transition-colors ${
                    isReadOnly
                      ? 'bg-gray-50 text-gray-500'
                      : 'bg-white border-gray-300 hover:border-gray-400'
                  }`}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tools Instructions
                </label>
                <textarea
                  value={formData.toolsInstructions}
                  onChange={(e) => handleChange('toolsInstructions', e.target.value)}
                  disabled={isReadOnly || isSaving}
                  rows={3}
                  className={`w-full px-4 py-3 text-sm border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 resize-none font-mono transition-colors ${
                    isReadOnly ? 'bg-gray-50 text-gray-500' : 'bg-gray-50 border-gray-300'
                  }`}
                  placeholder="// Routing functions defined here"
                />
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-200 pt-6 mb-6">
            <h2 className="text-sm font-medium text-gray-700 mb-3">Agent Response</h2>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Response Format
              </label>
              <textarea
                value={formData.response}
                onChange={(e) => handleChange('response', e.target.value)}
                disabled={isReadOnly || isSaving}
                rows={3}
                className={`w-full px-4 py-3 text-sm border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 resize-none font-mono transition-colors ${
                  isReadOnly ? 'bg-gray-50 text-gray-500' : 'bg-gray-50 border-gray-300'
                }`}
                placeholder='{"next_agent_id": "", "reason": ""}'
              />
            </div>
          </div>
        </div>

        {/* Actions (only for create/edit mode) */}
        {mode !== 'view' && (
          <div className="border-t border-gray-200 bg-white p-6">
            <div className="flex items-center justify-end gap-3">
              {onCancel && (
                <button
                  type="button"
                  onClick={onCancel}
                  disabled={isSaving}
                  className="px-5 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Cancel
                </button>
              )}
              {/* <button
                type="submit"
                disabled={isSaving}
                className="px-5 py-2.5 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
              >
                {isSaving ? (
                  <>
                    <svg
                      className="animate-spin h-4 w-4 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Saving...
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    {mode === 'create' ? 'Create Agent' : 'Save Changes'}
                  </>
                )}
              </button> */}
            </div>
          </div>
        )}
      </form>
      <Modal
        isOpen={modelCredentialsModalOpen}
        onClose={closeModal}
        header={
          <div className="flex items-center gap-3 py-2">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Model Credentials</h3>
              <p className="text-sm text-gray-600">Manage your AI model credentials</p>
            </div>
          </div>
        }
      >
        <ModelCredentialsForm initialTab={selectedTab} onCancel={closeModal} />
      </Modal>
    </div>
  );
};

export default memo(AgentForm);
