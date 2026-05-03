import { useState, useEffect, useRef } from 'react'
import { useQuery } from '@tanstack/react-query'
import { mockLeads } from '../components/features/search/search.mock'
import { SEARCH_RESULT_LIMIT } from '../components/features/search/search.consts'
import { normalizeOption } from '../components/features/search/search.utils'
import type {
  SearchCategoryResult,
  PropertySearchItem,
  ListingSearchItem,
  LeadSearchItem,
  SearchResultType,
  FilterParams,
  PaginatedResponse
} from '../components/features/search/search.types'

import { useDebounce } from '@uidotdev/usehooks'
import { propertiesList, listingsList } from '@/gen'
import { useRouter } from '@tanstack/react-router'
import { Route as SearchRoute } from '@/routes/app.search'
import type {
  PropertiesListQueryParamsPropertyTypeEnum,
  PropertiesListQueryParamsPropertySubTypeEnum
} from '@/gen'

/**
 * This hook provides search functionality across properties, listings, and leads.
 *
 * It can operate in two modes:
 * 1. With URL updates (for the search page): All search parameters are synced with the URL
 * 2. Without URL updates (for the search modal): No URL parameters are updated when searching
 *
 * Usage:
 * - For search page: useSearch({ updateUrl: true })
 * - For search modal: useSearch({ updateUrl: false })
 */

interface PropertyWithLabel {
  label?: string;
  formatted_address?: string;
  uuid: string;
  street_number?: string;
  street_name?: string;
  city?: string;
  state_or_province?: string;
  unparsed_address?: string;
  property_type: string;
}

const formatPropertyForSearch = (property: PropertyWithLabel): PropertyWithLabel => {
  if (!property) return property

  if (!property.label) {
    const addressParts = []

    if (property.unparsed_address) {
      addressParts.push(property.unparsed_address)
    } else {
      if (property.street_number) addressParts.push(property.street_number)
      if (property.street_name) addressParts.push(property.street_name)
      if (property.city) addressParts.push(property.city)
      if (property.state_or_province) addressParts.push(property.state_or_province)
    }

    property.label = addressParts.length > 0
      ? addressParts.join(', ')
      : `Property ${property.uuid?.slice(-8) || ''}`
  }

  if (!property.formatted_address && property.unparsed_address) {
    property.formatted_address = property.unparsed_address
  }

  return property
}

interface ListingWithLabel {
  label?: string;
  name?: string;
  address?: string;
  property?: PropertyWithLabel;
  mls_number?: string;
  id?: string;
  uuid: string;
  listing_id: string;
  list_price: string;
}

const formatListingForSearch = (listing: ListingWithLabel): ListingWithLabel => {
  if (!listing) return listing

  if (!listing.label) {
    let labelText = ''

    if (listing.address) {
      labelText = listing.address
    } else if (listing.property?.unparsed_address) {
      labelText = listing.property.unparsed_address
    } else if (listing.mls_number) {
      labelText = `MLS# ${listing.mls_number}`
    } else {
      labelText = `Listing ${listing.id || ''}`
    }

    listing.label = labelText
  }

  if (!listing.name && listing.label) {
    listing.name = listing.label
  }

  return listing
}



