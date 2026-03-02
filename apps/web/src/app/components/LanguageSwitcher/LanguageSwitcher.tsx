'use client';

import { languageIcon } from '@/app/assets';
import Image from 'next/image';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { twMerge } from 'tailwind-merge';

interface LanguageSwitcherProps {
  className?: string;
  variant?: 'default' | 'text';
  buttonClassName?: string;
}

const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  className,
  variant = 'default',
  buttonClassName,
}) => {
  const { i18n } = useTranslation();
  const currentLang = i18n.language.split('-')[0]; // Handles 'en-US' etc.

  const setLanguage = (lang: string) => {
    i18n.changeLanguage(lang);
    localStorage.setItem('i18nextLng', lang);
  };

  const languages = [
    { code: 'en', label: 'EN' },
    { code: 'es', label: 'ES' },
  ];

  return (
    <div
      className={twMerge(
        'inline-flex items-center gap-3 px-3 py-1 bg-[#F2F2F2] rounded-md',
        className
      )}
    >
      {/* Globe Icon */}
      <Image src={languageIcon} height={16} width={16} alt="Language Icon" />

      <div className="flex items-center gap-2">
        {languages.map((lang) => {
          const isActive = currentLang === lang.code;
          return (
            <button
              key={lang.code}
              onClick={() => setLanguage(lang.code)}
              className={twMerge(
                'px-2 py-0 text-lg font-medium rounded-md transition-all cursor-pointer',
                isActive
                  ? 'bg-[#e6e6e6] text-primary' // Active: gray background, green text
                  : 'text-black hover:bg-gray-200', // Inactive: black text
                buttonClassName
              )}
            >
              {lang.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default LanguageSwitcher;
