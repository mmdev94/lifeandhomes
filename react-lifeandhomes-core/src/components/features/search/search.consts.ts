import { propertyTypeEnumEnum } from '@/gen/types/PropertyTypeEnum'
import { propertySubTypeEnumEnum } from '@/gen/types/PropertySubTypeEnum'
import type { FilterOption } from './search.types'

export const SEARCH_RESULT_LIMIT = 8
export const MAX_RECENT_SEARCHES = 5
export const RECENT_SEARCHES_KEY = 'lifeandhomes_recent_searches'

export const BADGE_COLORS = {
  PROPERTY: 'blue',
  LISTING: 'green',
  LEAD: 'purple',
} as const

export const LEAD_STATUS_COLORS = {
  HOT: 'rose',
  WARM: 'amber',
  COLD: 'blue',
  DEFAULT: 'zinc',
} as const

export const LISTING_STATUS_COLORS = {
  ACTIVE: 'green',
  PENDING: 'yellow',
  DEFAULT: 'zinc',
} as const

export const PROPERTY_STATUS_COLORS = {
  ACTIVE: 'green',
  CONTINGENT: 'amber',
  PENDING: 'yellow',
  SOLD: 'blue',
  DEFAULT: 'zinc',
} as const

export const SEARCH_ERRORS = {
  DEFAULT_MESSAGE: 'Something went wrong while searching. Please try again later.',
  TITLES: {
    DEFAULT: 'Error searching',
    PERMISSION_DENIED: 'Permission denied',
    NOT_FOUND: 'Resource not found',
    NETWORK: 'Network error'
  }
}

export const SEARCH_MESSAGES = {
  NO_RESULTS: 'We couldn\'t find anything with that term. Please try again.',
  NO_RESULTS_TITLE: 'No results found',
  TRY_AGAIN: 'Try again'
}

export const BEDROOM_OPTIONS: FilterOption[] = [
  { name: 'Any', value: 'any' },
  { name: '1+', value: '1+' },
  { name: '2+', value: '2+' },
  { name: '3+', value: '3+' },
  { name: '4+', value: '4+' },
  { name: '5+', value: '5+' }
]

export const BATHROOM_OPTIONS: FilterOption[] = [
  { name: 'Any', value: 'any' },
  { name: '1+', value: '1+' },
  { name: '2+', value: '2+' },
  { name: '3+', value: '3+' },
  { name: '4+', value: '4+' },
  { name: '5+', value: '5+' }
]

export const PROPERTY_TYPE_OPTIONS: FilterOption[] = Object.entries(propertyTypeEnumEnum).map(([_, value]) => ({
  name: value.replace(/([A-Z])/g, ' $1').trim(),
  value
}))

export const PROPERTY_SUBTYPE_OPTIONS: FilterOption[] = Object.entries(propertySubTypeEnumEnum).map(([_, value]) => ({
  name: value.replace(/([A-Z])/g, ' $1').trim(),
  value
}))

export const AMENITY_OPTIONS: FilterOption[] = [
  { name: 'Pool', value: 'pool_features' },
  { name: 'Fitness Center', value: 'fitness_center' },
  { name: 'Elevator', value: 'elevator_yn' },
  { name: 'Business Center', value: 'business_center' },
  { name: 'Concierge', value: 'concierge' },
  { name: 'Doorman', value: 'doorman' },
  { name: 'Rooftop Deck', value: 'rooftop_deck' },
  { name: 'Party Room', value: 'party_room' },
  { name: 'Pet Friendly', value: 'pet_friendly' },
  { name: 'Storage Unit', value: 'storage_unit' }
]

export const LEAD_STATUS_OPTIONS: FilterOption[] = [
  { name: 'New', value: 'new' },
  { name: 'In Progress', value: 'in_progress' },
  { name: 'Qualified', value: 'qualified' },
  { name: 'Closed', value: 'closed' }
]

export const LEAD_SOURCE_OPTIONS: FilterOption[] = [
  { name: 'Website', value: 'website' },
  { name: 'Referral', value: 'referral' },
  { name: 'Social Media', value: 'social_media' },
  { name: 'Direct', value: 'direct' }
]
