import { createContext } from 'react'

/**
 * A context to manage the state of the search modal.
 * It provides an `open` state to indicate if the modal is open,
 * and a `setOpen` function to update the state.
 */
export const SearchModalContext = createContext<{ open: boolean; setOpen: (open: boolean) => void } | undefined>(undefined)
