import { mlsStatusEnumEnum } from "@/gen";
import type { PropertiesRetrieve200 } from "@/gen/types/PropertiesRetrieve";
import type { CustomUser } from "@/gen/types/CustomUser";

import type { PropertiesTableItem } from "@/components/features/properties/properties.types.ts";

/**
 * Property Field Mapping
 *
 * Maps user-friendly form field names to API field names.
 * This approach provides several benefits:
 *
 * 1. Better Developer Experience: Form fields use descriptive names like 'property_bedrooms'
 *    instead of technical API names like 'bedrooms_total'
 *
 * 2. Separation of Concerns: UI layer uses human-friendly names, API layer uses technical names,
 *    mapping layer handles translation
 *
 * 3. Future-Proof: If API field names change, we only update this mapping instead of
 *    updating every form input field throughout the codebase
 *
 * 4. Type Safety: Allows for validation and type conversion in a centralized location
 */

type PropertyFieldValue = string | number | boolean | null | undefined;

type PropertyFieldMapper = {
  [formFieldName: string]:
    | string
    | ((data: PropertiesRetrieve200) => PropertyFieldValue);
};

export const propertyFieldMapping: PropertyFieldMapper = {
  // Basic Information Form
  property_address: "formatted_address",
  property_city: "city",
  property_zip: "postal_code",
  // property_price: "list_price", // TODO: Should come from listing
  property_sqft: "living_area",
  property_state: "state_or_province",
  property_county: "county_or_parish",
  property_type: "property_type",
  property_sub_type: "property_sub_type",

  // Property Details Form
  property_bedrooms: "bedrooms_total",
  property_bathrooms: "bathrooms_total",
  property_year_built: "year_built",
  property_lot_size_sqft: "lot_size_area",
  property_lot_size_units: "lot_size_units",
  property_living_area_units: "living_area_units",

  // Special case: garage spaces only exists for residential properties
  property_garage_spaces: (data: PropertiesRetrieve200) =>
    data.residential_details?.garage_spaces || null,

  // Listing Information removed - these fields belong to Listing model

  // FSBO Information
  property_is_fsbo: "is_fsbo",
  property_fsbo_owner_name: "fsbo_owner_name",
  property_fsbo_owner_phone: "fsbo_owner_phone",
  property_fsbo_owner_email: "fsbo_owner_email",

  // Fields not available in API - will return null/empty
  property_stories: () => null,
  property_hoa_fee: () => null,
  property_tax: () => null,
  property_commission: () => null,

  // Residential Features & Amenities from residential_details
  property_school_district: () => null, // Not in API
  property_heating_type: (data: PropertiesRetrieve200) =>
    data.residential_details?.heating || null,
  property_cooling_type: (data: PropertiesRetrieve200) =>
    data.residential_details?.cooling || null,
  property_flooring: (data: PropertiesRetrieve200) =>
    data.residential_details?.flooring || null,
  property_roof_type: (data: PropertiesRetrieve200) =>
    data.residential_details?.roof || null,
  property_foundation: () => null, // Not in API
  property_fireplaces_total: (data: PropertiesRetrieve200) =>
    data.residential_details?.fireplaces_total || null,
  property_water_source: (data: PropertiesRetrieve200) =>
    data.residential_details?.water_source || null,
  property_sewer: (data: PropertiesRetrieve200) =>
    data.residential_details?.sewer || null,
  property_view: (data: PropertiesRetrieve200) =>
    data.residential_details?.view || null,

  // Checkbox features - not available in API
  property_fireplace: () => false,
  property_pool: () => false,
  property_spa_hot_tub: () => false,
  property_solar_panels: () => false,
  property_security_system: () => false,
  property_smart_home: () => false,
  property_wine_cellar: () => false,
  property_home_theater: () => false,
  property_guest_house: () => false,
  property_workshop: () => false,
  property_rv_parking: () => false,
  property_horse_property: () => false,
  property_waterfront: () => false,
  property_gated_community: () => false,
  property_golf_course: () => false,

  // Land specific fields from land_details
  property_lot_size_acres: () => null, // Not in API, but lot_size_area is available
  property_land_use: (data: PropertiesRetrieve200) =>
    data.land_details?.land_use || null,
  property_zoning: () => null, // Not in API
  property_topography: (data: PropertiesRetrieve200) =>
    data.land_details?.topography || null,
  property_soil_type: (data: PropertiesRetrieve200) =>
    data.land_details?.soil_type || null,
  property_road_frontage: () => null, // Not in API as a value
  property_road_frontage_type: (data: PropertiesRetrieve200) =>
    data.land_details?.road_frontage_type || null,
  property_road_surface_type: (data: PropertiesRetrieve200) =>
    data.land_details?.road_surface_type || null,
  property_utilities_available: () => null, // Not in API
  property_fencing: (data: PropertiesRetrieve200) =>
    data.land_details?.fencing || null,
  property_water_rights: () => false, // Not in API
  property_mineral_rights: () => false, // Not in API

  // Commercial specific fields from commercial_details
  property_building_size_sqft: (data: PropertiesRetrieve200) =>
    data.commercial_details?.building_size_sqft || null,
  property_office_area: (data: PropertiesRetrieve200) =>
    data.commercial_details?.office_area || null,
  property_warehouse_area: (data: PropertiesRetrieve200) =>
    data.commercial_details?.warehouse_area || null,
  property_business_type: (data: PropertiesRetrieve200) =>
    data.commercial_details?.business_type || null,
  property_number_of_floors: () => null, // Not in API
  property_parking_spaces_total: (data: PropertiesRetrieve200) =>
    data.commercial_details?.parking_spaces_total || null,
  property_parking_ratio: () => null, // Not in API
  property_occupancy_rate: () => null, // Not in API
  property_number_of_tenants: () => null, // Not in API
  property_average_rent_per_sqft: () => null, // Not in API
  property_class_of_space: () => null, // Not in API
  property_elevator: () => false, // Not in API
  property_loading_dock: () => false, // Not in API

  // Multi-family specific fields
  property_total_units: () => null,
  property_total_building_area: () => null,
  property_studio_units: () => null,
  property_one_bedroom_units: () => null,
  property_two_bedroom_units: () => null,
  property_three_bedroom_units: () => null,
  property_number_buildings: () => null,
  property_laundry_type: () => null,
  property_annual_gross_income: () => null,
  property_annual_operating_expenses: () => null,
  property_cap_rate: () => null,

  // Multi-family amenities
  property_fitness_center: () => false,
  property_business_center: () => false,
  property_clubhouse: () => false,
  property_playground: () => false,
  property_security_features: () => false,
  property_pet_friendly: () => false,
  property_covered_parking: () => false,
  property_storage_space: () => false,
  property_on_site_management: () => false,
  property_package_receiving: () => false,
  property_ev_charging: () => false,
  property_rooftop_deck: () => false,

  // Condo specific fields
  property_floor_number: () => null,
  property_parking_spaces: () => null,
  property_hoa_fee_frequency: () => null,
  property_parking_type: () => null,
  property_balcony_patio: () => false,
  property_storage_unit: () => false,

  // Condo building amenities
  property_concierge: () => false,
  property_doorman: () => false,
  property_party_room: () => false,
  property_guest_parking: () => false,
  property_bike_storage: () => false,
  property_package_room: () => false,

  // Construction & utilities fields (already mapped above but using different names)
  property_foundation_type: () => null,
  property_sewer_type: (data: PropertiesRetrieve200) =>
    data.residential_details?.sewer || null,
  property_electric_service: () => null,
};

