'use client';

import { gearIcon2 } from '@/app/assets';
import Image from 'next/image';
import React, { useState, useRef, useEffect } from 'react';
import { twMerge } from 'tailwind-merge';

interface ModelOption {
  id: string;
  label: string;
}

interface ModelGroup {
  group: string;
  items: ModelOption[];
}

interface ModelSelectorProps {
  groups: ModelGroup[];
  value?: string;
  onChange?: (id: string) => void;
  onConfigureCredentials?: () => void;
  actionTitle?: string;
  placeholder?: string;
  className?: string;
}

export const ModelSelector: React.FC<ModelSelectorProps> = ({
  groups,
  value,
  onChange,
  onConfigureCredentials,
  actionTitle = 'Configure Credentials',
  placeholder = 'Select Model',
  className,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  // Get selected label
  const selectedLabel = value
    ? groups.flatMap((g) => g.items).find((item) => item.id === value)?.label
    : placeholder;

  return (
    <div
      ref={ref}
      className={twMerge('relative inline-block min-w-24 font-space-grotesk', className)}
    >
      {/* Trigger button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full px-4 py-2.5 text-sm text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
      >
        <span className="truncate">{selectedLabel}</span>
        <svg
          className={twMerge('w-4 h-4 text-gray-400 transition-transform', isOpen && 'rotate-180')}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute left-0 top-full mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg z-50 py-2">
          {/* Groups */}
          {groups.map((group, groupIndex) => (
            <div key={group.group}>
              {/* Group header */}
              <div className="px-4">
                <span className="text-xs font-bold text-black uppercase tracking-wide">
                  {group.group}
                </span>
              </div>

              {/* Group items */}
              <div className="mb-1">
                {group.items.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onChange?.(item.id);
                      setIsOpen(false);
                    }}
                    className={twMerge(
                      'w-[calc(100%-2rem)] rounded-lg ml-4 px-4 py-2.5 text-sm text-gray-700 text-left hover:bg-gray-50 transition-colors flex items-center justify-between',
                      value === item.id && 'bg-primary-100/30 text-primary-600 font-medium'
                    )}
                  >
                    <span>{item.label}</span>
                    {value === item.id && (
                      <svg
                        className="w-4 h-4 text-primary-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    )}
                  </button>
                ))}
              </div>

              {/* Separator between groups */}
              {groupIndex < groups.length - 1 && (
                <div className="border-t border-gray-100 mx-4 my-2" />
              )}
            </div>
          ))}

          {/* Action button */}
          {onConfigureCredentials && (
            <>
              <div className="px-4">
                <span className="text-xs font-bold text-black uppercase tracking-wide">Action</span>
              </div>
              <div className="my-2" />
              <button
                type="button"
                onClick={() => {
                  onConfigureCredentials();
                  setIsOpen(false);
                }}
                className="w-full px-4 py-2.5 text-sm text-gray-700 text-left hover:bg-gray-50 transition-colors flex items-center gap-2"
              >
                <Image src={gearIcon2} alt="Settings Icon" className="w-4 h-4 text-gray-400" />
                {actionTitle}
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
};
export default ModelSelector;
