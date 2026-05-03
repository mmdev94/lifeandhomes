import { useState, useEffect } from 'react';
import { PropertyFilters } from './property-filters';
import { ListingFilters } from './listing-filters';
import { LeadFilters } from './lead-filters';
import type { AdvancedFilterBarProps, RangeFilter } from '../../../features/search/search.types';
import {
  handleCheckboxChange,
  useApplyFilters,
  buildPropertyQueryParams,
  buildListingQueryParams,
  buildLeadQueryParams
} from '../../../features/search/search.utils';

export const AdvancedFilterBar = ({ category, initialFilters, setFilters }: AdvancedFilterBarProps) => {
  const [bedroomFilter, setBedroomFilter] = useState<string>(
    initialFilters?.propertyFilters?.bedrooms_total ||
    initialFilters?.listingFilters?.bedrooms_total ||
    'Any'
  );
  const [bathroomFilter, setBathroomFilter] = useState<string>(
    initialFilters?.propertyFilters?.bathrooms_total ||
    initialFilters?.listingFilters?.bathrooms_total ||
    'Any'
  );
  const [priceRange, setPriceRange] = useState<RangeFilter>({
    min: initialFilters?.listingFilters?.list_price_min || '',
    max: initialFilters?.listingFilters?.list_price_max || ''
  });
  const [squareFeetRange, setSquareFeetRange] = useState<RangeFilter>({
    min: initialFilters?.propertyFilters?.living_area_min ||
      initialFilters?.listingFilters?.living_area_min || '',
    max: initialFilters?.propertyFilters?.living_area_max ||
      initialFilters?.listingFilters?.living_area_max || ''
  });

  const [propertyType, setPropertyType] = useState<string[]>(
    initialFilters?.propertyFilters?.property_type || []
  );
  const [propertySubType, setPropertySubType] = useState<string[]>(
    initialFilters?.propertyFilters?.property_sub_type || []
  );
  const [amenities, setAmenities] = useState<string[]>(
    initialFilters?.propertyFilters?.amenities || []
  );

  const [leadStatus, setLeadStatus] = useState<string[]>(
    initialFilters?.leadFilters?.status || []
  );
  const [leadSource, setLeadSource] = useState<string[]>(
    initialFilters?.leadFilters?.source_of_lead || []
  );

  // Sync with parent component's filter state when it changes
  useEffect(() => {
    if (initialFilters) {
      if (category === 'property' && initialFilters.propertyFilters) {
        setBedroomFilter(initialFilters.propertyFilters.bedrooms_total);
        setBathroomFilter(initialFilters.propertyFilters.bathrooms_total);
        setSquareFeetRange({
          min: initialFilters.propertyFilters.living_area_min,
          max: initialFilters.propertyFilters.living_area_max
        });
        setPropertyType(initialFilters.propertyFilters.property_type);
        setPropertySubType(initialFilters.propertyFilters.property_sub_type);
        setAmenities(initialFilters.propertyFilters.amenities);
      } else if (category === 'listing' && initialFilters.listingFilters) {
        setBedroomFilter(initialFilters.listingFilters.bedrooms_total);
        setBathroomFilter(initialFilters.listingFilters.bathrooms_total);
        setSquareFeetRange({
          min: initialFilters.listingFilters.living_area_min,
          max: initialFilters.listingFilters.living_area_max
        });
        setPriceRange({
          min: initialFilters.listingFilters.list_price_min,
          max: initialFilters.listingFilters.list_price_max
        });
      } else if (category === 'lead' && initialFilters.leadFilters) {
        setLeadStatus(initialFilters.leadFilters.status);
        setLeadSource(initialFilters.leadFilters.source_of_lead);
      }
    }
  }, [category, initialFilters]);

  const { applyFilters } = useApplyFilters();
  const handleRangeChange = (range: 'price' | 'sqft', field: 'min' | 'max', value: string) => {
    if (range === 'price') {
      setPriceRange(prev => ({ ...prev, [field]: value }));
    } else {
      setSquareFeetRange(prev => ({ ...prev, [field]: value }));
    }
  };

  const handlePropertyTypeChange = (value: string, checked: boolean) => {
    handleCheckboxChange(setPropertyType, value, checked);
  };

  const handlePropertySubTypeChange = (value: string, checked: boolean) => {
    handleCheckboxChange(setPropertySubType, value, checked);
  };

  const handleAmenityChange = (value: string, checked: boolean) => {
    handleCheckboxChange(setAmenities, value, checked);
  };

  const handleLeadStatusChange = (value: string, checked: boolean) => {
    handleCheckboxChange(setLeadStatus, value, checked);
  };

  const handleLeadSourceChange = (value: string, checked: boolean) => {
    handleCheckboxChange(setLeadSource, value, checked);
  };
  const handleApplyPropertyFilters = () => {
    const params = buildPropertyQueryParams(
      propertyType,
      propertySubType,
      amenities,
      bedroomFilter,
      bathroomFilter,
      squareFeetRange
    );
    applyFilters('property', params);

    // Update parent component's filter state if setter is provided
    if (setFilters?.setPropertyFilters) {
      setFilters.setPropertyFilters({
        property_type: propertyType,
        property_sub_type: propertySubType,
        amenities: amenities,
        bedrooms_total: bedroomFilter,
        bathrooms_total: bathroomFilter,
        living_area_min: String(squareFeetRange.min),
        living_area_max: String(squareFeetRange.max),
      });
    }
  };

  const handleApplyListingFilters = () => {
    const params = buildListingQueryParams(
      bedroomFilter,
      bathroomFilter,
      priceRange,
      squareFeetRange
    );
    applyFilters('listing', params);

    // Update parent component's filter state if setter is provided
    if (setFilters?.setListingFilters) {
      setFilters.setListingFilters({
        bedrooms_total: bedroomFilter,
        bathrooms_total: bathroomFilter,
        living_area_min: String(squareFeetRange.min),
        living_area_max: String(squareFeetRange.max),
        list_price_min: String(priceRange.min),
        list_price_max: String(priceRange.max),
      });
    }
  };

  const handleApplyLeadFilters = () => {
    const params = buildLeadQueryParams(leadStatus, leadSource);
    applyFilters('lead', params);

    // Update parent component's filter state if setter is provided
    if (setFilters?.setLeadFilters) {
      setFilters.setLeadFilters({
        status: leadStatus,
        source_of_lead: leadSource,
      });
    }
  };

  return (
    <div className="flex flex-wrap gap-3 py-4 mb-6">
      {category === 'property' && (
        <PropertyFilters
          propertyType={propertyType}
          propertySubType={propertySubType}
          amenities={amenities}
          bedroomFilter={bedroomFilter}
          bathroomFilter={bathroomFilter}
          squareFeetRange={squareFeetRange}
          onPropertyTypeChange={handlePropertyTypeChange}
          onPropertySubTypeChange={handlePropertySubTypeChange}
          onAmenityChange={handleAmenityChange}
          onBedroomFilterChange={setBedroomFilter}
          onBathroomFilterChange={setBathroomFilter}
          onRangeChange={handleRangeChange}
          onFilterApply={handleApplyPropertyFilters}
        />
      )}

      {category === 'listing' && (
        <ListingFilters
          bedroomFilter={bedroomFilter}
          bathroomFilter={bathroomFilter}
          priceRange={priceRange}
          squareFeetRange={squareFeetRange}
          onBedroomFilterChange={setBedroomFilter}
          onBathroomFilterChange={setBathroomFilter}
          onRangeChange={handleRangeChange}
          onFilterApply={handleApplyListingFilters}
        />
      )}

      {category === 'lead' && (
        <LeadFilters
          leadStatus={leadStatus}
          leadSource={leadSource}
          onLeadStatusChange={handleLeadStatusChange}
          onLeadSourceChange={handleLeadSourceChange}
          onFilterApply={handleApplyLeadFilters}
        />
      )}
    </div>
  );
};
