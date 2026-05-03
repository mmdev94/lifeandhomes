import React from 'react'
import { PaginationComponent } from '@/components/ui/pagination-component'

interface SearchPaginationProps {
  count: number
  next: string | null
  previous: string | null
  limit: number
  currentOffset: number
}

export const SearchPagination: React.FC<SearchPaginationProps> = ({
  count,
  next,
  previous,
  limit,
  currentOffset
}) => {
  return (
    <div className="px-4 mb-4">
      <PaginationComponent
        count={count}
        next={next}
        previous={previous}
        limit={limit}
        currentOffset={currentOffset}
        replace={true}
        preserveSearchParams={true}
      />
    </div>
  )
}