/**
 * Utility function to get form field value from API data
 */
export const getFormFieldValue = (
  fieldName: string,
  apiData: PropertiesRetrieve200,
): PropertyFieldValue => {
  const mapping = propertyFieldMapping[fieldName];

  if (!mapping) {
    console.warn(`No mapping found for field: ${fieldName}`);
    return null;
  }

  if (typeof mapping === "function") {
    return mapping(apiData);
  }

  const value = apiData[mapping as keyof PropertiesRetrieve200];

  // Handle object types by converting to string or returning null
  if (value && typeof value === "object") {
    console.warn(`Field ${fieldName} returned object type, converting to null`);
    return null;
  }

  return value || null;
};

/**
 * Utility function to convert API data to form data object
 */
export const apiToFormData = (
  apiData: PropertiesRetrieve200,
): Record<string, PropertyFieldValue> => {
  const formData: Record<string, PropertyFieldValue> = {};

  Object.keys(propertyFieldMapping).forEach((fieldName) => {
    formData[fieldName] = getFormFieldValue(fieldName, apiData);
  });

  return formData;
};

/**
 * Safe formatting utilities for property data
 */
export const safeFormat = {
  currency: (value: string | null | undefined) => {
    if (!value) return "Price not available";
    try {
      return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
      }).format(parseFloat(value));
    } catch {
      return "Invalid price";
    }
  },

  date: (dateString: string | null | undefined) => {
    if (!dateString) return "N/A";
    try {
      const date = new Date(dateString);
      const month = (date.getMonth() + 1).toString().padStart(2, "0");
      const day = date.getDate().toString().padStart(2, "0");
      const year = date.getFullYear().toString().slice(-2);
      return `${month}/${day}/${year}`;
    } catch {
      return "Invalid date";
    }
  },
};

