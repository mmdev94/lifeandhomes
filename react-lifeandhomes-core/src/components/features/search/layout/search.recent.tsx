import React, { useState, useEffect } from 'react'
import { Subheading } from '@/components/ui/heading'
import { ComboboxOption as HeadlessComboboxOption } from '@headlessui/react'
import { ClockIcon } from '@heroicons/react/24/outline'
import { HomeIcon, UserIcon, BuildingOfficeIcon, ArrowTopRightOnSquareIcon } from '@heroicons/react/20/solid'
import { Link } from '@/components/ui/link'
import { Button } from '@/components/ui/button'
import { classNames, getRecentSearches, clearRecentSearches, formatTimestamp } from '../search.utils'
import { useSearchModal } from '@/hooks/use-search-modal'
import type { RecentSearchItem, SearchResultType, SearchRecentProps, RecentSearchItemComponentProps } from '../search.types'

export const SearchRecent: React.FC<SearchRecentProps> = () => {
  const [recentSearches, setRecentSearches] = useState<RecentSearchItem[]>([])
  const { setOpen } = useSearchModal()

  useEffect(() => {
    setRecentSearches(getRecentSearches())
  }, [])

  const handleClearRecent = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    clearRecentSearches()
    setRecentSearches([])
  }

  if (!recentSearches.length) {
    return null
  }

  return (
    <ul className="space-y-4 p-4 py-2">
      <li>
        <div className="flex items-center justify-between">
          <Subheading>
            Recent Searches
          </Subheading>
          <Button
            onClick={handleClearRecent}
          >
            Clear all
          </Button>
        </div>

        <ul className="mt-2 text-sm">
          {recentSearches.map((item) => {
            return (
              <RecentSearchItemComponent
                key={`${item.type}-${item.id}`}
                item={item}
                setOpen={setOpen}
              />
            )
          })}
        </ul>
      </li>
    </ul>
  )
}



const RecentSearchItemComponent: React.FC<RecentSearchItemComponentProps> = ({
  item,
  setOpen
}) => {

  const getItemIcon = (type: SearchResultType) => {
    switch (type) {
      case 'property':
        return <HomeIcon className="size-4" aria-hidden="true" />
      case 'listing':
        return <BuildingOfficeIcon className="size-4" aria-hidden="true" />
      case 'lead':
        return <UserIcon className="size-4" aria-hidden="true" />
      default:
        return <ClockIcon className="size-4" aria-hidden="true" />
    }
  }

  return (
    <HeadlessComboboxOption
      value={item}
      className={classNames(
        "flex items-start px-3 py-2.5 cursor-pointer rounded-md transition-colors hover:bg-neutral-100 dark:hover:bg-neutral-800"
      )}
    >
      <div className="flex-shrink-0 mr-3 text-neutral-500 dark:text-neutral-400 mt-0.5">
        {getItemIcon(item.type)}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <Link
            to={item.url}
            onClick={() => setOpen(false)}
            className='text-sm font-medium truncate hover:underline border-zinc-400 group flex items-center underline-offset-4 decoration-zinc-500 dark:decoration-zinc-400'
          >
            {item.label}
            <ArrowTopRightOnSquareIcon
              aria-hidden="true"
              className="size-5 shrink-0 ml-1.5 invisible group-hover:visible text-zinc-500 dark:text-zinc-400"
            />
          </Link>
          <span className="text-xs text-neutral-400 dark:text-neutral-500 ml-2">
            {formatTimestamp(item.timestamp)}
          </span>
        </div>

        {item.details && (
          <div className="mt-0.5">
            {item.details.address && (
              <p className="text-xs text-neutral-500 dark:text-neutral-400 truncate">
                {item.details.address}
              </p>
            )}
            {item.details.email && (
              <p className="text-xs text-neutral-500 dark:text-neutral-400 truncate">
                {item.details.email}
              </p>
            )}
            {item.details.description && (
              <p className="text-xs text-neutral-500 dark:text-neutral-400 truncate">
                {item.details.description}
              </p>
            )}
          </div>
        )}
      </div>
    </HeadlessComboboxOption>
  )
}
