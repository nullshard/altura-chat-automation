'use client';

import React from 'react';
import { twMerge } from 'tailwind-merge';
import { X, Terminal } from 'lucide-react';

export interface HistoryItem {
  id: string;
  type: 'prompt' | 'tool' | 'response';
  title: string;
  timestamp: string;
  model?: string;
  mem?: string;
  data?: string;
}

// Example data matching the image
const HISTORY_DATA: HistoryItem[] = [
  {
    id: '1',
    type: 'prompt',
    title: 'Prompt History',
    timestamp: '2/01/2026 - 3:08:44 p.m',
    model: 'Gemini-3-pro-preview',
    mem: 'none',
    data: 'none',
  },
  {
    id: '2',
    type: 'prompt',
    title: 'Prompt History',
    timestamp: '2/01/2026 - 3:30:20 p.m',
    model: 'Gemini-3-pro-preview',
    mem: 'none',
    data: 'none',
  },
  { id: '3', type: 'tool', title: 'Python Runner', timestamp: '2/01/2026 - 4:10:30 p.m' },
  {
    id: '4',
    type: 'response',
    title: 'Response',
    timestamp: '2/01/2026 - 4:20:30 p.m',
    model: 'Gemini-3-pro-preview',
    mem: 'none',
    data: 'none',
  },
];

const PromptHistoryPanel = ({ onClose }: { onClose: () => void }) => {
  return (
    <div
      className={twMerge(
        'h-screen w-full min-w-60 max-w-md bg-white shadow-2xl z-50 flex flex-col transition-transform duration-300 border-l border-gray-100'
      )}
    >
      {/* Header */}
      <div className="p-6 flex items-center justify-between">
        <span className="text-xl font-semibold text-gray-800">Prompt History</span>
        <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-lg transition-colors">
          <X className="w-6 h-6 text-gray-600" />
        </button>
      </div>

      {/* List Content */}
      <div className="flex-1 overflow-y-auto px-4 space-y-4 pb-10">
        {HISTORY_DATA.map((item) => (
          <div
            key={item.id}
            className="bg-[#F8F9FA] rounded-xl p-4 flex flex-col gap-1 transition-hover hover:ring-1 hover:ring-gray-200"
          >
            {/* Timestamp */}
            <span className="text-[11px] text-gray-500 font-medium">{item.timestamp}</span>

            {/* Title Section */}
            <div className="flex items-center gap-2 mb-1">
              {item.type === 'tool' && (
                <Terminal className="w-5 h-5 text-gray-700" strokeWidth={2.5} />
              )}
              <h3 className="text-[17px] font-semibold text-gray-900">{item.title}</h3>
            </div>

            {/* Metadata (only for prompt/response) */}
            {item.model && (
              <div className="space-y-0.5">
                <p className="text-[15px] text-gray-600">
                  <span className="font-medium">Model:</span> {item.model}
                </p>
                <p className="text-[15px] text-gray-600">
                  <span className="font-medium">Mem:</span> {item.mem}
                </p>
                <p className="text-[15px] text-gray-600">
                  <span className="font-medium">Data:</span> {item.data}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default PromptHistoryPanel;
