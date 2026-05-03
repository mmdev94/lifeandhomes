import React, { useState } from 'react'
import { ComboboxOption as HeadlessComboboxOption } from '@headlessui/react'
import { classNames } from '../search.utils'
import type { PropertyItemProps } from '../search.types'
import { HomeIcon, MapPinIcon } from '@heroicons/react/24/outline'
import { HomeModernIcon, ArrowTopRightOnSquareIcon } from '@heroicons/react/20/solid'
import { getPropertyTypeLabel } from '@/components/features/properties/properties.utils'
import { Link } from '@/components/ui/link'
import { useSearchModal } from '@/hooks/use-search-modal'
import { addRecentSearch } from '../search.utils'

export const SearchPropertyItem: React.FC<PropertyItemProps> = ({
  item,
  isSelected = false,
  onHover
}) => {
  const [isHovering, setIsHovering] = useState(false)
  const { setOpen } = useSearchModal()

  const handleMouseEnter = () => {
    setIsHovering(true)
    if (onHover) {
      onHover(item)
    }
  }

  const handleMouseLeave = () => {
    setIsHovering(false)
  }

  return (
    <HeadlessComboboxOption
      key={item.id}
      value={item}
      className={classNames(
        "flex items-start px-3 py-2.5 cursor-pointer rounded-md transition-colors",
        (isHovering || isSelected) ? "bg-neutral-100 dark:bg-neutral-800" : ""
      )}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="flex-shrink-0 mr-3 text-neutral-500 dark:text-neutral-400 mt-0.5">
        <HomeIcon className="size-5" aria-hidden="true" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <Link
            to="/app/p/$puuid/s/details"
            params={{
              puuid: item.property.uuid,
            }}
            onClick={() => {
              addRecentSearch(item, 'property')
              setOpen(false)
            }}
            className='text-sm font-medium truncate hover:underline border-zinc-400 group flex items-center underline-offset-4 decoration-zinc-500 dark:decoration-zinc-400'
          >
            {item.label}
            <ArrowTopRightOnSquareIcon
              aria-hidden="true"
              className="size-5 shrink-0 ml-1.5 invisible group-hover:visible text-zinc-500 dark:text-zinc-400"
            />
          </Link>
        </div>
        {item.property && (
          <div className="mt-0.5 space-y-1.5">
            <p className="text-xs text-neutral-500 dark:text-neutral-400 truncate flex items-center">
              <MapPinIcon className="size-3 mr-1 flex-shrink-0" />
              {item.property.formatted_address}
            </p>

            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-neutral-500 dark:text-neutral-400">
              {item.property.property_type && (
                <div className="flex items-center">
                  <HomeModernIcon className="size-3 mr-1 flex-shrink-0" />
                  <span className="truncate">{getPropertyTypeLabel(item.property.property_type)}</span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </HeadlessComboboxOption>
  )
}

