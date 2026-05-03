import React from 'react'
import { SearchResults } from '@/components/features/search/layout/search.results'
import { useSearch } from '@/hooks/use-search'
import { Route as SearchRoute } from '@/routes/app.search'
import { useRouter } from '@tanstack/react-router'
import { isSearchItem } from '@/components/features/search/search.utils'
import { PreviewPanel } from '@/components/features/search/layout/search.preview-panel'
import type { SearchResultType, PreviewItemType } from '@/components/features/search/search.types'
import { useIsMobile } from '@/hooks/use-is-mobile'
import { useDebounce } from '@uidotdev/usehooks'
import { MagnifyingGlassIcon, XMarkIcon } from '@heroicons/react/16/solid'
import { Breadcrumbs } from '@/components/blocks/breadcrumbs/breadcrumbs'
import { Combobox as HeadlessCombobox } from '@headlessui/react'
import { Heading } from '@/components/ui/heading'
import { AdvancedFilterBar } from '@/components/features/search/filters/advanced-filter-bar'

export const SearchPage: React.FC = () => {
  const search = SearchRoute.useSearch();
  const router = useRouter();
  const {
    rawQuery,
    setRawQuery,
    query,
    activeTab,
    setActiveTab,
    searchTabs,
    activeTabData,
    hasResults,
    isLoading,
    error,
    filteredProperties,
    filteredListings,
    filteredLeads,
    propertyFilters,
    setPropertyFilters,
    listingFilters,
    setListingFilters,
    leadFilters,
    setLeadFilters,
    userInputRef,
    // Pagination data
    count,
    next,
    previous,
    limit,
    currentOffset
  } = useSearch({ updateUrl: true })

  const isMobile = useIsMobile()
  const [showPreview, setShowPreview] = React.useState(false)
  const [previewItem, setPreviewItem] = React.useState<PreviewItemType>(null)
  const [previewType, setPreviewType] = React.useState<SearchResultType | null>(null)

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === '#' && e.target instanceof HTMLInputElement && e.target.selectionStart === 0) {
      e.preventDefault()
      isUrlSyncingRef.current = false;
      userInputRef.current = true;
      setRawQuery('#')
      handleTabChange('property')

      setTimeout(() => {
        userInputRef.current = false;
      }, 100);
    } else if (e.key === '>' && searchTabs.some(tab => tab.name === 'Listings') &&
      e.target instanceof HTMLInputElement && e.target.selectionStart === 0) {
      e.preventDefault()
      isUrlSyncingRef.current = false;
      userInputRef.current = true;
      setRawQuery('>')
      handleTabChange('listing')

      setTimeout(() => {
        userInputRef.current = false;
      }, 100);
    } else if (e.key === '/' && e.target instanceof HTMLInputElement && e.target.selectionStart === 0) {
      e.preventDefault()
      isUrlSyncingRef.current = false;
      userInputRef.current = true;
      setRawQuery('/')
      handleTabChange('lead')

      setTimeout(() => {
        userInputRef.current = false;
      }, 100);
    }
  }

  React.useEffect(() => {
    if (activeTab === 'property' && filteredProperties.length > 0) {
      setPreviewItem(filteredProperties[0])
      setPreviewType('property')
      setShowPreview(!isMobile)
    } else if (activeTab === 'listing' && filteredListings.length > 0) {
      setPreviewItem(filteredListings[0])
      setPreviewType('listing')
      setShowPreview(!isMobile)
    } else if (activeTab === 'lead' && filteredLeads.length > 0) {
      setPreviewItem(filteredLeads[0])
      setPreviewType('lead')
      setShowPreview(!isMobile)
    }
  }, [activeTab, filteredProperties, filteredListings, filteredLeads, isMobile])

  React.useEffect(() => {
    if ((!rawQuery && !activeTabData[0]?.items.length) || error) {
      setShowPreview(false)
      setPreviewItem(null)
      setPreviewType(null)
    }
  }, [rawQuery, error, activeTabData])

  const debouncedQuery = useDebounce(rawQuery, 500);

  const isUrlSyncingRef = React.useRef(false);
  const prevRawQueryRef = React.useRef(rawQuery);
  const prevUrlQueryRef = React.useRef(search.q);

  const prevCategoryRef = React.useRef(search.category);
  const prevActiveTabRef = React.useRef(activeTab);

  const isInitialRenderRef = React.useRef(true);

  React.useEffect(() => {
    if (isInitialRenderRef.current) {
      if (search.q !== undefined) {
        setRawQuery(search.q);
        prevUrlQueryRef.current = search.q;
      }

      if (search.category) {
        prevCategoryRef.current = search.category;
        setActiveTab(search.category);
      }

      isInitialRenderRef.current = false;
      return;
    }

    if (!userInputRef.current &&
      search.q !== prevUrlQueryRef.current &&
      search.q !== rawQuery) {
      prevUrlQueryRef.current = search.q;
      isUrlSyncingRef.current = true;
      setRawQuery(search.q || '');

      setTimeout(() => {
        isUrlSyncingRef.current = false;
      }, 100);
    }

    if (search.category !== prevCategoryRef.current && !isUserTabChangeRef.current) {
      prevCategoryRef.current = search.category;

      if (search.category) {
        setActiveTab(search.category);
      } else {
        setActiveTab('property');
      }
    }
  }, [search.q, search.category, rawQuery, setRawQuery, setActiveTab]);

  React.useEffect(() => {
    // Skip if:
    // 1. We're still in initial render
    // 2. This change was triggered by a URL sync
    // 3. The query hasn't actually changed
    if (isInitialRenderRef.current || isUrlSyncingRef.current || debouncedQuery === prevUrlQueryRef.current) {
      isUrlSyncingRef.current = false;
      return;
    }

    prevUrlQueryRef.current = debouncedQuery || undefined;

    updateUrlWithCurrentState(debouncedQuery);
  }, [debouncedQuery]);

  React.useEffect(() => {
    prevRawQueryRef.current = rawQuery;
  }, [rawQuery]);

  const isUserTabChangeRef = React.useRef(false);

  const handleTabChange = React.useCallback((newTab: SearchResultType) => {
    isUserTabChangeRef.current = true;
    setActiveTab(newTab);
  }, [setActiveTab]);

  React.useEffect(() => {
    if (!isUserTabChangeRef.current) {
      return;
    }

    isUserTabChangeRef.current = false;

    if (search.category === activeTab ||
      (search.category === undefined && activeTab === 'property')) {
      prevActiveTabRef.current = activeTab;
      return;
    }

    prevActiveTabRef.current = activeTab;

    const newParams: Record<string, string> = {};

    if (rawQuery) {
      newParams.q = rawQuery;
    }

    if (activeTab !== 'property') {
      newParams.category = activeTab;
    }

    router.navigate({
      to: '/app/search',
      search: newParams,
      replace: true
    });
  }, [activeTab, search.category, rawQuery, router]);

  const updateUrlWithCurrentState = React.useCallback((queryToUse = rawQuery) => {
    const currentSearchParams = router.state.resolvedLocation?.search || {};

    const newSearchParams = { ...currentSearchParams };

    if (queryToUse !== undefined) {
      if (queryToUse === '' && userInputRef.current) {
        delete newSearchParams.q;
      } else if (queryToUse !== '') {
        newSearchParams.q = queryToUse;
      }
    }

    router.navigate({
      to: '/app/search',
      search: newSearchParams,
      replace: true
    });
  }, [router, rawQuery, activeTab]);

  return (
    <div className="space-y-6">
      <div className="mb-6">
        <Breadcrumbs
          pages={[
            { name: 'Search', href: '/app/search', current: true }
          ]}
        />
      </div>

      <div className="mb-8">
        <Heading>Search</Heading>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          Search across properties, listings, and leads to find what you need.
        </p>
      </div>

      <HeadlessCombobox value={null} onChange={() => {}}>
        <div className="relative w-full">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-neutral-400 dark:text-neutral-500" aria-hidden="true" />

          <HeadlessCombobox.Input
            className="w-full pl-10 pr-10 py-3 rounded-lg focus:outline-none border border-neutral-200 dark:border-neutral-700"
            placeholder="Search..."
            value={rawQuery}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
              const newValue = e.target.value;
              isUrlSyncingRef.current = false;
              userInputRef.current = true;
              setRawQuery(newValue);

              if (newValue === '') {
                const currentSearchParams = { ...(router.state.resolvedLocation?.search || {}) };
                delete currentSearchParams.q;

                router.navigate({
                  to: '/app/search',
                  search: currentSearchParams,
                  replace: true
                });

                prevUrlQueryRef.current = undefined;
              }

              setTimeout(() => {
                userInputRef.current = false;
              }, 100);
            }}
            onKeyDown={handleKeyDown}
            autoFocus
            displayValue={() => rawQuery}
          />

          {isLoading ? (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 z-10">
              <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-primary"></div>
            </div>
          ) : rawQuery ? (
            <button
              onClick={() => {
                isUrlSyncingRef.current = false;
                userInputRef.current = true;

                setRawQuery('');

                const currentSearchParams = { ...(router.state.resolvedLocation?.search || {}) };
                delete currentSearchParams.q;

                router.navigate({
                  to: '/app/search',
                  search: currentSearchParams,
                  replace: true
                });

                prevUrlQueryRef.current = undefined;

                setTimeout(() => {
                  userInputRef.current = false;
                }, 100);
              }}
              className="absolute right-2 top-1/2 -translate-y-1/2 z-10 cursor-pointer rounded-full p-1 bg-transparent hover:bg-neutral-100 hover:dark:bg-neutral-800"
              aria-label="Clear search"
            >
              <XMarkIcon className="size-5" aria-hidden="true" />
            </button>
          ) : null}
        </div>

        <div className="mt-2">
          <AdvancedFilterBar
            category={activeTab as 'property' | 'listing' | 'lead'}
            initialFilters={{
              propertyFilters,
              listingFilters,
              leadFilters
            }}
            setFilters={{
              setPropertyFilters,
              setListingFilters,
              setLeadFilters
            }}
          />
        </div>

        <div className="bg-white dark:bg-zinc-900 rounded-lg shadow overflow-hidden mt-4">
          <HeadlessCombobox.Options static className="z-10 rounded-xl max-h-full overflow-y-auto">
            <div className={`flex ${showPreview && !isMobile && !error && hasResults ? 'gap-4' : ''}`}>
              <div className={`${showPreview && !isMobile && !error && hasResults ? 'w-1/2' : 'w-full'}`}>
                <SearchResults
                  rawQuery={rawQuery}
                  query={query}
                  setActiveTab={handleTabChange}
                  searchTabs={searchTabs}
                  activeTabData={activeTabData}
                  hasResults={hasResults}
                  isLoading={isLoading}
                  error={error instanceof Error ? error : null}
                  previewItem={previewItem}
                  setPreviewItem={setPreviewItem}
                  setPreviewType={setPreviewType}
                  setShowPreview={setShowPreview}
                  isMobile={isMobile}
                  isUpdateUrl={false}
                  // Pagination props
                  count={count}
                  next={next}
                  previous={previous}
                  limit={limit}
                  currentOffset={currentOffset}
                />
              </div>

              {showPreview && !isMobile && !error && hasResults && previewItem && (
                <div className="w-1/2 pl-2">
                  <PreviewPanel
                    item={isSearchItem(previewItem) ? previewItem : null}
                    type={previewType}
                  />
                </div>
              )}
            </div>
          </HeadlessCombobox.Options>
        </div>
      </HeadlessCombobox>
    </div>
  )
}
