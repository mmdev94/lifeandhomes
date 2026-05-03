import type { Property, Listing, Lead } from '@/gen'

export type SearchCategory = 'Properties' | 'Listings' | 'Leads'

export type SearchResultType = 'property' | 'listing' | 'lead'

export type RangeFilter = {
  min: string | number;
  max: string | number;
};

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export type FilterOption = {
  name: string;
  value: string;
};

export type BaseFilterProps = {
  onFilterChange?: (filters: any) => void;
};

export type SearchPreviewItem = PropertySearchItem | ListingSearchItem | LeadSearchItem;
export type PreviewItemType = SearchPreviewItem | RecentSearchItem | null;

export interface SearchItem {
  id: number | string
  name: string
  category: SearchCategory
  url: string
}

export interface PropertySearchItem {
  id: string
  property: Property
  label: string
  type: 'property'
  formatted_address?: string
  [key: string]: unknown
}

export interface ListingSearchItem {
  id: string
  listing: Listing
  label: string
  type: 'listing'
  address?: string
  [key: string]: unknown
}

export interface LeadSearchItem {
  id: string
  lead: Lead
  name: string
  type: 'lead'
  [key: string]: unknown
}

export interface SearchCategoryResult {
  label: string
  items: (PropertySearchItem | ListingSearchItem | LeadSearchItem)[]
  type: SearchResultType
}

export interface Hotkey {
  key: string
  active: boolean
  label: string
}

export interface SearchCategoryListProps {
  items: (PropertySearchItem | ListingSearchItem | LeadSearchItem)[]
  type: SearchResultType
  onItemHover: (item: PropertySearchItem | ListingSearchItem | LeadSearchItem, type: SearchResultType) => void
  selectedItem: PropertySearchItem | ListingSearchItem | LeadSearchItem | null
}

export interface ApiError {
  detail?: string
  message?: string
  response?: {
    data?: {
      detail?: string
    }
    status?: number
  }
}

export interface SearchErrorProps {
  error?: ApiError | Error | null
  isEmpty?: boolean
  query?: string
  rawQuery?: string
}

export interface SearchLoadingProps {
  isLoading: boolean
  query: string
}

export interface PropertyItemProps {
  item: PropertySearchItem
  isSelected?: boolean
  onHover?: (item: PropertySearchItem) => void
}

export interface ListingItemProps {
  item: ListingSearchItem
  isSelected?: boolean
  onHover?: (item: ListingSearchItem) => void
}

export interface LeadItemProps {
  item: LeadSearchItem
  isSelected?: boolean
  onHover?: (item: LeadSearchItem) => void
}

export interface PreviewPanelProps {
  item: PropertySearchItem | ListingSearchItem | LeadSearchItem | null
  type: SearchResultType | null
}

export interface PropertyPreviewProps {
  property: Property & {
    label?: string;
    uuid?: string;
    property?: Property; // For handling nested property objects
    units?: string;
    status?: string;
    size?: string;
    financial?: string;
    financialSub?: string;
    occupant?: string;
    occupantSub?: string;
    listed?: string;
    updated?: string;
    notes?: string;
    source?: {
      email?: string;
    };
  }
}

export interface RecentSearchItem {
  id: string
  type: SearchResultType
  label: string
  url: string
  timestamp: number
  icon?: string
  details?: {
    address?: string
    propertyType?: string
    email?: string
    description?: string
  }
}

export interface SearchRecentProps {
  onItemHover: (item: RecentSearchItem, type: SearchResultType) => void
  selectedItem: RecentSearchItem | PropertySearchItem | ListingSearchItem | LeadSearchItem | null
}

export interface RecentSearchItemComponentProps {
  item: RecentSearchItem
  setOpen: (open: boolean) => void
}

export interface ListingPreviewProps {
  listing: Listing & {
    name?: string;
    description?: string;
    price?: number;
    status?: string;
    agent?: string;
    date?: string;
  }
}

export interface LeadPreviewProps {
  lead: Lead & {
    status?: string;
    source?: string;
    lastContact?: string;
    notes?: string;
  }
}

export interface TabItem {
  name: string;
  href: string;
  current?: boolean;
}

export interface PropertyFiltersProps extends BaseFilterProps {
  propertyType: string[];
  propertySubType: string[];
  amenities: string[];
  bedroomFilter: string;
  bathroomFilter: string;
  squareFeetRange: RangeFilter;
  onPropertyTypeChange: (value: string, checked: boolean) => void;
  onPropertySubTypeChange: (value: string, checked: boolean) => void;
  onAmenityChange: (value: string, checked: boolean) => void;
  onBedroomFilterChange: (value: string) => void;
  onBathroomFilterChange: (value: string) => void;
  onRangeChange: (range: 'sqft', field: 'min' | 'max', value: string) => void;
  onFilterApply: () => void;
}

export interface ListingFiltersProps extends BaseFilterProps {
  bedroomFilter: string;
  bathroomFilter: string;
  priceRange: RangeFilter;
  squareFeetRange: RangeFilter;
  onBedroomFilterChange: (value: string) => void;
  onBathroomFilterChange: (value: string) => void;
  onRangeChange: (range: 'price' | 'sqft', field: 'min' | 'max', value: string) => void;
  onFilterApply: (filterType: 'beds-baths' | 'price' | 'sqft' | 'more') => void;
}

export interface LeadFiltersProps extends BaseFilterProps {
  leadStatus: string[];
  leadSource: string[];
  onLeadStatusChange: (value: string, checked: boolean) => void;
  onLeadSourceChange: (value: string, checked: boolean) => void;
  onFilterApply: (filterType: 'status' | 'source' | 'more') => void;
}

export interface AdvancedFilterBarProps {
  category: 'property' | 'listing' | 'lead';
  onFilterChange?: (filters: any) => void;
  initialFilters?: {
    propertyFilters: {
      property_type: string[];
      property_sub_type: string[];
      amenities: string[];
      bedrooms_total: string;
      bathrooms_total: string;
      living_area_min: string;
      living_area_max: string;
    };
    listingFilters: {
      bedrooms_total: string;
      bathrooms_total: string;
      living_area_min: string;
      living_area_max: string;
      list_price_min: string;
      list_price_max: string;
    };
    leadFilters: {
      status: string[];
      source_of_lead: string[];
    };
  };
  setFilters?: {
    setPropertyFilters: React.Dispatch<React.SetStateAction<{
      property_type: string[];
      property_sub_type: string[];
      amenities: string[];
      bedrooms_total: string;
      bathrooms_total: string;
      living_area_min: string;
      living_area_max: string;
    }>>;
    setListingFilters: React.Dispatch<React.SetStateAction<{
      bedrooms_total: string;
      bathrooms_total: string;
      living_area_min: string;
      living_area_max: string;
      list_price_min: string;
      list_price_max: string;
    }>>;
    setLeadFilters: React.Dispatch<React.SetStateAction<{
      status: string[];
      source_of_lead: string[];
    }>>;
  };
}

export interface FilterParams {
  query: string;
  filters: Record<string, string | undefined>;
}
