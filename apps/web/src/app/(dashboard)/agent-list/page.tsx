'use client';

import { useMemo, useState } from 'react';
import AgentSidebar from '@/app/(dashboard)/agent-list/components/AgentSidebar/AgentSidebar';
import AgentForm from '@/app/(dashboard)/agent-list/components/AgentForm/AgentForm';
import Modal from '@/app/components/Modal/Modal';
// import { iconMap } from '@/lib/iconMapping';
import Image from 'next/image';
import { deleteRed, infoIcon, saveIcon, thunderIcon, wrenchIcon } from '@/app/assets';
// import ToolsPanel from '@/app/(dashboard)/agent-list/components/AgentTools/ToolSideBar';
// import { Tool } from '@/types';
import { ChevronLeft, ChevronRight } from 'lucide-react';
// import ModelCredentialsForm from './components/ModelCredentialsForm';
import TestAgentModal from './components/AgentForm/TestAgentModal';
import PromptHistoryPanel from './components/AgentHistory/PromptHistoryPanel';
import { useAgentConfigs, useUpsertAgentConfig } from '@/features/agent-config';
import type { AgentType } from '@/lib/api/agent-config';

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
  createdAt: Date;
}

export default function AgentsPage() {
  const { data: agentConfigs } = useAgentConfigs();
  const upsertMutation = useUpsertAgentConfig();

  // Local overrides for fields that the list API doesn't yet return (e.g., model, memory)
  const [agentOverrides, setAgentOverrides] = useState<
    Partial<Record<AgentType, { model?: string; memory?: string }>>
  >({});

  const mappedAgents: Agent[] = useMemo(() => {
    if (!agentConfigs) return [];
    return agentConfigs.map((cfg) => {
      const override = agentOverrides[cfg.agentType];
      return {
        id: cfg.agentType,
        name: cfg.name || cfg.agentType,
        description: cfg.description || '',
        model: override?.model || '',
        memory: override?.memory || '',
        // tools: `${cfg.dataSourceIds.length} data sources, ${cfg.channelIds.length} channels, ${cfg.toolIds.length} tools`,
        tools: '',
        icon: 'gear',
        instructions: cfg.prompt || '',
        toolsInstructions: '',
        response: '',
        createdAt: new Date(cfg.createdAt),
        dataSourceIds: cfg.dataSourceIds,
      };
    });
  }, [agentConfigs, agentOverrides]);

  const [isToolBarOpen, setIsToolBarOpen] = useState(false);
  const closeToolBar = () => setIsToolBarOpen(false);

  const [isTestModalOpen, setIsTestModalOpen] = useState(false);
  const [testAgent, setTestAgent] = useState<Agent | null>(null);

  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [isCreatingNew, setIsCreatingNew] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [agentToDelete, setAgentToDelete] = useState<Agent | null>(null);

  const toggleToolBar = () => {
    setIsToolBarOpen(!isToolBarOpen);
  };
  const handleSelectAgent = (agent: Agent) => {
    setSelectedAgent(agent);
    setIsCreatingNew(false);
  };
  const [isAgentSidebarOpen, setIsAgentSidebarOpen] = useState(false);
  const toggleAgentSidebar = () => {
    setIsAgentSidebarOpen(!isAgentSidebarOpen);
  };

  const handleCreateNewAgent = () => {
    setSelectedAgent(null);
    setIsCreatingNew(true);
  };

  const handleSaveAgent = async (agentData: Partial<Agent> & { dataSourceIds?: string[] }) => {
    if (!agentData.name) return;

    setIsSaving(true);

    // Determine agentType based on whether we're creating a new config or editing an existing one
    let agentType: AgentType;

    if (isCreatingNew) {
      const usedTypes = new Set<AgentType>(agentConfigs?.map((cfg) => cfg.agentType) ?? []);
      if (!usedTypes.has('SALES')) agentType = 'SALES';
      else if (!usedTypes.has('SUPPORT')) agentType = 'SUPPORT';
      else agentType = 'CODE_ASSISTANT';
    } else {
      agentType = (selectedAgent?.id as AgentType) || 'SALES';
    }

    const isNew = isCreatingNew;

    const body = {
      name: agentData.name,
      description: agentData.description || '',
      prompt: agentData.instructions || '',
      // include model & memory in payload for backend to consume when supported
      model: agentData.model || '',
      memory: agentData.memory || '',
      dataSourceIds: agentData.dataSourceIds || [],
      channelIds: [] as string[],
      toolIds: [] as string[],
    };

    try {
      await upsertMutation.mutateAsync({ agentType, body, isNew } as any);

      // Keep model & memory in sync locally so AgentForm can populate them correctly
      // when an agent is selected from the sidebar, even though the list API
      // does not yet return these fields.
      setAgentOverrides((prev) => ({
        ...prev,
        [agentType]: {
          model: agentData.model,
          memory: agentData.memory,
        },
      }));

      setIsCreatingNew(false);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteAgent = (agent: Agent) => {
    setAgentToDelete(agent);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    // TODO: wire to backend delete endpoint when available
    setIsDeleteModalOpen(false);
    setAgentToDelete(null);
  };
  const handleTestAgent = () => {
    if (selectedAgent) {
      setTestAgent(selectedAgent);
      setIsTestModalOpen(true);
    }
  };

  // const handleCancelCreate = () => {
  //   setIsCreatingNew(false);
  // };

  return (
    <div className="flex items-start top-0 min-h-[calc(100dvh-4rem)] bg-surface">
      {/* Left Sidebar - Sticky with fixed height */}
      <button
        onClick={toggleAgentSidebar}
        className="lg:hidden fixed top-1/2 left-2 px-1 py-5 bg-white shadow-md border-2 border-gray-200 rounded-sm z-30 text-gray-600"
      >
        {!isAgentSidebarOpen ? (
          <ChevronRight className="text-primary" onClick={toggleAgentSidebar} />
        ) : (
          <ChevronLeft className="text-primary" onClick={toggleAgentSidebar} />
        )}
      </button>
      <div
        className={`overflow-clip  bg-[#F9FAFC] border-r border-gray-200 h-full fixed left-0 lg:sticky z-10 top-16 duration-500 ${isAgentSidebarOpen ? 'w-64' : 'w-0 lg:w-64'}`}
      >
        <AgentSidebar
          agents={mappedAgents}
          selectedAgentId={selectedAgent?.id}
          onSelectAgent={handleSelectAgent}
          onCreateNewAgent={handleCreateNewAgent}
        />
      </div>

      {/* Main Content - Full height with body scroll */}
      <div className="flex-1 flex flex-col min-h-0 pt-8">
        {/* Agent Header - Fixed height */}
        <div className="mx-6 py-4 border-b border-gray-200 bg-white">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <h2 className="text-xl font-bold text-gray-900 truncate">
              {selectedAgent ? `Chat with ${selectedAgent.name}` : 'Configure Agents'}
            </h2>
            <div className="flex flex-wrap gap-2 xl:gap-0 items-center pr-2">
              <button
                onClick={handleTestAgent}
                className="rounded-xl bg-primary-800 hover:bg-primary-700 cursor-pointer whitespace-nowrap mr-2 flex px-4 py-2 text-white gap-2"
              >
                <Image src={thunderIcon} alt="Run Icon" className="w-6 h-6" />
                Test Agent
              </button>

              <div>
                <button className="hover:bg-gray-200 cursor-pointer rounded-lg p-2">
                  <Image src={infoIcon} alt="Info Icon" className="w-6 h-6" />
                </button>

                <button
                  onClick={toggleToolBar}
                  title="Tools Panel"
                  className={` ${isToolBarOpen ? 'bg-primary-100' : 'hover:bg-gray-200'} cursor-pointer rounded-lg p-2`}
                >
                  <Image src={wrenchIcon} alt="Wrench Icon" className="w-6 h-6" />
                </button>

                <button
                  onClick={() => {
                    const form = document.querySelector<HTMLFormElement>('form');
                    form?.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
                  }}
                  className="hover:bg-gray-200 cursor-pointer rounded-lg p-2"
                >
                  <Image src={saveIcon} alt="Save Icon" className="w-6 h-6" />
                </button>

                <button className="hover:bg-gray-200 cursor-pointer rounded-lg p-2">
                  <Image
                    src={deleteRed}
                    alt="Delete Icon"
                    className="w-6 h-6"
                    onClick={() => selectedAgent && handleDeleteAgent(selectedAgent)}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>

        {isCreatingNew ? (
          <AgentForm
            onSave={handleSaveAgent}
            onCancel={() => {
              setIsCreatingNew(false);
            }}
            isLoading={isSaving || upsertMutation.isPending}
            mode="create"
          />
        ) : selectedAgent ? (
          <div className="flex flex-col h-full">
            <div className="flex-1 min-h-0">
              <AgentForm
                agent={selectedAgent}
                onSave={handleSaveAgent}
                isLoading={isSaving || upsertMutation.isPending}
                mode="edit"
              />
            </div>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-gray-200 rounded-full">
                <svg
                  className="w-8 h-8 text-gray-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900">No agent selected</h3>
              <p className="mt-2 text-sm text-gray-500">
                Select an agent from the sidebar or create a new one.
              </p>
              <button
                onClick={handleCreateNewAgent}
                className="mt-4 px-4 py-2  rounded-lg border border-primary transition-colors"
              >
                Create New Agent
              </button>
            </div>
          </div>
        )}
      </div>

      <div
        className={`overflow-clip fixed top-16 right-0 lg:block duration-500 ${isToolBarOpen ? 'w-60' : 'w-0'}`}
      >
        {/* <ToolsPanel TOOLS_DATA={TOOLS_DATA} onClose={closeToolBar} /> */}
        <PromptHistoryPanel onClose={closeToolBar} />
      </div>

      {/* Delete Modal - unchanged */}
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setAgentToDelete(null);
        }}
        header={
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 flex items-center justify-center bg-red-100 rounded-full">
              <svg
                className="w-5 h-5 text-red-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.768 0L4.732 16.5c-.77.833.192 2.5 1.732 2.5z"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Delete Agent</h3>
              <p className="text-sm text-gray-600">This action cannot be undone</p>
            </div>
          </div>
        }
        size="md"
        clickOutsideClose={true}
      >
        <div className="p-6">
          <p className="text-gray-600">
            Are you sure you want to delete <strong>{agentToDelete?.name}</strong>? All
            configuration and data associated with this agent will be permanently removed.
          </p>

          <div className="mt-8 flex justify-end gap-3">
            <button
              onClick={() => {
                setIsDeleteModalOpen(false);
                setAgentToDelete(null);
              }}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg"
            >
              Cancel
            </button>
            <button
              onClick={confirmDelete}
              className="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-lg"
            >
              Delete Agent
            </button>
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={isTestModalOpen}
        onClose={() => setIsTestModalOpen(false)}
        header={
          <div className="flex flex-col gap-2 p-2">
            <h3 className="text-lg font-bold">
              {testAgent ? `Agent | ${testAgent.name}` : 'Testing Agent'}
            </h3>
            <h4>{testAgent ? `${testAgent.model}` : ''}</h4>
          </div>
        }
        size="lg"
        clickOutsideClose={true}
      >
        <TestAgentModal
          isOpen={isTestModalOpen}
          onClose={() => setIsTestModalOpen(false)}
          agent={testAgent}
        />
      </Modal>
    </div>
  );
}
