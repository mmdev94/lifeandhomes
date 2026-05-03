import React from 'react'
import type { SearchLoadingProps } from '../search.types'

export const SearchLoading: React.FC<SearchLoadingProps> = ({ isLoading, query }) => {
  if (!isLoading) return null

  const getSearchType = () => {
    if (!query) return 'items'
    if (query.startsWith('#')) return 'properties'
    if (query.startsWith('>')) return 'listings'
    if (query.startsWith('/')) return 'leads'
    return 'items'
  }

  const loadingText = `Searching ${getSearchType()}...`

  return (
    <div className="flex items-center space-x-2">
      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-neutral-800 dark:border-neutral-200"></div>

      <span className="text-sm text-neutral-600 dark:text-neutral-400">{loadingText}</span>
    </div>
  )
}

export const SearchLoadingInline: React.FC<Pick<SearchLoadingProps, 'isLoading'>> = ({ isLoading }) => {
  if (!isLoading) return null

  return (
    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-neutral-800 dark:border-neutral-200"></div>
  )
}
