'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { iconMap, iconOptions } from '@/lib/iconMapping';

interface IconSelectorProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  className?: string;
}

export default function IconSelector({ value, onChange, disabled, className }: IconSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const selectedIcon = iconOptions.find((opt) => opt.id === value);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (id: string) => {
    onChange(id);
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {/* Trigger button */}
      <button
        type="button"
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        className="w-full px-4 py-2 text-sm border border-gray-300 rounded-lg bg-white hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-colors flex items-center justify-between gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <div className="flex items-center gap-2">
          {selectedIcon ? (
            <div className="w-6 h-6 relative rounded overflow-hidden bg-gray-100">
              <Image
                src={iconMap[selectedIcon.id]}
                alt={selectedIcon.label}
                width={24}
                height={24}
                className="object-cover"
              />
            </div>
          ) : (
            <span>Select Agent Icon</span>
          )}
        </div>
        <svg
          className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Dropdown grid */}
      {isOpen && (
        <div className="absolute z-10 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg max-h-80 overflow-y-auto">
          <div className="p-2 grid grid-cols-3 gap-2">
            {iconOptions.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => handleSelect(option.id)}
                className={`flex flex-col items-center p-2 rounded hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                  value === option.id ? 'bg-primary-50 ring-2 ring-primary-500' : ''
                }`}
              >
                <div className="w-10 h-10 relative rounded-lg overflow-hidden bg-gray-100">
                  <Image
                    src={iconMap[option.id]}
                    alt={option.label}
                    width={40}
                    height={40}
                    className="object-cover"
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
