'use client';

import React from 'react';
import Image from 'next/image';
import Switch from '@/app/components/Switches/ToggleSwitch';

interface ToolItemProps {
  icon: string;
  title: string;
  description: string;
  enabled: boolean;
  onToggle: (state: boolean) => void;
}

const ToolItem: React.FC<ToolItemProps> = ({ icon, title, description, enabled, onToggle }) => {
  return (
    <div className="flex items-start justify-between gap-4 py-3">
      <div className="flex gap-3 flex-col">
        {/* Next.js Image for SVG icons */}

        <div className="flex gap-2 items-center">
          <div className="mt-1 shrink-0">
            <Image src={icon} alt={title} width={24} height={24} />
          </div>
          <h4 className="text-sm font-semibold text-gray-900">{title}</h4>
          <Switch className={`ml-auto`} enabled={enabled} onChange={onToggle} />
        </div>
        <p className="text-xs leading-relaxed text-gray-500">{description}</p>
      </div>
    </div>
  );
};
export default ToolItem;
