'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import { twMerge } from 'tailwind-merge';
import { iconMap } from '@/lib/iconMapping';
import { Agent } from '@/types';

interface AgentSidebarProps {
  agents: Agent[];
  selectedAgentId?: string;
  onSelectAgent: (agent: Agent) => void;
  onCreateNewAgent: () => void;
  className?: string;
}

const AgentSidebar: React.FC<AgentSidebarProps> = ({
  agents,
  selectedAgentId,
  onSelectAgent,
  onCreateNewAgent,
  className,
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  // Memoize filtered agents to prevent unnecessary re-renders
  const filteredAgents = useMemo(() => {
    return agents.filter(
      (agent) =>
        agent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        agent.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [agents, searchTerm]);

  return (
    <div
      className={twMerge(
        'flex min-w-64 flex-col transition-transform duration-300',
        'sticky top-0 self-start',
        'max-h-[calc(100dvh-4rem)]',
        className
      )}
    >
      {/* Agent List - Scrollable area */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 space-y-2">
          {filteredAgents.length > 0 ? (
            filteredAgents.map((agent) => (
              <button
                key={agent.id}
                onClick={() => onSelectAgent(agent)}
                className={twMerge(
                  'w-full p-2 text-left rounded-lg transition-colors cursor-pointer border border-transparent',
                  'flex items-center gap-3 group',
                  selectedAgentId === agent.id
                    ? 'bg-primary/20 border-primary'
                    : 'bg-[#F1F2F3] hover:bg-gray-50 hover:border-gray-300'
                )}
              >
                {/* Agent Icon with Image component */}
                <div className="flex-shrink-0 w-8 h-8 relative rounded-lg overflow-hidden bg-gray-300 p-0.5">
                  {iconMap[agent.icon] ? (
                    <Image
                      src={iconMap[agent.icon]}
                      alt={agent.name}
                      width={32}
                      height={32}
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gray-300 rounded-sm">
                      <span className="text-gray-500 font-medium">
                        {agent.name.charAt(0).toUpperCase()}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-gray-900 truncate">{agent.name}</h3>
                </div>
              </button>
            ))
          ) : (
            <div className="text-center py-8">
              <div className="w-12 h-12 mx-auto mb-3 flex items-center justify-center bg-gray-200 rounded-full">
                <svg
                  className="w-6 h-6 text-gray-500"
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
              <p className="text-sm text-gray-500">No agents found</p>
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="mt-2 text-sm text-blue-600 hover:text-blue-500"
                >
                  Clear search
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Create New Agent Button */}
      <div className="px-4 py-3 border-t border-gray-200">
        <button
          onClick={onCreateNewAgent}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 border text-primary-800 border-primary-800 hover:text-white rounded-lg hover:bg-primary-600 transition-colors shadow-sm"
        >
          Create new agent
        </button>
      </div>
    </div>
  );
};

export default AgentSidebar;
