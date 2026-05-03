import React from 'react'
import { ExclamationTriangleIcon } from '@heroicons/react/24/outline'
import type { SearchErrorProps } from '../search.types'
import { SEARCH_MESSAGES } from '../search.consts'
import { getErrorMessage, getErrorTitle } from '../search.utils'

export const SearchError: React.FC<SearchErrorProps> = ({
  error,
  isEmpty = false,
  query = '',
  rawQuery = ''
}) => {
  if (error) {
    const errorMessage = getErrorMessage(error)
    const errorTitle = getErrorTitle(errorMessage)
    const isPermissionError = errorMessage.toLowerCase().includes('permission') || errorMessage.toLowerCase().includes('authorized')

    return (
      <div className="px-6 py-14 text-center text-sm sm:px-14">
        <ExclamationTriangleIcon className="mx-auto size-6 text-neutral-400 dark:text-neutral-500" aria-hidden="true" />
        <p className="mt-4 font-semibold">{errorTitle}</p>
        <p className="mt-2 text-neutral-500 dark:text-neutral-400">{errorMessage}</p>
        {!isPermissionError && (
          <div className="mt-4">
            <button
              className="text-sm font-medium text-primary-600 hover:text-primary-500"
              onClick={() => window.location.reload()}
            >
              {SEARCH_MESSAGES.TRY_AGAIN}
            </button>
          </div>
        )}
      </div>
    )
  }

  if (isEmpty && query !== '' && rawQuery !== '/') {
    return (
      <div className="px-6 py-14 text-center text-sm sm:px-14">
        <ExclamationTriangleIcon className="mx-auto size-6 text-neutral-400 dark:text-neutral-500" aria-hidden="true" />
        <p className="mt-4 font-semibold">{SEARCH_MESSAGES.NO_RESULTS_TITLE}</p>
        <p className="mt-2 text-neutral-500 dark:text-neutral-400">{SEARCH_MESSAGES.NO_RESULTS}</p>
      </div>
    )
  }

  return null
}
