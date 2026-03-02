'use client';

import { moonIcon } from '@/app/assets';
import { useTheme } from '@/app/context/ThemeContext';
import { Sun } from 'lucide-react';
import Image from 'next/image';
import React from 'react';
import { twMerge } from 'tailwind-merge';

interface ThemeSwitcherProps {
  className?: string;
  buttonClassName?: string;
  iconSize?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  variant?: 'icon' | 'button' | 'switch';
}

const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({
  className,
  buttonClassName,
  iconSize = 'md',
  showLabel = false,
}) => {
  const { theme, toggleTheme, isDark } = useTheme();

  // const sizeClasses = {
  //   sm: 'w-6 h-6',
  //   md: 'w-8 h-8',
  //   lg: 'w-9 h-9',
  // };

  // const iconSizes = {
  //   sm: 'w-4 h-4',
  //   md: 'w-5 h-5',
  //   lg: 'w-6 h-6',
  // };

  return (
    <button
      onClick={toggleTheme}
      className={twMerge('flex items-center px-3 py-2', buttonClassName)}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {isDark ? (
        <>
          <Sun className="h-5 w-5 text-white" />
          {showLabel && 'Light Mode'}
        </>
      ) : (
        <>
          <Image src={moonIcon} alt="Moon Icon" className={'h-5 w-5'} />
          {showLabel && 'Dark Mode'}
        </>
      )}
    </button>
  );
};

export default ThemeSwitcher;
