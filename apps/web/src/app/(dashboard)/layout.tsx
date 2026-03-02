'use client';

import React from 'react';
import Sidebar from '@/app/components/Sidebar/Sidebar';
// import { useAuth } from '@/contexts/AuthContext';
import { useParams, usePathname, useRouter } from 'next/navigation';
import { Loader2, Menu, User2, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import ThemeSwitcher from '../components/ThemeSwitcher/ThemeSwitcher';
import LanguageSwitcher from '../components/LanguageSwitcher/LanguageSwitcher';
import Head from 'next/head';
import Image from 'next/image';
import {
  agentListIcon,
  analyticsIcon,
  bellIcon,
  dataSourceIcon,
  gearIcon2,
  homeIcon,
  languageIcon,
} from '../assets';

const sidebarItems = [
  {
    label: 'Agent List',
    href: '/agent-list',
    icon: <Image src={agentListIcon} alt="Dashboard Icon" className="h-5 w-5" />,
  },
  {
    label: 'Data Sources',
    href: '/data-sources',
    icon: <Image src={dataSourceIcon} alt="Data Source Icon" className="h-5 w-5" />,
  },
  {
    label: 'Channels',
    href: '/channels',
    icon: <Image src={languageIcon} alt="Language Icon" className="h-5 w-5" />,
  },
  {
    label: 'Analytics',
    href: '/analytics',
    icon: <Image src={analyticsIcon} alt="Analytics Icon" className="h-5 w-5" />,
  },
  {
    label: 'Settings',
    href: '/settings',
    icon: <Image src={gearIcon2} alt="Language Icon" className="h-5 w-5" />,
  },
  {
    label: 'Administration',
    href: '/admin',
    icon: <User2 className="h-5 w-5" />,
  },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  // const { user, isLoading, logout } = useAuth();
  const router = useRouter();
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);
  const { t } = useTranslation();

  const toggleSideBar = () => {
    setIsSidebarOpen((s) => !s);
  };
  const onCloseSidebar = () => {
    setIsSidebarOpen(false);
  };

  // Internationalized sidebar items

  const handleLogout = async () => {
    // await logout();
    router.push('/login');
  };

  // if (isLoading) {
  //   return (
  //     <div className="min-h-screen flex items-center justify-center">
  //       <Loader2 className="w-8 h-8 animate-spin text-primary-600" />
  //     </div>
  //   );
  // }

  // if (!user) {
  //   router.push('/login');
  //   return null;
  // }

  return (
    <div className="min-h-screen bg-gray-50 max-w-full overflow-x-clip">
      <div className="flex">
        <Sidebar
          //remove admin from
          items={sidebarItems}
          onLogout={handleLogout}
          logo={
            <div className="flex items-center">
              <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center mr-2">
                <span className="text-white font-bold">A</span>
              </div>
              <span className="text-xl font-bold text-gray-900">AppName</span>
            </div>
          }
          isOpen={isSidebarOpen}
          closeSidebar={onCloseSidebar}
        />
        <main className="flex-1 max-w-full bg-[#E5E5E5]">
          <Header toggleSideBar={toggleSideBar} isSidebarOpen={isSidebarOpen} />
          <div className="">{children}</div>
        </main>
      </div>
    </div>
  );
}

const Header = ({
  toggleSideBar,
  isSidebarOpen,
}: {
  toggleSideBar: () => void;
  isSidebarOpen: boolean;
}) => {
  const { t } = useTranslation();
  //get current route
  const currentPath = usePathname();
  console.log(currentPath);

  return (
    <header className="sticky top-0 left-0 z-30">
      <div className="flex items-center h-16 justify-between bg-surface border-b border-gray-200 px-4 py-3 shadow-sm lg:px-6">
        <div className="flex gap-4 items-center">
          <div className="border-r pr-4 border-gray-400">
            <Image src={homeIcon} alt="Home Icon" className="w-7 h-7" />
          </div>
          <p className="text-gray-500 capitalize font-space-grotesk">
            {currentPath === '/profile'
              ? 'Profile'
              : sidebarItems.find((item) => item.href === currentPath)?.label || 'dashboard'}
          </p>
        </div>
        <div className="flex gap-2 items-center">
          <ThemeSwitcher />

          <div className="hidden sm:block">
            <LanguageSwitcher />
          </div>

          <Image src={bellIcon} alt="Notifications" className="w-6 h-6 cursor-pointer" />

          <button
            className="lg:hidden p-2 rounded-md hover:bg-gray-100 transition-colors z-30"
            onClick={toggleSideBar}
          >
            {!isSidebarOpen ? <Menu className="w-6 h-6" /> : <X className="w-6 h-6" />}
          </button>
        </div>
      </div>
    </header>
  );
};