/**
 * Format property information string (bedrooms, bathrooms, square footage)
 */
export const formatPropertyInfo = (property: PropertiesRetrieve200) => {
  const parts = [];

  if (property.bedrooms_total) {
    parts.push(`${property.bedrooms_total} BR`);
  }

  if (property.bathrooms_total) {
    parts.push(`${property.bathrooms_total} BA`);
  }

  if (property.living_area) {
    const unit = property.living_area_units || "sqft";
    parts.push(`${property.living_area.toLocaleString()} ${unit}`);
  }

  return parts.join(" | ") || "Property details not available";
};

/**
 * Helper function to safely convert form field value to string for text inputs
 */
export const getFormFieldValueAsString = (
  fieldName: string,
  apiData: PropertiesRetrieve200,
): string => {
  const value = getFormFieldValue(fieldName, apiData);
  if (value === null || value === undefined) return "";
  if (typeof value === "boolean") return value.toString();
  return String(value);
};

/**
 * Helper function to safely convert form field value to boolean for checkbox inputs
 */
export const getFormFieldValueAsBoolean = (
  fieldName: string,
  apiData: PropertiesRetrieve200,
): boolean => {
  const value = getFormFieldValue(fieldName, apiData);
  if (typeof value === "boolean") return value;
  if (typeof value === "string") return value.toLowerCase() === "true";
  if (typeof value === "number") return value !== 0;
  return false;
};

