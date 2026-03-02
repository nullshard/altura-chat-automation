'use client';

import {
  cardBinIcon,
  cardGearIcon,
  emailIcon,
  instagramIcon,
  messengerIcon,
  whatsappIcon,
} from '@/app/assets';
import Image from 'next/image';
import React from 'react';
import { twMerge } from 'tailwind-merge';

interface ChannelCardProps {
  title: string;
  channelType: 'whatsapp' | 'instagram' | 'messenger' | 'email';
  isConnected?: boolean;
  className?: string;
  onSettingsClick?: () => void;
  onDeleteClick?: () => void;
}

const ChannelCard: React.FC<ChannelCardProps> = ({
  title,
  channelType,
  isConnected = true,
  className,
  onSettingsClick,
  onDeleteClick,
}) => {
  let cT;
  switch (channelType) {
    case 'whatsapp':
      cT = whatsappIcon;
      break;
    case 'email':
      cT = emailIcon;
      break;
    case 'instagram':
      cT = instagramIcon;
      break;
    case 'messenger':
      cT = messengerIcon;
      break;
    default:
      break;
  }

  return (
    <div
      className={twMerge(
        'flex items-center justify-between px-6 py-4 bg-surface border border-gray-200 rounded-lg shadow-sm w-full',
        className
      )}
    >
      <div className="flex gap-4 items-center">
        {/* Icon Placeholder (Dollar sign box) */}
        <Image src={cT} alt="Source Icon" className="w-8 h-8 text-gray-400" />

        {/* Content */}
        <div className="flex flex-col font-space-grotesk">
          <h3 className="text-xl capitalize text-gray-900 mb-1">{title}</h3>
          <p className="text-md capitalize font-bold text-black dark:text-white">{channelType}</p>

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

export default ChannelCard;
