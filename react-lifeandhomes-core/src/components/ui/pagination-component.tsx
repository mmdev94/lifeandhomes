import React from 'react'
import { usePagination } from '@/hooks/use-pagination'
import { Pagination } from '@/components/ui/pagination'
import { Button } from '@/components/ui/button'
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/20/solid'

export interface PaginationComponentProps {
  /** The total count of items */
  count: number
  /** The URL for the next page of results (can be null) */
  next: string | null
  /** The URL for the previous page of results (can be null) */
  previous: string | null
  /** The number of items per page */
  limit?: number
  /** The current offset (starting from 0) */
  currentOffset?: number
  /** Whether to replace the current history entry (default: true) */
  replace?: boolean
  /** Whether to preserve existing search params (default: true) */
  preserveSearchParams?: boolean
  /** Additional className for the pagination component */
  className?: string
  /** Additional styling properties */
  style?: React.CSSProperties
}

/**
 * A reusable pagination component that works with API responses that include next/previous URLs
 * 
 * @example
 * ```tsx
 * <PaginationComponent
 *   count={data.count}
 *   next={data.next}
 *   previous={data.previous}
 *   currentOffset={0}
 * />
 * ```
 */
export const PaginationComponent: React.FC<PaginationComponentProps> = ({
  count,
  next,
  previous,
  limit,
  currentOffset,
  replace = true,
  preserveSearchParams = true,
  className,
  style
}) => {
  const {
    currentPage,
    totalPages,
    hasNextPage,
    hasPreviousPage,
    goToNextPage,
    goToPreviousPage,
    showPagination
  } = usePagination({
    count,
    next,
    previous,
    limit,
    currentOffset,
    replace,
    preserveSearchParams
  })

  if (!showPagination) {
    return null
  }

  return (
    <div className={`mt-4 ${className || ''}`} style={style}>
      <Pagination className="justify-between items-center">
        <Button
          plain
          disabled={!hasPreviousPage}
          onClick={() => hasPreviousPage && goToPreviousPage()}
          className="flex items-center gap-1"
        >
          <ChevronLeftIcon className="h-4 w-4" />
          Previous
        </Button>

        <div className="text-sm text-zinc-600 dark:text-zinc-400">
          Page {currentPage} of {totalPages}
        </div>

        <Button
          plain
          disabled={!hasNextPage}
          onClick={() => hasNextPage && goToNextPage()}
          className="flex items-center gap-1"
        >
          Next
          <ChevronRightIcon className="h-4 w-4" />
        </Button>
      </Pagination>
    </div>
  )
}