// Export the field map for use in forms
export const propertyFieldMap: Record<string, string> = {
  // Basic fields
  bedroomsTotal: "bedrooms_total",
  bathroomsTotal: "bathrooms_total",
  bathroomsFull: "bathrooms_full",
  bathroomsHalf: "bathrooms_half",
  garageSpaces: "residential_details.garage_spaces",
  livingArea: "living_area",
  lotSizeArea: "lot_size_area",
  lotSizeAcres: "lot_size_acres",
  yearBuilt: "year_built",
  stories: "stories",

  // Additional basic fields
  propertyType: "property_type",
  propertySubType: "property_sub_type",
  streetNumber: "street_number",
  streetName: "street_name",
  unitNumber: "unit_number",
  city: "city",
  stateOrProvince: "state_or_province",
  postalCode: "postal_code",
  countyOrParish: "county_or_parish",
  formattedAddress: "formatted_address",
  unparsedAddress: "unparsed_address",
  virtualTourUri: "virtual_tour_uri",
  propertyWebsiteUri: "property_website_uri",

  // Residential details
  basementYN: "residential_details.basement_yn",
  basementFinished: "residential_details.basement_finished",
  fireplacesTotal: "residential_details.fireplaces_total",
  roofType: "residential_details.roof",
  foundationType: "residential_details.foundation_type",
  heatingType: "residential_details.heating",
  coolingType: "residential_details.cooling",
  waterSource: "residential_details.water_source",
  sewerType: "residential_details.sewer",
  electricService: "residential_details.electric_service",
  floorNumber: "residential_details.floor_number",
  flooring: "residential_details.flooring",
  view: "residential_details.view",

  // Multi-family specific
  totalUnits: "multi_family_details.total_units",
  studioUnits: "multi_family_details.studio_units",
  oneBedroomUnits: "multi_family_details.one_bedroom_units",
  twoBedroomUnits: "multi_family_details.two_bedroom_units",
  threeBedroomUnits: "multi_family_details.three_bedroom_units",
  totalBuildingArea: "multi_family_details.total_building_area",
  numberBuildings: "multi_family_details.number_buildings",
  laundryType: "multi_family_details.laundry_type",
  annualGrossIncome: "multi_family_details.annual_gross_income",
  annualOperatingExpenses: "multi_family_details.annual_operating_expenses",
  capRate: "multi_family_details.cap_rate",

  // Commercial details
  buildingSizeSqft: "commercial_details.building_size_sqft",
  officeArea: "commercial_details.office_area",
  warehouseArea: "commercial_details.warehouse_area",
  parkingSpacesTotal: "commercial_details.parking_spaces_total",
  businessType: "commercial_details.business_type",
  numberOfFloors: "commercial_details.number_of_floors",
  parkingRatio: "commercial_details.parking_ratio",
  occupancyRate: "commercial_details.occupancy_rate",
  numberOfTenants: "commercial_details.number_of_tenants",
  averageRentPerSqft: "commercial_details.average_rent_per_sqft",
  classOfSpace: "commercial_details.class_of_space",
  loadingDock: "commercial_details.loading_dock",

  // Land details
  landUse: "land_details.land_use",
  topography: "land_details.topography",
  soilType: "land_details.soil_type",
  fencing: "land_details.fencing",
  roadSurfaceType: "land_details.road_surface_type",
  roadFrontage: "land_details.road_frontage",
  roadFrontageType: "land_details.road_frontage_type",
  utilitiesAvailable: "land_details.utilities_available",
  waterRights: "land_details.water_rights",
  mineralRights: "land_details.mineral_rights",

  // FSBO fields
  isFsbo: "is_fsbo",
  fsboOwnerName: "fsbo_owner_name",
  fsboOwnerPhone: "fsbo_owner_phone",
  fsboOwnerEmail: "fsbo_owner_email",

  // HOA and financial
  hoaFee: "hoa_fee",
  hoaFeeFrequency: "hoa_fee_frequency",
  parkingSpaces: "parking_spaces",
  parkingType: "parking_type",

  // Amenities (common)
  poolFeatures: "pool_features",
  fitnessCenter: "fitness_center",
  elevatorYN: "elevator_yn",
  businessCenter: "business_center",
  concierge: "concierge",
  doorman: "doorman",
  rooftopDeck: "rooftop_deck",
  partyRoom: "party_room",
  guestParking: "guest_parking",
  petFriendly: "pet_friendly",
  bikeStorage: "bike_storage",
  packageRoom: "package_room",
  balconyPatio: "balcony_patio",
  storageUnit: "storage_unit",
  clubhouse: "clubhouse",
  playground: "playground",
  gatedCommunity: "gated_community",
  securityFeatures: "security_features",
  coveredParking: "covered_parking",
  storageSpace: "storage_space",
  onSiteManagement: "on_site_management",
  packageReceiving: "package_receiving",
  evCharging: "ev_charging",

  // Zoning and other
  zoning: "zoning",
};

