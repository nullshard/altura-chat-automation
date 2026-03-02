import { React } from 'react';

export interface TabItem {
  tab: string;
  label: string;
  component: React.ReactNode;
}

export interface TabSwitcherProps {
  tabs: TabItem[];
  activeTab: string;
}
