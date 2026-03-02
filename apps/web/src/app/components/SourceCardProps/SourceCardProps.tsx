'use client';

import { cardBinIcon, cardGearIcon, dollarIcon } from '@/app/assets';
import { DollarSign } from 'lucide-react';
import Image from 'next/image';
import React from 'react';
import { twMerge } from 'tailwind-merge';

interface SourceCardProps {
  title: string;
  sourceType: string;
  isConnected?: boolean;
  className?: string;
  onSettingsClick?: () => void;
  onDeleteClick?: () => void;
}

const SourceCard: React.FC<SourceCardProps> = ({
  title,
  sourceType,
  isConnected = true,
  className,
  onSettingsClick,
  onDeleteClick,
}) => {
  return (
    <div
      className={twMerge(
        'flex items-center justify-between p-6 bg-surface border border-gray-200 rounded-lg shadow-sm min-w-xs max-w-sm',
        className
      )}
    >
      <div className="flex gap-4">
        {/* Icon Placeholder (Dollar sign box) */}
        <Image src={dollarIcon} alt="Source Icon" className="w-6 h-6 text-gray-400" />

        {/* Content */}
        <div className="flex flex-col font-space-grotesk">
          <h3 className="text-xl text-gray-900 mb-1">{title}</h3>
          <p className="text-base font-bold text-black dark:text-white">{sourceType}</p>

          {/* Status Badge */}
          <div className="">
            <span className="inline-flex items-center gap-2 px-3 py-0.1 bg-primary/20 text-primary-700 rounded-md text-sm font-medium border border-primary/30">
              <span className="w-2.5 h-2.5 bg-primary-900 rounded-full" />
              {isConnected ? 'Connected' : 'Disconnected'}
            </span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col justify-center items-center h-full gap-6 text-gray-500">
        <button
          onClick={onSettingsClick}
          className="hover:text-gray-800 transition-colors cursor-pointer"
          aria-label="Settings"
        >
          <Image src={cardGearIcon} alt="Settings Icon" className="w-6 h-6" />
        </button>

        <button
          onClick={onDeleteClick}
          className="hover:text-red-600 transition-colors cursor-pointer"
          aria-label="Delete"
        >
          <Image src={cardBinIcon} alt="Delete Icon" className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

export default SourceCard;