// Helper function to get field value from nested objects
export const getFieldValue = (
  property: PropertiesRetrieve200,
  fieldName: string,
): PropertyFieldValue => {
  const fieldPath = propertyFieldMap[fieldName];
  if (!fieldPath) {
    // If no mapping, try direct property access
    return (
      (property[
        fieldName as keyof PropertiesRetrieve200
      ] as PropertyFieldValue) || null
    );
  }

  // Handle nested paths like "residential_details.garage_spaces"
  const pathParts = fieldPath.split(".");
  let value: unknown = property;

  for (const part of pathParts) {
    if (value && typeof value === "object" && part in value) {
      value = (value as Record<string, unknown>)[part];
    } else {
      return null;
    }
  }

  return value as PropertyFieldValue;
};

// Helper function to extract default values from form config
export const extractDefaultValuesFromConfig = (config: {
  rows: Array<{
    inputs: Array<{ name: string; value?: unknown; type?: string }>;
  }>;
}): Record<string, unknown> => {
  const defaultValues: Record<string, unknown> = {};

  config.rows.forEach((row) => {
    row.inputs.forEach((input) => {
      if (input.value !== undefined) {
        defaultValues[input.name] = input.value;
      } else if (input.type === "checkbox") {
        defaultValues[input.name] = false;
      } else {
        defaultValues[input.name] = "";
      }
    });
  });

  return defaultValues;
};

export function getPropertyTypeLabel(type: string) {
  return type
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/([A-Z])([A-Z][a-z])/g, "$1 $2");
}

/**
 * Get badge color based on MLS status
 */
export function getMlsStatusBadgeColor(
  status?: string,
): "lime" | "emerald" | "sky" | "amber" | "zinc" | "red" | "blue" | "violet" {
  switch (status) {
    case "Active":
      return "lime";
    case "Pending":
      return "sky";
    case "Contingent":
      return "amber";
    case "Sold":
      return "zinc";
    case "Coming Soon":
      return "emerald";
    case "Withdrawn":
    case "Expired":
    case "Canceled":
      return "red";
    default:
      return "zinc";
  }
}

/**
 * Get property size and units display based on property type
 */
export function getPropertySizeDisplay(property: PropertiesRetrieve200): {
  size: string;
  units?: string;
} {
  switch (property.property_type) {
    case "MultiFamily": {
      // For multi-family, show living area as primary size
      // In the future, total_units could be added to the backend
      if (property.living_area) {
        return {
          size: `${property.living_area.toLocaleString()} sqft`,
          units:
            property.bedrooms_total && property.bathrooms_total
              ? formatPropertyInfo(property)
              : "Multi-Family",
        };
      }
      break;
    }
    case "Land":
    case "FarmRanch": {
      if (property.lot_size_area) {
        const unit = property.lot_size_units || "acres";
        return {
          size: `${parseFloat(property.lot_size_area).toLocaleString()} ${unit}`,
          units: property.land_details?.land_use || "Undeveloped",
        };
      }
      break;
    }
    case "CommercialSale":
    case "CommercialLease": {
      if (property.commercial_details?.building_size_sqft) {
        return {
          size: `${property.commercial_details.building_size_sqft.toLocaleString()} sqft`,
          units: property.commercial_details.business_type || "Commercial",
        };
      } else if (property.living_area) {
        return {
          size: `${property.living_area.toLocaleString()} sqft`,
          units: property.property_sub_type || "Commercial",
        };
      }
      break;
    }
    default: {
      return {
        size: property.living_area
          ? `${property.living_area.toLocaleString()} sqft`
          : "N/A",
        units: formatPropertyInfo(property) || undefined,
      };
    }
  }

  return {
    size: property.living_area
      ? `${property.living_area.toLocaleString()} sqft`
      : "N/A",
    units: undefined,
  };
}

