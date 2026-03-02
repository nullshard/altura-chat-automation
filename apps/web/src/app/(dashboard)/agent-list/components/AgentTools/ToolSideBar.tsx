/* eslint-disable react/jsx-no-undef */
'use client';

import React, { useState } from 'react';
import { twMerge } from 'tailwind-merge';
import TabToggle from '../../../../components/TabToggle/TabToggle';
import ToolItem from './ToolItem';
import { wrenchIcon } from '@/app/assets';
import Image from 'next/image';

export interface Tool {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'Basic' | 'Advanced';
}

const ToolsPanel = ({ TOOLS_DATA, onClose }: { TOOLS_DATA: Tool[]; onClose: () => void }) => {
  const [activeTab, setActiveTab] = useState<'Tools' | 'Files'>('Tools');
  const [enabledTools, setEnabledTools] = useState<Record<string, boolean>>({});

  const toggleTool = (id: string) => {
    setEnabledTools((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div
      className={twMerge(
        'max-h-[calc(100dvh-4rem)] w-full min-w-60 max-w-md bg-white shadow-2xl z-50 flex flex-col transition-transform duration-300 border-l border-gray-200'
      )}
    >
      {/* Header */}
      <div className="p-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Image src={wrenchIcon} alt="Tools" width={24} height={24} />
          <span className="text-xl font-medium">Tools</span>
        </div>
        <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full cursor-pointer">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path d="M6 18L18 6M6 6l12 12" strokeWidth={2} />
          </svg>
        </button>
      </div>

      {/* Tabs */}
      <div className="px-6 flex justify-center mb-4">
        <TabToggle activeTab={activeTab} onChange={setActiveTab} className="w-full" />
      </div>

      {/* List Content */}
      <div className="flex-1 overflow-y-auto px-6 pb-10">
        <section>
          <h3 className="text-sm font-medium text-gray-400 mb-2 mt-4 uppercase tracking-wider">
            Basic Tools
          </h3>
          <div className="divide-y divide-gray-50">
            {TOOLS_DATA.filter((t) => t.category === 'Basic').map((tool) => (
              <ToolItem
                key={tool.id}
                {...tool}
                enabled={!!enabledTools[tool.id]}
                onToggle={() => toggleTool(tool.id)}
              />
            ))}
          </div>
        </section>

        <section className="mt-8">
          <h3 className="text-sm font-medium text-gray-400 mb-2 uppercase tracking-wider">
            Advanced Tools
          </h3>
          {/* Map Advanced tools here... */}
          <div className="divide-y divide-gray-50">
            {TOOLS_DATA.map((tool) => (
              <ToolItem
                key={tool.id}
                {...tool}
                enabled={!!enabledTools[tool.id]}
                onToggle={() => toggleTool(tool.id)}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default ToolsPanel;
