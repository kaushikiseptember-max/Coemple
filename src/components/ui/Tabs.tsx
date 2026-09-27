import React from 'react';
import { cn } from '../../lib/utils';

export interface TabItem {
  id: string;
  label: string;
  count?: number | string;
  icon?: React.ReactNode;
}

export interface TabsProps {
  tabs: TabItem[];
  activeTab: string;
  onChange: (tabId: string) => void;
  className?: string;
  size?: 'sm' | 'md';
}

export const Tabs: React.FC<TabsProps> = ({
  tabs,
  activeTab,
  onChange,
  className,
  size = 'md',
}) => {
  return (
    <div
      className={cn(
        'flex items-center gap-1 border-b border-[#E7E7EB] dark:border-[#27272F] overflow-x-auto scrollbar-none',
        className
      )}
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            className={cn(
              'relative inline-flex items-center gap-2 border-b-2 font-medium transition-all duration-150 whitespace-nowrap select-none cursor-pointer',
              size === 'sm' ? 'px-3 py-2 text-xs' : 'px-4 py-2.5 text-sm',
              isActive
                ? 'border-[#8F7CFF] text-[#0B0B0D] dark:text-[#F7F7F9] font-semibold'
                : 'border-transparent text-[#71717A] dark:text-[#A1A1AA] hover:text-[#0B0B0D] dark:hover:text-[#F7F7F9] hover:border-[#DDD6FE] dark:hover:border-[#3F3F4E]'
            )}
          >
            {tab.icon}
            <span>{tab.label}</span>
            {tab.count !== undefined && (
              <span
                className={cn(
                  'rounded-full px-1.5 py-0.2 text-[10px] font-semibold leading-none',
                  isActive
                    ? 'bg-[#EEEAFE] text-[#6F5CE7] dark:bg-[rgba(143,124,255,0.2)] dark:text-[#C9C1FF]'
                    : 'bg-[#F0F0F4] text-[#71717A] dark:bg-[#22222A] dark:text-[#A1A1AA]'
                )}
              >
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};