/**
 * Get financial display information based on property type
 */
export function getPropertyFinancialDisplay(property: PropertiesRetrieve200): {
  financial: string;
  financialSub?: string;
} {
  // Note: list_price is part of Listing model, not Property
  const listPrice = "Price TBD"; // Placeholder until we integrate Listing data

  switch (property.property_type) {
    case "CommercialLease": {
      if (property.living_area) {
        // Price information comes from Listing model
        return {
          financial: "Price/sqft TBD",
          financialSub: "Contact for pricing",
        };
      }
      break;
    }
    case "MultiFamily": {
      // For multi-family, could show estimated income per unit in the future
      // For now, just show list price with days on market
      return {
        financial: listPrice,
        financialSub: undefined, // days_on_market is part of Listing model
      };
    }
    case "Land": {
      if (property.lot_size_area) {
        const unit = property.lot_size_units || "acres";
        // Price information comes from Listing model
        return {
          financial: "Price TBD",
          financialSub: `${property.lot_size_area} ${unit}`,
        };
      }
      break;
    }
  }

  return {
    financial: listPrice,
    financialSub: undefined, // days_on_market is part of Listing model
  };
}

/**
 * Get occupancy/owner information based on property type
 */
export function getPropertyOccupancyDisplay(property: PropertiesRetrieve200): {
  occupant: string;
  occupantSub?: string;
} {
  switch (property.property_type) {
    case "MultiFamily":
      return {
        occupant: "Multi-tenant",
        occupantSub: property.year_built
          ? `Built: ${property.year_built}`
          : undefined,
      };
    case "Land":
    case "FarmRanch":
      return {
        occupant: property.land_details?.land_use || "Undeveloped",
        occupantSub: property.land_details?.topography || "Land",
      };
    case "CommercialSale":
    case "CommercialLease":
      return {
        occupant: property.commercial_details?.business_type || "Commercial",
        occupantSub: property.year_built
          ? `Built: ${property.year_built}`
          : undefined,
      };
    case "Rental":
      return {
        occupant: "Tenant-occupied",
        occupantSub: property.year_built
          ? `Built: ${property.year_built}`
          : undefined,
      };
    default:
      return {
        occupant: "Owner-occupied",
        occupantSub: property.year_built
          ? `Built: ${property.year_built}`
          : undefined,
      };
  }
}

/**
 * Generate a display label for the property
 */
export function getPropertyDisplayLabel(
  property: PropertiesRetrieve200,
): string {
  const type =
    property.property_sub_type || property.property_type || "Property";
  const typeLabel = getPropertyTypeLabel(type);

  if (property.street_name) {
    return `${property.street_name} ${typeLabel}`;
  }

  return typeLabel;
}

/**
 * Format a property object into a table item with display-ready values
 */
function formatTableItem(property: PropertiesRetrieve200): PropertiesTableItem {
  const { size, units } = getPropertySizeDisplay(property);
  const { financial, financialSub } = getPropertyFinancialDisplay(property);
  const { occupant, occupantSub } = getPropertyOccupancyDisplay(property);

  return {
    property: property,
    type: property.property_type,
    subType: property.property_sub_type,
    status: mlsStatusEnumEnum.Active, // mls_status is part of Listing model
    size,
    units,
    financial,
    financialSub,
    occupant,
    occupantSub,
    listed: "N/A", // list_date is part of Listing model
    updated: safeFormat.date(property.updated_at),
    source: {} as CustomUser, // list_agent is part of Listing model, placeholder for now
    lhid: property.uuid.slice(-8),
    badgeLabel: "Active", // mls_status is part of Listing model
    badgeColor: getMlsStatusBadgeColor(mlsStatusEnumEnum.Active),
    label: getPropertyDisplayLabel(property),
  };
}

export { formatTableItem };
