'use client';

import React from 'react';
import { twMerge } from 'tailwind-merge';

interface SwitchProps {
  enabled: boolean;
  onChange: (state: boolean) => void;
  className?: string;
}

const Switch: React.FC<SwitchProps> = ({ enabled, onChange, className = '' }) => {
  return (
    <button
      onClick={() => onChange(!enabled)}
      className={twMerge(
        className,
        'relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors duration-200 ease-in-out',
        enabled ? 'bg-primary' : 'bg-gray-200'
      )}
    >
      <span
        className={twMerge(
          'inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out mt-0.5',
          enabled ? 'translate-x-5.5' : 'translate-x-0.5'
        )}
      />
    </button>
  );
};

export default Switch;
