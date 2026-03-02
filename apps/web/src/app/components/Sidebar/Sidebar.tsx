'use client';

import React, { useEffect } from 'react';
import { twMerge } from 'tailwind-merge';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useMe } from '@/features/auth';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from '@/app/components/LanguageSwitcher/LanguageSwitcher';
import Image from 'next/image';
import { carlosIcon, falconIcon, logoFull } from '@/app/assets';
import { ChevronsUpDown } from 'lucide-react';

interface SidebarItem {
  icon?: React.ReactNode;
  label: string;
  href: string;
  children?: SidebarItem[];
}

interface SidebarProps {
  items: SidebarItem[];
  className?: string;
  logo?: React.ReactNode;
  onLogout?: () => void;
  // New props for external control
  isOpen: boolean;
  closeSidebar: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  items,
  className,
  logo,
  onLogout,
  isOpen,
  closeSidebar,
}) => {
  const pathname = usePathname();
  const { data: meData } = useMe();
  const userData = meData?.user;

  // Prevent scrolling when sidebar is open on mobile
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const isActive = (href: string) => {
    return pathname === href || pathname?.startsWith(`${href}/`);
  };

  const renderSidebarItem = (item: SidebarItem) => (
    <li key={item.href}>
      <Link
        href={item.href}
        onClick={closeSidebar} // Close sidebar when a link is clicked
        className={twMerge(
          'flex items-center capitalize py-2 px-4 my-1 text-gray-700 rounded-lg hover:bg-primary-50 hover:text-primary-600 transition-colors',
          isActive(item.href) && 'font-bold border border-primary rounded-lg bg-primary/10'
        )}
      >
        {item.icon && <span className="mr-3">{item.icon}</span>}
        <span>{item.label}</span>
      </Link>
    </li>
  );

  return (
    <>
      {/* Overlay with Smooth Transition */}
      <div
        className={twMerge(
          'lg:hidden fixed inset-0 bg-black/50 z-30 transition-opacity duration-300 ease-in-out',
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        )}
        onClick={closeSidebar}
      />

      {/* Sidebar Container */}
      <div
        className={twMerge(
          'fixed px-3 left-0 top-0 h-screen bg-white border-r border-gray-200 z-40 transition-transform duration-300 ease-in-out',
          'w-64',
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
          'lg:sticky lg:h-screen lg:top-0', // Desktop behavior: stays in layout
          className
        )}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-4 flex items-center justify-center py-8 border-b border-b-gray-200">
            <Image
              src={logoFull}
              alt="Logo"
              width={150}
              height={100}
              className="max-w-50 w-full object-contain"
            />
          </div>

          {/* User info */}
          <div className="py-3 mb-10">
            <div className="flex gap-3 items-center">
              {userData?.avatar ? (
                <Image
                  src={userData.avatar}
                  alt="User Avatar"
                  width={40}
                  height={40}
                  className="rounded-lg"
                />
              ) : (
                <div className="h-10 w-10 bg-primary-100 rounded-lg flex items-center justify-center text-primary-700 font-bold">
                  {userData?.name?.charAt(0) || userData?.email?.charAt(0) || 'U'}
                </div>
              )}

              <div>
                <p className="text-sm font-medium">
                  {userData?.name || userData?.email || 'Loading...'}
                </p>
                <p className="text-xs text-gray-500 truncate max-w-[120px]">
                  {userData?.email || ''}
                </p>
              </div>
            </div>
          </div>

          <div className="my-2 border border-primary rounded-lg flex gap-4  px-4 bg-primary/10 py-1 items-center">
            <span className="inline-block h-3 w-3 bg-primary/70 rounded-full"></span>
            <p className="text-primary font-medium">Activo</p>
          </div>

          {/* Navigation */}
          <nav className="flex-1">
            <h2 className="font-bold pt-3">Plataforma</h2>
            <ul className="space-y-1">{items.map(renderSidebarItem)}</ul>
          </nav>

          {/* Bottom section */}
          <div className="border-t py-3 border-gray-200 space-y-3">
            <div className="sm:hidden flex justify-end">
              <LanguageSwitcher />
            </div>
            <div className="m-1 text-sm rounded-lg border border-black/30 px-4 py-2">
              <p className="flex gap-3 items-center font-space-grotesk font-medium">
                <span className="h-3 w-3 bg-primary rounded-full inline-block"></span>
                Suscripción activada
              </p>
              <p>129.000 mensual</p>
            </div>

            <Link
              href="/profile"
              onClick={closeSidebar}
              className="flex items-center w-full py-3 text-sm rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Image src={falconIcon} alt="Profile" width={24} height={24} className="mr-2" />
              <span className="truncate flex-1 text-left">{userData?.email || 'Loading...'}</span>
              <ChevronsUpDown className="ml-auto shrink-0" size={16} />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
