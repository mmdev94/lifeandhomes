import { useRouter } from '@tanstack/react-router'
import { SEARCH_ERRORS, MAX_RECENT_SEARCHES, RECENT_SEARCHES_KEY } from './search.consts'
import type {
  ApiError,
  RecentSearchItem,
  SearchResultType,
  PropertySearchItem,
  ListingSearchItem,
  LeadSearchItem,
  PreviewItemType,
  SearchPreviewItem,
  RangeFilter
} from './search.types'

export function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(' ')
}


export const getRecentSearches = (): RecentSearchItem[] => {
  try {
    const recentSearchesJson = localStorage.getItem(RECENT_SEARCHES_KEY)
    return recentSearchesJson ? JSON.parse(recentSearchesJson) : []
  } catch (error) {
    console.error('Error loading recent searches:', error)
    return []
  }
}

export const saveRecentSearches = (searches: RecentSearchItem[]): void => {
  try {
    localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(searches))
  } catch (error) {
    console.error('Error saving recent searches:', error)
  }
}

export const addRecentSearch = (
  item: PropertySearchItem | ListingSearchItem | LeadSearchItem,
  type: SearchResultType
): void => {
  try {
    const currentSearches = getRecentSearches()

    const recentItem: RecentSearchItem = createRecentSearchItem(item, type)

    const filteredSearches = currentSearches.filter(
      search => !(search.id === recentItem.id && search.type === recentItem.type)
    )

    const updatedSearches = [recentItem, ...filteredSearches]

    const limitedSearches = updatedSearches.slice(0, MAX_RECENT_SEARCHES)

    saveRecentSearches(limitedSearches)
  } catch (error) {
    console.error('Error adding recent search:', error)
  }
}

export const clearRecentSearches = (): void => {
  try {
    localStorage.removeItem(RECENT_SEARCHES_KEY)
  } catch (error) {
    console.error('Error clearing recent searches:', error)
  }
}

const createRecentSearchItem = (
  item: PropertySearchItem | ListingSearchItem | LeadSearchItem,
  type: SearchResultType
): RecentSearchItem => {
  let url = ''
  let details: RecentSearchItem['details'] = {}

  switch (type) {
    case 'property': {
      const propertyItem = item as PropertySearchItem
      url = `/app/p/${propertyItem.property.uuid}/s/details`
      details = {
        address: propertyItem.formatted_address,
        propertyType: propertyItem.property.property_type
      }
      break
    }
    case 'listing': {
      const listingItem = item as ListingSearchItem
      url = listingItem.address || ''
      details = {
        description: listingItem.listing.listing_id
      }
      break
    }
    case 'lead': {
      const leadItem = item as LeadSearchItem
      url = leadItem.lead?.email || ''
      details = {
        email: leadItem.lead?.email || undefined
      }
      break
    }
  }

  return {
    id: item.id,
    type,
    label: (type === 'property' ? (item as PropertySearchItem).label :
      type === 'listing' ? (item as ListingSearchItem).label :
        type === 'lead' ? (item as LeadSearchItem).name :
          `Item ${item.id}`),
    url,
    timestamp: Date.now(),
    details
  }
}

export type SearchItemInput = Record<string, unknown>;

export function normalizeOption(
  item: SearchItemInput
): PropertySearchItem | ListingSearchItem | LeadSearchItem | SearchItemInput {
  // For property items
  if (item.property && typeof item.property === 'object' &&
    'uuid' in item.property && item.label) {
    return {
      ...item,
      id: (item.property as { uuid: string }).uuid || String(item.id || ''),
      type: 'property',
    } as unknown as PropertySearchItem;
  }

  // For listing items
  if ('listing_id' in item && typeof item.listing_id === 'string') {
    return {
      ...item,
      id: item.listing_id || String(item.id || ''),
      type: 'listing',
    } as unknown as ListingSearchItem;
  }

  // For lead items
  if ('id' in item && 'name' in item && typeof item.name === 'string') {
    return {
      ...item,
      type: 'lead',
    } as unknown as LeadSearchItem;
  }

  // Return the original item if no match
  return item;
}

export function getErrorMessage(error: ApiError | Error | null | unknown): string {
  if (!error || typeof error !== 'object') {
    return SEARCH_ERRORS.DEFAULT_MESSAGE
  }

  const apiError = error as ApiError
  const errorObj = error as Error

  if (apiError?.detail) {
    return apiError.detail
  } else if (apiError?.response?.data?.detail) {
    return apiError.response.data.detail
  } else if (errorObj?.message) {
    return errorObj.message
  }

  return SEARCH_ERRORS.DEFAULT_MESSAGE
}

export function getErrorTitle(message: string): string {
  if (message.toLowerCase().includes('permission') || message.toLowerCase().includes('authorized')) {
    return SEARCH_ERRORS.TITLES.PERMISSION_DENIED
  } else if (message.toLowerCase().includes('not found')) {
    return SEARCH_ERRORS.TITLES.NOT_FOUND
  } else if (message.toLowerCase().includes('timeout') || message.toLowerCase().includes('network')) {
    return SEARCH_ERRORS.TITLES.NETWORK
  }
  return SEARCH_ERRORS.TITLES.DEFAULT
}

export function getBedBathCount(units: string | undefined): { bedrooms: number | null, bathrooms: number | null } {
  if (!units) return { bedrooms: null, bathrooms: null }

  const bedMatch = units.match(/(\d+)\s*bed/i)
  const bathMatch = units.match(/(\d+)\s*bath/i)

  return {
    bedrooms: bedMatch ? parseInt(bedMatch[1]) : null,
    bathrooms: bathMatch ? parseInt(bathMatch[1]) : null
  }
}

