'use client';

import React from 'react';
import { twMerge } from 'tailwind-merge';

type TabOption = 'Tools' | 'Files';

interface TabToggleProps {
  activeTab: TabOption;
  onChange: (tab: TabOption) => void;
  className?: string;
}

const TabToggle: React.FC<TabToggleProps> = ({ activeTab, onChange, className }) => {
  const options: TabOption[] = ['Tools', 'Files'];

  return (
    <div
      className={twMerge(
        'inline-flex items-center p-1 bg-[#F9FAFB] rounded-full border border-gray-100',
        className
      )}
    >
      {options.map((option) => {
        const isActive = activeTab === option;

        return (
          <button
            key={option}
            onClick={() => onChange(option)}
            className={twMerge(
              'relative px-6 py-2 flex-1 font-medium rounded-full transition-all duration-300 cursor-pointer',
              isActive
                ? 'bg-white text-gray-900 shadow-[0_2px_10px_rgba(0,0,0,0.05)]'
                : 'text-gray-500 hover:text-gray-700'
            )}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
};

export default TabToggle;
