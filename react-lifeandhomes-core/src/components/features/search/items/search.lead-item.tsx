import React, { useState } from 'react'
import { ComboboxOption as HeadlessComboboxOption } from '@headlessui/react'
import { classNames } from '../search.utils'
import type { LeadItemProps } from '../search.types'
import { UserIcon } from '@heroicons/react/24/outline'
import { ArrowTopRightOnSquareIcon } from '@heroicons/react/20/solid'
import { Link } from '@/components/ui/link'
import { useSearchModal } from '@/hooks/use-search-modal'
import { addRecentSearch } from '../search.utils'

export const SearchLeadItem: React.FC<LeadItemProps> = ({
  item,
  isSelected = false,
  onHover
}) => {
  const [isHovering, setIsHovering] = useState(false)

  const handleMouseEnter = () => {
    setIsHovering(true)
    if (onHover) {
      onHover(item)
    }
  }

  const handleMouseLeave = () => {
    setIsHovering(false)
  }

  const { setOpen } = useSearchModal()

  return (
    <HeadlessComboboxOption
      key={item.id}
      value={item}
      className={classNames(
        "flex items-center px-3 py-2 cursor-pointer rounded-md transition-colors",
        (isHovering || isSelected) ? "bg-neutral-100 dark:bg-neutral-800" : ""
      )}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={() => {
        addRecentSearch(item, 'lead')
        setOpen(false)
      }}
    >
      <div className="flex-shrink-0 mr-3 text-neutral-500 dark:text-neutral-400">
        <UserIcon className="size-5" aria-hidden="true" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <Link
            to="/"
            onClick={(e) => {
              e.stopPropagation()
              addRecentSearch(item, 'lead')
              setOpen(false)
            }}
            className='text-sm font-medium truncate hover:underline border-zinc-400 group flex items-center underline-offset-4 decoration-zinc-500 dark:decoration-zinc-400'
          >
            {item.lead.name}
            <ArrowTopRightOnSquareIcon
              aria-hidden="true"
              className="size-5 shrink-0 ml-1.5 invisible group-hover:visible text-zinc-500 dark:text-zinc-400"
            />
          </Link>
        </div>
        {item.lead.email && (
          <p className="text-xs text-neutral-500 dark:text-neutral-400 truncate">
            {item.lead.email}
          </p>
        )}
      </div>
    </HeadlessComboboxOption>
  )
}
