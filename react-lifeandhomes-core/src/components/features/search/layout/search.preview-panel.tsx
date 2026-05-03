import React from 'react'
import { PropertyPreview } from '../items/search.property-preview'
import { ListingPreview } from '../items/search.listing-preview'
import { LeadPreview } from '../items/search.lead-preview'
import type {
  PreviewPanelProps,
  PropertySearchItem,
  ListingSearchItem,
  LeadSearchItem
} from '../search.types'

const isPropertySearchItem = (item: unknown): item is PropertySearchItem => {
  return Boolean(item) &&
    typeof item === 'object' &&
    item !== null &&
    'type' in item &&
    (item as { type?: string }).type === 'property' &&
    'property' in item;
};

const isListingSearchItem = (item: unknown): item is ListingSearchItem => {
  return Boolean(item) &&
    typeof item === 'object' &&
    item !== null &&
    'type' in item &&
    (item as { type?: string }).type === 'listing' &&
    'listing' in item;
};

const isLeadSearchItem = (item: unknown): item is LeadSearchItem => {
  return Boolean(item) &&
    typeof item === 'object' &&
    item !== null &&
    'type' in item &&
    (item as { type?: string }).type === 'lead' &&
    'lead' in item;
};

export const PreviewPanel: React.FC<PreviewPanelProps> = ({ item, type }) => {
  if (!item || !type) {
    return (
      <div className="h-full flex items-center justify-center">
        <p className="text-sm text-neutral-500 dark:text-neutral-400">
          Hover over an item to see details
        </p>
      </div>
    )
  }

  if (type === 'property' && isPropertySearchItem(item)) {
    return <PropertyPreview property={item.property} />
  } else if (type === 'listing' && isListingSearchItem(item)) {
    return <ListingPreview listing={item.listing} />
  } else if (type === 'lead' && isLeadSearchItem(item)) {
    return <LeadPreview lead={item.lead} />
  }

  return null;
}
