import React from 'react'
import { classNames } from '../search.utils'
import type { Hotkey } from '../search.types'
import { useUserPermissions } from '@/hooks/use-user-permissions'
import { useSearchModal } from '@/hooks/use-search-modal'
import { Button } from '@/components/ui/button'
import { useNavigate } from '@tanstack/react-router'

export const SearchFooter: React.FC<{
  rawQuery: string,
  activeTab?: 'property' | 'listing' | 'lead'
}> = ({ rawQuery, activeTab = 'property' }) => {
  const { canViewListings } = useUserPermissions()

  const baseHotkeys: Hotkey[] = [
    { key: '#', active: rawQuery.startsWith('#'), label: 'to access properties' },
    ...(canViewListings ? [{ key: '>', active: rawQuery.startsWith('>'), label: 'for listings' }] : []),
    { key: '/', active: rawQuery.startsWith('/'), label: 'for leads' },
  ]

  const hotkeys = baseHotkeys

  return (
    <div className="flex flex-wrap items-center justify-between px-4 py-2.5 text-xs bg-gray-50 dark:bg-neutral-800 rounded-b-xl">
      <div className="flex flex-wrap items-center">
        Type{' '}
        {hotkeys.map((hotkey, idx) => (
          <React.Fragment key={hotkey.key}>
            <kbd
              className={classNames(
                'mx-1 flex size-5 items-center justify-center rounded-sm border font-semibold sm:mx-2 text-neutral-700 dark:text-neutral-200',
                hotkey.active ? 'border-[Highlight] text-[Highlight]' : ''
              )}
            >
              {hotkey.key}
            </kbd>
            <span>
              {hotkey.label}
              {idx < hotkeys.length - 1 && ','}
            </span>
            {idx < hotkeys.length - 1 && ' '}
          </React.Fragment>
        ))}
      </div>

      <div className="mt-2 sm:mt-0">
        <AdvancedSearchButton query={rawQuery} activeTab={activeTab} />
      </div>
    </div>
  )
}

interface AdvancedSearchButtonProps {
  query: string;
  activeTab: 'property' | 'listing' | 'lead';
}

const AdvancedSearchButton: React.FC<AdvancedSearchButtonProps> = ({ query, activeTab }) => {
  const { setOpen } = useSearchModal();
  const navigate = useNavigate();

  const handleAdvancedSearch = () => {
    setOpen(false);
    navigate({
      to: '/app/search',
      search: {
        q: query,
        category: activeTab
      }
    });
  };

  return (
    <Button
      color='blue'
      onClick={handleAdvancedSearch}
      className="flex items-center !text-xs !p-1 !px-1.5 h-auto"
    >
      Advanced Filters
    </Button>
  );
}
