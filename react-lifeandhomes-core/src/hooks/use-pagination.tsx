import { useCallback } from 'react'
import { useRouter, type NavigateOptions } from '@tanstack/react-router'
import { SEARCH_RESULT_LIMIT } from '@/components/features/search/search.consts'

interface PaginationOptions {
  /** The total count of items */
  count: number
  /** The URL for the next page of results (can be null) */
  next: string | null
  /** The URL for the previous page of results (can be null) */
  previous: string | null
  /** The number of items per page (defaults to SEARCH_RESULT_LIMIT) */
  limit?: number
  /** The current offset (starting from 0) */
  currentOffset?: number
  /** Whether to replace the current history entry (default: true) */
  replace?: boolean
  /** Whether to preserve existing search params (default: true) */
  preserveSearchParams?: boolean
}

/**
 * A hook for handling pagination with API responses that include next/previous URLs
 * 
 * @example
 * ```tsx
 * const { 
 *   currentPage,
 *   totalPages,
 *   hasNextPage,
 *   hasPreviousPage,
 *   goToNextPage,
 *   goToPreviousPage,
 *   showPagination
 * } = usePagination({
 *   count: data.count,
 *   next: data.next,
 *   previous: data.previous,
 *   currentOffset: 0
 * })
 * 
 * if (showPagination) {
 *   return (
 *     <div>
 *       <button disabled={!hasPreviousPage} onClick={goToPreviousPage}>
 *         Previous
 *       </button>
 *       <span>Page {currentPage} of {totalPages}</span>
 *       <button disabled={!hasNextPage} onClick={goToNextPage}>
 *         Next
 *       </button>
 *     </div>
 *   )
 * }
 * ```
 */
export const usePagination = ({
  count,
  next,
  previous,
  limit = SEARCH_RESULT_LIMIT,
  currentOffset = 0,
  replace = true,
  preserveSearchParams = true
}: PaginationOptions) => {
  const router = useRouter()

  const getOffsetFromUrl = useCallback((url: string | null): number | null => {
    if (!url) return null

    try {
      const urlObj = new URL(url)
      const offset = urlObj.searchParams.get('offset')
      return offset ? parseInt(offset, 10) : null
    } catch (e) {
      return null
    }
  }, [])

  const nextOffset = getOffsetFromUrl(next)
  const prevOffset = getOffsetFromUrl(previous)

  const currentPage = Math.floor(currentOffset / limit) + 1
  const totalPages = Math.ceil(count / limit)

  const hasNextPage = nextOffset !== null
  const hasPreviousPage = currentOffset > 0
  const showPagination = count > limit

  const handleNavigate = useCallback((newOffset: number) => {
    const currentSearch = preserveSearchParams
      ? router.state.resolvedLocation?.search || {}
      : {}

    const searchParams: Record<string, any> = { ...currentSearch }
    searchParams.offset = String(newOffset)

    const options: NavigateOptions = {
      search: searchParams,
      replace
    }

    router.navigate(options)
  }, [router, preserveSearchParams, replace])

  const goToNextPage = useCallback(() => {
    if (nextOffset !== null) {
      handleNavigate(nextOffset)
    }
  }, [nextOffset, handleNavigate])

  const goToPreviousPage = useCallback(() => {
    if (currentOffset > 0) {
      if (prevOffset !== null) {
        handleNavigate(prevOffset);
      } else {
        const newOffset = Math.max(0, currentOffset - limit);
        handleNavigate(newOffset);
      }
    }
  }, [prevOffset, currentOffset, handleNavigate])

  const goToPage = useCallback((page: number) => {
    const newOffset = (page - 1) * limit
    handleNavigate(newOffset)
  }, [limit, handleNavigate])

  return {
    currentPage,
    totalPages,
    hasNextPage,
    hasPreviousPage,
    goToNextPage,
    goToPreviousPage,
    goToPage,
    showPagination,
    limit,
    currentOffset
  }
}
