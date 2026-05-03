import React from 'react';
import { Select } from './select';
import { Link } from './link';

export interface TabItem {
  name: string;
  href: string;
  current?: boolean;
}

export interface TabsProps {
  tabs: TabItem[];
  className?: string;
  onTabChange?: (tab: TabItem) => void;
}

function classNames(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(' ');
}

export const Tabs: React.FC<TabsProps> = ({ tabs, className = '', onTabChange }) => {
  const currentTab = tabs.find((tab) => tab.current) || tabs[0];

  const handleSelectChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedTab = tabs.find((tab) => tab.name === event.target.value);
    if (selectedTab && onTabChange) {
      onTabChange(selectedTab);
    }
  };

  return (
    <div className={className}>
      <nav
        aria-label="Tabs"
        className="-mb-px hidden sm:flex space-x-3 justify-center sm:justify-start relative"
      >
        {tabs.map((tab) => (
          <Link
            key={tab.name}
            to={tab.href}
            aria-current={tab.current ? 'page' : undefined}
            className={classNames(
              tab.current
                ? 'text-zinc-900 dark:text-zinc-300'
                : 'text-zinc-700 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-300',
              'border-b-2 px-1 py-1.5 text-sm font-medium whitespace-nowrap transition-colors duration-200',
              tab.current
                ? 'border-zinc-500'
                : 'border-transparent hover:border-zinc-300'
            )}
            onClick={(e) => {
              if (onTabChange) {
                e.preventDefault();
                onTabChange(tab);
              }
            }}
          >
            {tab.name}
          </Link>
        ))}
      </nav>

      <div className="block sm:hidden px-4 py-2">
        <Select value={currentTab.name} onChange={handleSelectChange} className="w-full max-w-xs mx-auto">
          {tabs.map((tab) => (
            <option key={tab.name} value={tab.name}>
              {tab.name}
            </option>
          ))}
        </Select>
      </div>
    </div>
  );
};