export function getYearBuilt(occupantSub: string | undefined): string | null {
  if (!occupantSub) return null

  const yearMatch = occupantSub.match(/built:\s*(\d{4})/i)
  return yearMatch ? yearMatch[1] : null
}

export function formatTimestamp(timestamp: number): string {
  const date = new Date(timestamp)
  const now = new Date()
  const diffInMs = now.getTime() - date.getTime()

  const diffInSeconds = Math.floor(diffInMs / 1000)
  const diffInMinutes = Math.floor(diffInSeconds / 60)
  const diffInHours = Math.floor(diffInMinutes / 60)
  const diffInDays = Math.floor(diffInHours / 24)
  const diffInMonths = Math.floor(diffInDays / 30)
  const diffInYears = Math.floor(diffInDays / 365)

  if (diffInSeconds < 5) {
    return 'Just now'
  } else if (diffInSeconds < 60) {
    return `${diffInSeconds} ${diffInSeconds === 1 ? 'second' : 'seconds'} ago`
  } else if (diffInMinutes < 60) {
    return `${diffInMinutes} ${diffInMinutes === 1 ? 'minute' : 'minutes'} ago`
  } else if (diffInHours < 24) {
    return `${diffInHours} ${diffInHours === 1 ? 'hour' : 'hours'} ago`
  } else if (diffInDays < 30) {
    return `${diffInDays} ${diffInDays === 1 ? 'day' : 'days'} ago`
  } else if (diffInMonths < 12) {
    return `${diffInMonths} ${diffInMonths === 1 ? 'month' : 'months'} ago`
  } else if (diffInYears < 10) {
    return `${diffInYears} ${diffInYears === 1 ? 'year' : 'years'} ago`
  } else {
    return date.toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }
}

export function isSearchItem(item: PreviewItemType): item is SearchPreviewItem {
  return item !== null && (
    ('property' in item && !!item.property) ||
    ('listing' in item && !!item.listing) ||
    ('lead' in item && !!item.lead)
  );
};

export const handleRangeChange = (
  setter: React.Dispatch<React.SetStateAction<RangeFilter>>,
  field: 'min' | 'max',
  value: string
) => {
  setter(prev => ({ ...prev, [field]: value }));
};

export const handleCheckboxChange = (
  setter: React.Dispatch<React.SetStateAction<string[]>>,
  value: string,
  checked: boolean
) => {
  if (checked) {
    setter(prev => [...prev, value]);
  } else {
    setter(prev => prev.filter(item => item !== value));
  }
};

export const bedroomFilterToQueryParam = (value: string): string | undefined => {
  if (value === 'Any') return undefined;
  return value.replace('+', '');
};

export const bathroomFilterToQueryParam = (value: string): string | undefined => {
  if (value === 'Any') return undefined;
  return value.replace('+', '');
};

export const buildPropertyQueryParams = (
  propertyType: string[],
  propertySubType: string[],
  amenities: string[],
  bedroomFilter: string,
  bathroomFilter: string,
  squareFeetRange: RangeFilter
): Record<string, string> => {
  const params: Record<string, string> = {};

  if (propertyType.length > 0) {
    params.property_type = propertyType.join(',');
  }

  if (propertySubType.length > 0) {
    params.property_sub_type = propertySubType.join(',');
  }

  amenities.forEach(amenity => {
    params[amenity] = 'true';
  });

  const bedrooms = bedroomFilterToQueryParam(bedroomFilter);
  if (bedrooms) {
    params.bedrooms_total = bedrooms;
  }

  const bathrooms = bathroomFilterToQueryParam(bathroomFilter);
  if (bathrooms) {
    params.bathrooms_total = bathrooms;
  }

  if (squareFeetRange.min) {
    params.living_area_min = String(squareFeetRange.min);
  }
  if (squareFeetRange.max) {
    params.living_area_max = String(squareFeetRange.max);
  }

  return params;
};

export const buildListingQueryParams = (
  bedroomFilter: string,
  bathroomFilter: string,
  priceRange: RangeFilter,
  squareFeetRange: RangeFilter
): Record<string, string> => {
  const params: Record<string, string> = {};

  const bedrooms = bedroomFilterToQueryParam(bedroomFilter);
  if (bedrooms) {
    params.bedrooms_total = bedrooms;
  }

  const bathrooms = bathroomFilterToQueryParam(bathroomFilter);
  if (bathrooms) {
    params.bathrooms_total = bathrooms;
  }

  if (priceRange.min) {
    params.list_price_min = String(priceRange.min);
  }
  if (priceRange.max) {
    params.list_price_max = String(priceRange.max);
  }

  if (squareFeetRange.min) {
    params.living_area_min = String(squareFeetRange.min);
  }
  if (squareFeetRange.max) {
    params.living_area_max = String(squareFeetRange.max);
  }

  return params;
};

export const buildLeadQueryParams = (
  leadStatus: string[],
  leadSource: string[]
): Record<string, string> => {
  const params: Record<string, string> = {};

  if (leadStatus.length > 0) {
    params.status = leadStatus.join(',');
  }

  if (leadSource.length > 0) {
    params.source_of_lead = leadSource.join(',');
  }

  return params;
};

export const useApplyFilters = () => {
  const router = useRouter();

  const applyFilters = (category: 'property' | 'listing' | 'lead', params: Record<string, string>) => {
    const currentSearch = router.state.resolvedLocation?.search || {};
    const currentQuery = currentSearch.q || '';

    router.navigate({
      to: '/app/search',
      search: {
        q: currentQuery,
        category,
        ...params
      },
      replace: true
    });
  };

  return { applyFilters };
};
