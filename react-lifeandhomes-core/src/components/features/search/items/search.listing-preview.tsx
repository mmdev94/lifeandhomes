import React from 'react'
import { Badge } from '@/components/ui/badge'
import { Subheading } from '@/components/ui/heading'
import type { ListingPreviewProps } from '../search.types'
import { BADGE_COLORS, LISTING_STATUS_COLORS } from '../search.consts'

export const ListingPreview: React.FC<ListingPreviewProps> = ({ listing }) => {
  return (
    <div className="p-4 h-full overflow-auto">
      <div className="flex items-center mb-4">
        <Subheading className="mr-2">{listing.name}</Subheading>
        <Badge color={BADGE_COLORS.LISTING}>Listing</Badge>
      </div>

      {listing.description && (
        <div className="mb-4">
          <h4 className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">Description</h4>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            {listing.description}
          </p>
        </div>
      )}

      {listing.price && (
        <div className="mb-4">
          <h4 className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">Price</h4>
          <p className="text-lg font-bold text-neutral-800 dark:text-neutral-200">
            ${listing.price.toLocaleString()}
          </p>
        </div>
      )}

      {listing.status && (
        <div className="mb-4">
          <h4 className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">Status</h4>
          <Badge color={
            listing.status === 'Active' ? LISTING_STATUS_COLORS.ACTIVE :
              listing.status === 'Pending' ? LISTING_STATUS_COLORS.PENDING :
                LISTING_STATUS_COLORS.DEFAULT
          }>
            {listing.status}
          </Badge>
        </div>
      )}

      {listing.agent && (
        <div className="mb-4">
          <h4 className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">Agent</h4>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            {listing.agent}
          </p>
        </div>
      )}

      {listing.date && (
        <div className="mb-4">
          <h4 className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">Listed Date</h4>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            {new Date(listing.date).toLocaleDateString()}
          </p>
        </div>
      )}
    </div>
  )
}
