import React from 'react'
import { Tabs } from '@/components/ui/tabs'
import { SearchCategoryList } from './search.category-list'
import { SearchLoading } from '../status/search.loading'
import { SearchError } from '../status/search.error'
import { SearchPagination } from './search.pagination'
import { useRouter } from '@tanstack/react-router'
import type {
  PropertySearchItem,
  ListingSearchItem,
  LeadSearchItem,
  RecentSearchItem,
  SearchResultType,
  PreviewItemType,
  TabItem,
  SearchCategoryResult
} from '../search.types'
import { isSearchItem } from '../search.utils'

interface SearchResultsProps {
  rawQuery: string
  query: string
  setActiveTab: (tab: SearchResultType) => void
  searchTabs: TabItem[]
  activeTabData: SearchCategoryResult[]
  hasResults: boolean
  isLoading: boolean
  error: Error | null
  previewItem: PreviewItemType
  setPreviewItem: (item: PreviewItemType) => void
  setPreviewType: (type: SearchResultType | null) => void
  setShowPreview: (show: boolean) => void
  isMobile: boolean
  isUpdateUrl?: boolean
  // Pagination props
  count?: number
  next?: string | null
  previous?: string | null
  limit?: number
  currentOffset?: number
}

export const SearchResults: React.FC<SearchResultsProps> = ({
  rawQuery,
  query,
  setActiveTab,
  searchTabs,
  activeTabData,
  hasResults,
  isLoading,
  error,
  previewItem,
  setPreviewItem,
  setPreviewType,
  setShowPreview,
  isMobile,
  isUpdateUrl = true,
  count = 0,
  next = null,
  previous = null,
  limit = 8,
  currentOffset = 0
}) => {
  const router = useRouter()

  const handleItemHover = (
    item: PropertySearchItem | ListingSearchItem | LeadSearchItem | RecentSearchItem,
    type: SearchResultType
  ) => {
    if (!item || isMobile) return

    setPreviewItem(item)
    setPreviewType(type)
    setShowPreview(true)
  }

  const handleTabChange = (tab: TabItem) => {
    const newActiveTab = tab.name === 'Properties'
      ? 'property'
      : tab.name === 'Listings'
        ? 'listing'
        : 'lead';

    setPreviewItem(null);
    setPreviewType(null);
    setShowPreview(false);

    if (isUpdateUrl) {
      // When changing tabs, clear all filters except the query
      const currentQuery = router.state.resolvedLocation?.search?.q || rawQuery;

      // Navigate with only q and category
      router.navigate({
        to: '/app/search',
        search: {
          ...(currentQuery ? { q: currentQuery } : {}),
          ...(newActiveTab !== 'property' ? { category: newActiveTab } : {})
        },
        replace: true
      });
    }

    setActiveTab(newActiveTab as SearchResultType);
  }

  return (
    <>
      {isLoading && rawQuery && (
        <div className="p-6 flex justify-center">
          <SearchLoading isLoading={isLoading} query={rawQuery} />
        </div>
      )}

      {!rawQuery && !isLoading && (
        <>
          <div className="px-4 py-2">
            <Tabs
              tabs={searchTabs}
              onTabChange={handleTabChange}
              className="mb-1"
            />

            {hasResults && (
              <ul className="space-y-2 pt-2">
                {activeTabData.map(({ items, type }) => (
                  <SearchCategoryList
                    key={type}
                    items={items}
                    type={type}
                    onItemHover={handleItemHover}
                    selectedItem={isSearchItem(previewItem) ? previewItem : null}
                  />
                ))}
              </ul>
            )}
          </div>
        </>
      )}

      {rawQuery && !isLoading && (
        <div>
          <Tabs
            tabs={searchTabs}
            onTabChange={handleTabChange}
            className="px-4 mt-2 mb-1"
          />

          {hasResults && (
            <ul className="space-y-2 p-4 pt-2">
              {activeTabData.map(({ items, type }) => (
                <SearchCategoryList
                  key={type}
                  items={items}
                  type={type}
                  onItemHover={handleItemHover}
                  selectedItem={isSearchItem(previewItem) ? previewItem : null}
                />
              ))}
            </ul>
          )}
        </div>
      )}

      {!isLoading && (
        <SearchError
          error={error instanceof Error ? error : null}
          isEmpty={!hasResults}
          query={query}
          rawQuery={rawQuery}
        />
      )}

      {!isLoading && hasResults && count > 0 && (
        <SearchPagination
          count={count}
          next={next}
          previous={previous}
          limit={limit}
          currentOffset={currentOffset}
        />
      )}
    </>
  )
}
