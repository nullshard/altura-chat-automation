'use client';

import React from 'react';
import Link from 'next/link';

export interface TabItem {
  tab: string;
  label: string;
  component: React.ReactNode;
}

export interface TabSwitcherProps {
  tabs: TabItem[];
  activeTab: string;
}

export default function TabSwitcher({ tabs, activeTab }: TabSwitcherProps) {
  return (
    <div className="w-full">
      <nav className="flex gap-2 flex-wrap border-b border-gray-300" aria-label="Tabs">
        {tabs.map((item) => {
          const isActive = activeTab === item.tab;

          return (
            <Link
              key={item.tab}
              href={`/admin?tab=${item.tab}`}
              // scroll={false} prevents jumping to top of page on tab switch
              scroll={false}
              className={`
                whitespace-nowrap py-4 px-2 border-b-2 font-medium text-sm transition-all 
                ${
                  isActive
                    ? 'border-black text-black'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }
              `}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
