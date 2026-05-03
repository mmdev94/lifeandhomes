import { useState } from 'react'
import React from 'react'
import { SearchModalContext } from './search.modal-context'

export const SearchModalProvider = ({ children }: { children: React.ReactNode }) => {
  const [open, setOpen] = useState(false)
  return (
    <SearchModalContext.Provider value={{ open, setOpen }}>
      {children}
    </SearchModalContext.Provider>
  )
}
