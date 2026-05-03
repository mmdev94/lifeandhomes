import { useContext } from 'react'
import { SearchModalContext } from '@/components/features/search/modal/search.modal-context'

/**
 * A custom hook to access the search modal context.
 * It provides the `open` state and `setOpen` function to control the search modal
 */
export const useSearchModal = () => {
  const context = useContext(SearchModalContext)
  if (!context) {
    throw new Error('useSearchModal must be used within a SearchModalProvider')
  }
  return context
}