const searchApi = {
  searchProperties: async ({ query, filters }: FilterParams) => {
    const normalizedQuery = query.toLowerCase().replace(/^[#>/]/, '')

    const {
      property_type,
      property_sub_type,
      bedrooms_total,
      bathrooms_total,
      living_area_min,
      living_area_max,
      pool_features,
      fitness_center,
      elevator_yn,
      business_center,
      concierge,
      doorman,
      rooftop_deck,
      party_room,
      pet_friendly,
      storage_unit,
      offset,
    } = filters;

    const response = await propertiesList({
      search: normalizedQuery,
      limit: SEARCH_RESULT_LIMIT,
      ...(offset !== undefined ? { offset: Number(offset) } : {}),
      ...(property_type ? { property_type: property_type as PropertiesListQueryParamsPropertyTypeEnum } : {}),
      ...(property_sub_type ? { property_sub_type: property_sub_type as PropertiesListQueryParamsPropertySubTypeEnum } : {}),
      ...(bedrooms_total ? { bedrooms_total: Number(bedrooms_total) } : {}),
      ...(bathrooms_total ? { bathrooms_total: Number(bathrooms_total) } : {}),
      ...(living_area_min ? { living_area_min: Number(living_area_min) } : {}),
      ...(living_area_max ? { living_area_max: Number(living_area_max) } : {}),
      ...(pool_features ? { pool_features } : {}),
      ...(fitness_center ? { fitness_center } : {}),
      ...(elevator_yn ? { elevator_yn } : {}),
      ...(business_center ? { business_center } : {}),
      ...(concierge ? { concierge } : {}),
      ...(doorman ? { doorman } : {}),
      ...(rooftop_deck ? { rooftop_deck } : {}),
      ...(party_room ? { party_room } : {}),
      ...(pet_friendly ? { pet_friendly } : {}),
      ...(storage_unit ? { storage_unit } : {}),
    })

    const formattedResults = (response.results || [])
      .map(formatPropertyForSearch)
      .map(property => normalizeOption({
        ...property,
        property: property,
      })) as PropertySearchItem[]

    return {
      results: formattedResults,
      count: response.count || 0,
      next: response.next,
      previous: response.previous
    }
  },

  searchListings: async ({ query, filters }: FilterParams) => {
    const normalizedQuery = query.toLowerCase().replace(/^[#>/]/, '')

    const {
      bedrooms_total,
      bathrooms_total,
      living_area_min,
      living_area_max,
      list_price_min,
      list_price_max,
      offset,
    } = filters;

    const response = await listingsList({
      search: normalizedQuery,
      limit: SEARCH_RESULT_LIMIT,
      ...(offset !== undefined ? { offset: Number(offset) } : {}),
      ...(bedrooms_total ? { bedrooms_total } : {}),
      ...(bathrooms_total ? { bathrooms_total } : {}),
      ...(living_area_min ? { living_area_min } : {}),
      ...(living_area_max ? { living_area_max } : {}),
      ...(list_price_min ? { list_price_min } : {}),
      ...(list_price_max ? { list_price_max } : {}),
    })

    const formattedResults = (response.results || [])
      .map(formatListingForSearch)
      .map(listing => normalizeOption({
        ...listing,
        listing: listing,
      })) as ListingSearchItem[]

    return {
      results: formattedResults,
      count: response.count || 0,
      next: response.next,
      previous: response.previous
    }
  },

  searchLeads: async ({ query, filters }: FilterParams): Promise<PaginatedResponse<LeadSearchItem>> => {
    const normalizedQuery = query.toLowerCase().replace(/^[#>/]/, '')

    const {
      status,
      source_of_lead,
      offset,
    } = filters;

    const leads = mockLeads

    interface LeadLike {
      name?: string;
      status?: string;
      source_of_lead?: string;
      [key: string]: unknown;
    }

    let filteredLeads = leads;

    if (normalizedQuery !== '') {
      filteredLeads = filteredLeads.filter(
        (lead: LeadLike) => lead.name?.toLowerCase().includes(normalizedQuery)
      );
    }

    if (status) {
      const statusValues = status.split(',');
      filteredLeads = filteredLeads.filter(
        (lead: LeadLike) => lead.status && statusValues.includes(lead.status)
      );
    }

    if (source_of_lead) {
      const sourceValues = source_of_lead.split(',');
      filteredLeads = filteredLeads.filter(
        (lead: LeadLike) => lead.source_of_lead && sourceValues.includes(lead.source_of_lead)
      );
    }

    const limit = SEARCH_RESULT_LIMIT;
    const currentOffset = offset ? Number(offset) : 0;
    const totalCount = filteredLeads.length;

    const paginatedLeads = filteredLeads.slice(currentOffset, currentOffset + limit);

    const formattedResults = paginatedLeads
      .map(lead => normalizeOption(lead) as LeadSearchItem);

    const hasNext = currentOffset + limit < totalCount;
    const hasPrevious = currentOffset > 0;

    return {
      results: formattedResults,
      count: totalCount,
      next: hasNext ? `mock-url?offset=${currentOffset + limit}` : null,
      previous: hasPrevious ? `mock-url?offset=${Math.max(0, currentOffset - limit)}` : null
    }
  }
}

export interface UseSearchOptions {
  /** Whether to update the URL with search parameters (default: true) */
  updateUrl?: boolean;
  /** Whether to skip router checks for search route - useful for components used outside of search route context */
  skipRouterChecks?: boolean;
}

/**
 * Hook for search functionality
 * @param options Configuration options
 * @param options.updateUrl Whether to update the URL with search parameters (default: true)
 * @param options.skipRouterChecks Whether to skip router checks for search route (default: false)
 */
export const useSearch = (options: UseSearchOptions = {}) => {
  const { updateUrl = true, skipRouterChecks = false } = options

  const userPermissionsStr = localStorage.getItem('userPermissions')
  const userPermissions = userPermissionsStr ? JSON.parse(userPermissionsStr) : {}
  const canViewListings = userPermissions.can_view_listings || false

  const [rawQuery, setRawQuery] = useState('')
  const [activeTab, setActiveTab] = useState<SearchResultType>('property')
  const debouncedQuery = useDebounce(rawQuery, 300)

  const userInputRef = useRef(false)

  const [propertyFilters, setPropertyFilters] = useState({
    property_type: [] as string[],
    property_sub_type: [] as string[],
    amenities: [] as string[],
    bedrooms_total: 'Any',
    bathrooms_total: 'Any',
    living_area_min: '',
    living_area_max: '',
  })

  const [listingFilters, setListingFilters] = useState({
    bedrooms_total: 'Any',
    bathrooms_total: 'Any',
    living_area_min: '',
    living_area_max: '',
    list_price_min: '',
    list_price_max: '',
  })

  const [leadFilters, setLeadFilters] = useState({
    status: [] as string[],
    source_of_lead: [] as string[],
  })

  const router = useRouter()
  // Only access the search route if we're not skipping router checks
  const search = skipRouterChecks ? undefined : SearchRoute.useSearch()

  const getFilterParams = () => {
    const {
      q,
      ...filterParams
    } = router.state.resolvedLocation?.search || {};

    return filterParams as Record<string, string | undefined>;
  };

  useEffect(() => {
    if (rawQuery === '#') {
      setActiveTab('property')
    } else if (rawQuery === '>') {
      if (canViewListings) {
        setActiveTab('listing')
      }
    } else if (rawQuery === '/') {
      setActiveTab('lead')
    }
  }, [rawQuery, canViewListings])

  const initialRenderRef = useRef(true);

  useEffect(() => {
    if (updateUrl && !skipRouterChecks) {
      if (initialRenderRef.current) {
        if (search?.q !== undefined) {
          setRawQuery(search.q);
        }
        initialRenderRef.current = false;
      } else if (search?.q !== undefined && !userInputRef.current) {
        setRawQuery(search.q);
      }
      if (search?.category) {
        setActiveTab(search.category);
      }

      if (router.state.resolvedLocation?.search) {
        const urlParams = router.state.resolvedLocation.search;

        const propertyTypeFromUrl = urlParams.property_type?.split(',') || [];
        const propertySubTypeFromUrl = urlParams.property_sub_type?.split(',') || [];
        const amenitiesFromUrl: string[] = [];

        const amenityParams = ['pool_features', 'fitness_center', 'elevator_yn', 'business_center',
          'concierge', 'doorman', 'rooftop_deck', 'party_room',
          'pet_friendly', 'storage_unit'];

        amenityParams.forEach(param => {
          if (urlParams[param as keyof typeof urlParams] === 'true') {
            amenitiesFromUrl.push(param);
          }
        });

        setPropertyFilters({
          property_type: propertyTypeFromUrl,
          property_sub_type: propertySubTypeFromUrl,
          amenities: amenitiesFromUrl,
          bedrooms_total: urlParams.bedrooms_total
            ? /^[1-5]$/.test(urlParams.bedrooms_total)
              ? `${urlParams.bedrooms_total}+`
              : urlParams.bedrooms_total
            : 'Any',
          bathrooms_total: urlParams.bathrooms_total
            ? /^[1-5]$/.test(urlParams.bathrooms_total)
              ? `${urlParams.bathrooms_total}+`
              : urlParams.bathrooms_total
            : 'Any',
          living_area_min: urlParams.living_area_min || '',
          living_area_max: urlParams.living_area_max || '',
        });

        setListingFilters({
          bedrooms_total: urlParams.bedrooms_total
            ? /^[1-5]$/.test(urlParams.bedrooms_total)
              ? `${urlParams.bedrooms_total}+`
              : urlParams.bedrooms_total
            : 'Any',
          bathrooms_total: urlParams.bathrooms_total
            ? /^[1-5]$/.test(urlParams.bathrooms_total)
              ? `${urlParams.bathrooms_total}+`
              : urlParams.bathrooms_total
            : 'Any',
          living_area_min: urlParams.living_area_min || '',
          living_area_max: urlParams.living_area_max || '',
          list_price_min: urlParams.list_price_min || '',
          list_price_max: urlParams.list_price_max || '',
        });

        setLeadFilters({
          status: urlParams.status?.split(',') || [],
          source_of_lead: urlParams.source_of_lead?.split(',') || [],
        });
      }
    }
  }, [search?.q, search?.category, updateUrl, skipRouterChecks, rawQuery, router.state.resolvedLocation?.search]);

  const filterParams = getFilterParams();
  const offset = filterParams.offset;
  const filterParamsKey = JSON.stringify(filterParams);

  const propertiesQuery = useQuery({
    queryKey: ['search', 'properties', debouncedQuery, filterParamsKey, offset],
    queryFn: () => searchApi.searchProperties({
      query: debouncedQuery,
      filters: filterParams
    }),
    refetchOnWindowFocus: false,
    enabled: true,
    staleTime: 1000 * 60 * 5,
    placeholderData: { results: [], count: 0, next: null, previous: null },
    retry: 2,
    retryDelay: (attemptIndex) => Math.min(1000 * (2 ** attemptIndex), 10000),
  })

  const listingsQuery = useQuery({
    queryKey: ['search', 'listings', debouncedQuery, filterParamsKey, offset],
    queryFn: () => searchApi.searchListings({
      query: debouncedQuery,
      filters: filterParams
    }),
    refetchOnWindowFocus: false,
    enabled: canViewListings,
    staleTime: 1000 * 60 * 5,
    placeholderData: { results: [], count: 0, next: null, previous: null },
    retry: 2,
    retryDelay: (attemptIndex) => Math.min(1000 * (2 ** attemptIndex), 10000),
  })

  const leadsQuery = useQuery({
    queryKey: ['search', 'leads', debouncedQuery, filterParamsKey, offset],
    queryFn: () => searchApi.searchLeads({
      query: debouncedQuery,
      filters: filterParams
    }),
    refetchOnWindowFocus: false,
    enabled: true,
    staleTime: 1000 * 60 * 5,
    placeholderData: { results: [], count: 0, next: null, previous: null },
    retry: 2,
    retryDelay: (attemptIndex) => Math.min(1000 * (2 ** attemptIndex), 10000),
  })

  const isLoading =
    (activeTab === 'property' && propertiesQuery.isFetching) ||
    (activeTab === 'listing' && listingsQuery.isFetching) ||
    (activeTab === 'lead' && leadsQuery.isFetching)

  const error =
    (activeTab === 'property' && propertiesQuery.error) ||
    (activeTab === 'listing' && listingsQuery.error) ||
    (activeTab === 'lead' && leadsQuery.error)

  const propertyData = propertiesQuery.data || { results: [], count: 0, next: null, previous: null }
  const listingData = listingsQuery.data || { results: [], count: 0, next: null, previous: null }
  const leadData = leadsQuery.data || { results: [], count: 0, next: null, previous: null }

  const filteredProperties = propertyData.results || []
  const filteredListings = listingData.results || []
  const filteredLeads = leadData.results || []

  const activePaginationData = activeTab === 'property'
    ? { count: propertyData.count, next: propertyData.next, previous: propertyData.previous }
    : activeTab === 'listing'
      ? { count: listingData.count, next: listingData.next, previous: listingData.previous }
      : { count: leadData.count, next: leadData.next, previous: leadData.previous }

  const query = debouncedQuery.toLowerCase().replace(/^[#>/]/, '')

  const searchTabs = [
    { name: 'Properties', href: '#', current: activeTab === 'property' },
    ...(canViewListings ? [{ name: 'Listings', href: '#', current: activeTab === 'listing' }] : []),
    { name: 'Leads', href: '#', current: activeTab === 'lead' }
  ]

  const activeTabData: SearchCategoryResult[] = [
    {
      label: activeTab === 'property' ? 'Properties' : activeTab === 'listing' ? 'Listings' : 'Leads',
      items: activeTab === 'property'
        ? filteredProperties
        : activeTab === 'listing'
          ? filteredListings
          : filteredLeads,
      type: activeTab
    }
  ]

  const hasResults = activeTab === 'property'
    ? filteredProperties.length > 0
    : activeTab === 'listing'
      ? filteredListings.length > 0
      : filteredLeads.length > 0

  return {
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
    count: activePaginationData.count,
    next: activePaginationData.next,
    previous: activePaginationData.previous,
    limit: SEARCH_RESULT_LIMIT,
    currentOffset: router.state.resolvedLocation?.search && 'offset' in router.state.resolvedLocation.search ?
      Number(router.state.resolvedLocation.search.offset as string) : 0
  }
}
