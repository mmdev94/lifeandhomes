import { useState, useEffect } from 'react'
import { Dialog, DialogBody } from '@/components/ui/dialog'
import { Divider } from '@/components/ui/divider'
import { Combobox as HeadlessCombobox } from '@headlessui/react'
import { SearchResults } from '../layout/search.results'
import { SearchFooter } from '../layout/search.footer'
import { PreviewPanel } from '../layout/search.preview-panel'
import { SearchLoadingInline } from '../status/search.loading'
import type {
  SearchResultType,
  PreviewItemType
} from '../search.types'
import { isSearchItem } from '../search.utils'

import { MagnifyingGlassIcon, XMarkIcon } from '@heroicons/react/16/solid'

import { useSearchModal } from '@/hooks/use-search-modal'
import { useSearch } from '@/hooks/use-search'
import { useIsMobile } from '@/hooks/use-is-mobile'

export const SearchModal = () => {
  const { open, setOpen } = useSearchModal()

  // Only use the search hook when the modal is open to prevent router errors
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
    error
  } = useSearch({
    updateUrl: false,
    // Safely initialize even when the search route isn't active
    skipRouterChecks: true
  })

  const isMobile = useIsMobile()

  const [showPreview, setShowPreview] = useState(false)

  const [previewItem, setPreviewItem] = useState<PreviewItemType>(null)
  const [previewType, setPreviewType] = useState<SearchResultType | null>(null)

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === '#' && e.target instanceof HTMLInputElement && e.target.selectionStart === 0) {
      e.preventDefault()
      setRawQuery('#')
      setActiveTab('property')
    } else if (e.key === '>' && searchTabs.some(tab => tab.name === 'Listings') &&
      e.target instanceof HTMLInputElement && e.target.selectionStart === 0) {
      e.preventDefault()
      setRawQuery('>')
      setActiveTab('listing')
    } else if (e.key === '/' && e.target instanceof HTMLInputElement && e.target.selectionStart === 0) {
      e.preventDefault()
      setRawQuery('/')
      setActiveTab('lead')
    }
  }

  useEffect(() => {
    if (!rawQuery || isMobile || error) {
      setShowPreview(false)
      setPreviewItem(null)
      setPreviewType(null)
    }
  }, [rawQuery, isMobile, error, activeTab])

  return (
    <Dialog
      open={open}
      onClose={() => {
        setOpen(false)
        setRawQuery('')
        setActiveTab('property')
        setShowPreview(false)
        setPreviewItem(null)
        setPreviewType(null)
      }}
      className='!p-0'
      size='3xl'
    >
      <DialogBody className='!mt-0'>
        <HeadlessCombobox value={null} onChange={() => {}}>
          <div className="relative w-full">
            <div className="relative w-full">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-neutral-400 dark:text-neutral-500" aria-hidden="true" />

              <input
                type="text"
                className="w-full pl-10 pr-10 py-3 rounded-lg focus:outline-none"
                placeholder="Search..."
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setRawQuery(e.target.value)}
                value={rawQuery}
                autoFocus
                onKeyDown={handleKeyDown}
              />

              {isLoading ? (
                <div className="absolute right-3 top-1/2 -translate-y-1/2 z-10">
                  <SearchLoadingInline isLoading={isLoading} />
                </div>
              ) : rawQuery ? (
                <button
                  onClick={() => {
                    setRawQuery('');
                  }}
                  className="absolute right-2 top-1/2 -translate-y-1/2 z-10 cursor-pointer rounded-full p-1 bg-transparent hover:bg-neutral-100 hover:dark:bg-neutral-800"
                  aria-label="Clear search"
                >
                  <XMarkIcon className="size-6" aria-hidden="true" />
                </button>
              ) : null}
            </div>

            <Divider />
            <HeadlessCombobox.Options static className="z-10 rounded-xl max-h-[600px] overflow-y-auto">
              <div className={`flex ${showPreview && !isMobile && !error && hasResults ? 'divide-x min-h-[600px] divide-neutral-200 dark:divide-neutral-800' : ''}`}>
                <div className={`${showPreview && !isMobile && !error && hasResults ? 'w-1/2' : 'w-full'}`}>
                  <SearchResults
                    rawQuery={rawQuery}
                    query={query}
                    setActiveTab={setActiveTab}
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
                  />
                </div>

                {showPreview && !isMobile && !error && hasResults && (
                  <div className="w-1/2 border-l border-neutral-200 dark:border-neutral-800">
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
        <SearchFooter rawQuery={rawQuery} activeTab={activeTab} />
      </DialogBody>
    </Dialog >
  )
}
