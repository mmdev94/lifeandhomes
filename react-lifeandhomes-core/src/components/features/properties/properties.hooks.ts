import { useMemo } from "react";

import {
  type PropertiesRetrieve200,
  type PropertyCreateUpdate,
  propertiesRetrieveQueryOptions,
  usePropertiesCommercialDetails5,
  usePropertiesLandDetails5,
  usePropertiesMultiFamilyDetails5,
  usePropertiesResidentialDetails5,
  usePropertiesUpdate,
} from "@/gen";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { match } from "ts-pattern";

import { nonEmptyOrNull } from "@/components/utils/nonEmptyOrNull.ts";

import type {
  PropertyFormData,
  PropertyFormPayloads,
  UsePropertyFormReturn,
} from "./properties.types";
import { formatTableItem } from "./properties.utils";

/**
 * Hook that converts raw property data into table-ready items with formatted display values.
 *
 * Takes an array of properties from the API and transforms them into a format suitable
 * for display in the properties table, including:
 * - Formatted size, financial, and occupancy information
 * - Badge colors and labels based on MLS status
 * - Shortened property IDs and formatted dates
 * - Display labels for property types
 *
 * Uses useMemo for performance optimization to avoid recalculating on every render.
 */
export const useFormatTableItems = (
  properties: PropertiesRetrieve200[] | undefined,
) => {
  return useMemo(() => (properties || []).map(formatTableItem), [properties]);
};

/**
 * Custom hook for property form data transformation.
 *
 * Handles the complex mapping between form data and API payload structure
 * following the data transformation pattern from CONVENTIONS.md.
 *
 * @returns {UsePropertyFormReturn} Object containing utility functions for form data handling
 */
export function usePropertyForm(): UsePropertyFormReturn {
  const preparePayload = useMemo(
    () => (formData: PropertyFormData, property: PropertiesRetrieve200) => {
      // Start with required fields from the existing property
      const mainPayload: PropertyCreateUpdate = {
        property_type: property.property_type,
        city: formData.city ?? property.city,
        state_or_province:
          formData.state_or_province ?? property.state_or_province,
        postal_code: formData.postal_code ?? property.postal_code,
      };

      // Initialize detail payloads
      const payloads = {
        residential: {},
        land: {},
        commercial: {},
        multiFamily: {},
      };

      const HANDLED_FIELDS = new Set<keyof PropertyFormData>([
        "city",
        "state_or_province",
        "postal_code",
      ]);

      const assignToPayload = (
        payload: Record<string, unknown>,
        key: string,
        value: unknown,
      ) => {
        payload[key] = value;
      };

      const assignToMainPayload = (key: string, value: unknown) => {
        Object.assign(mainPayload, { [key]: value });
      };

      // Process each form field
      Object.entries(formData).forEach(([key, value]) => {
        match({ key, value })
          // Skip empty/nullish values
          .when(
            ({ value }) =>
              value === "" || value === null || value === undefined,
            () => {},
          )
          // Skip already handled fields
          .when(
            ({ key }) => HANDLED_FIELDS.has(key as keyof PropertyFormData),
            () => {},
          )
          // Route to main payload
          .when(
            ({ key }) => isValidPropertyField(key),
            ({ key, value }) => assignToMainPayload(key, value),
          )
          // Route to detail payloads
          .when(
            ({ key }) => isResidentialDetailField(key),
            ({ key, value }) =>
              assignToPayload(payloads.residential, key, value),
          )
          .when(
            ({ key }) => isLandDetailField(key),
            ({ key, value }) => assignToPayload(payloads.land, key, value),
          )
          .when(
            ({ key }) => isCommercialDetailField(key),
            ({ key, value }) =>
              assignToPayload(payloads.commercial, key, value),
          )
          .when(
            ({ key }) => isMultiFamilyDetailField(key),
            ({ key, value }) =>
              assignToPayload(payloads.multiFamily, key, value),
          )
          .otherwise(() => {
            // Could log unknown fields here for debugging
            console.warn(`Unknown field encountered: ${key}`);
          });
      });

      return {
        mainPayload,
        residentialPayload: nonEmptyOrNull(payloads.residential),
        landPayload: nonEmptyOrNull(payloads.land),
        commercialPayload: nonEmptyOrNull(payloads.commercial),
        multiFamilyPayload: nonEmptyOrNull(payloads.multiFamily),
      };
    },
    [],
  );

  // Helper to check if a field is valid for PropertyCreateUpdate
  const isValidPropertyField = (field: string): boolean => {
    // Comprehensive list of all valid PropertyCreateUpdate fields
    const validFields = [
      // Required fields
      "property_type",
      "city",
      "state_or_province",
      "postal_code",

      // Address fields
      "unparsed_address",
      "street_number",
      "street_dir_prefix",
      "street_name",
      "street_suffix",
      "street_dir_suffix",
      "unit_number",
      "county_or_parish",
      "country",
      "latitude",
      "longitude",

      // Property details
      "bedrooms_total",
      "bathrooms_total",
      "living_area",
      "living_area_units",
      "lot_size_area",
      "lot_size_units",
      "year_built",
      "bathrooms_full",
      "bathrooms_half",
      "stories",

      // FSBO fields
      "is_fsbo",
      "fsbo_owner_name",
      "fsbo_owner_phone",
      "fsbo_owner_email",

      // HOA and parking
      "hoa_fee",
      "hoa_fee_frequency",
      "parking_spaces",
      "parking_type",

      // Zoning and amenities
      "zoning_designation",
      "pool_features",
      "fitness_center",
      "elevator_yn",
      "business_center",
      "concierge",
      "doorman",
      "rooftop_deck",
      "party_room",
      "guest_parking",
      "pet_friendly",
      "bike_storage",
      "package_room",
      "balcony_patio",
      "storage_unit",
      "clubhouse",
      "playground",
      "gated_community",
      "security_features",
      "covered_parking",
      "storage_space",
      "on_site_management",
      "package_receiving",
      "ev_charging",
    ];
    return validFields.includes(field);
  };

  // Helper to check if a field belongs to ResidentialDetails
  const isResidentialDetailField = (field: string): boolean => {
    const residentialFields = [
      "garage_spaces",
      "fireplaces_total",
      "cooling",
      "heating",
      "water_source",
      "sewer",
      "flooring",
      "roof",
      "view",
      "basement_yn",
      "basement_finished",
      "foundation_type",
      "electric_service",
      "floor_number",
      "pool",
      "spa_hot_tub",
      "fireplace",
      "solar_panels",
      "security_system",
      "smart_home",
      "wine_cellar",
      "home_theater",
      "guest_house",
      "workshop",
      "rv_parking",
      "waterfront",
    ];
    return residentialFields.includes(field);
  };

  // Helper to check if a field belongs to LandDetails
  const isLandDetailField = (field: string): boolean => {
    const landFields = [
      "land_use",
      "topography",
      "soil_type",
      "fencing",
      "road_surface_type",
      "road_frontage_type",
      "utilities_available",
      "water_rights",
      "mineral_rights",
      "lot_size_acres",
      "zoning",
      "road_frontage",
    ];
    return landFields.includes(field);
  };

  // Helper to check if a field belongs to CommercialDetails
  const isCommercialDetailField = (field: string): boolean => {
    const commercialFields = [
      "business_type",
      "building_size_sqft",
      "office_area",
      "warehouse_area",
      "parking_spaces_total",
      "number_of_floors",
      "parking_ratio",
      "occupancy_rate",
      "number_of_tenants",
      "average_rent_per_sqft",
      "class_of_space",
      "loading_dock",
    ];
    return commercialFields.includes(field);
  };

  // Helper to check if a field belongs to MultiFamilyDetails
  const isMultiFamilyDetailField = (field: string): boolean => {
    const multiFamilyFields = [
      "total_units",
      "studio_units",
      "one_bedroom_units",
      "two_bedroom_units",
      "three_bedroom_units",
      "total_building_area",
      "number_buildings",
      "laundry_type",
      "annual_gross_income",
      "annual_operating_expenses",
      "cap_rate",
    ];
    return multiFamilyFields.includes(field);
  };

  return {
    preparePayload,
  };
}

/**
 * Custom hook for updating property data.
 */
const usePropertyUpdate = (property: PropertiesRetrieve200) => {
  const queryClient = useQueryClient();
  const updateMutation = usePropertiesUpdate();
  const residentialDetailsMutation = usePropertiesResidentialDetails5();
  const landDetailsMutation = usePropertiesLandDetails5();
  const commercialDetailsMutation = usePropertiesCommercialDetails5();
  const multiFamilyDetailsMutation = usePropertiesMultiFamilyDetails5();

  return useMutation({
    mutationFn: async (payloads: PropertyFormPayloads) => {
      const promises: Promise<PropertyCreateUpdate>[] = [];

      // Always update main property if there are changes
      if (payloads.mainPayload) {
        promises.push(
          updateMutation.mutateAsync({
            uuid: property.uuid,
            data: payloads.mainPayload,
          }),
        );
      }

      // Update detail models if there are changes
      if (payloads.residentialPayload) {
        // For detail endpoints, we need to merge the detail fields with the main property data
        const mergedPayload = {
          ...payloads.mainPayload,
          ...payloads.residentialPayload,
        };
        promises.push(
          residentialDetailsMutation.mutateAsync({
            uuid: property.uuid,
            data: mergedPayload as PropertyCreateUpdate,
          }),
        );
      }

      if (payloads.landPayload) {
        const mergedPayload = {
          ...payloads.mainPayload,
          ...payloads.landPayload,
        };
        promises.push(
          landDetailsMutation.mutateAsync({
            uuid: property.uuid,
            data: mergedPayload as PropertyCreateUpdate,
          }),
        );
      }

      if (payloads.commercialPayload) {
        const mergedPayload = {
          ...payloads.mainPayload,
          ...payloads.commercialPayload,
        };
        promises.push(
          commercialDetailsMutation.mutateAsync({
            uuid: property.uuid,
            data: mergedPayload as PropertyCreateUpdate,
          }),
        );
      }

      if (payloads.multiFamilyPayload) {
        const mergedPayload = {
          ...payloads.mainPayload,
          ...payloads.multiFamilyPayload,
        };
        promises.push(
          multiFamilyDetailsMutation.mutateAsync({
            uuid: property.uuid,
            data: mergedPayload as PropertyCreateUpdate,
          }),
        );
      }

      // Wait for all updates to complete
      return Promise.all(promises);
    },
    onSuccess: async () => {
      // Invalidate queries to refresh property data
      await queryClient.invalidateQueries(
        propertiesRetrieveQueryOptions(property.uuid),
      );
    },
    onError: (error) => {
      console.error("Failed to update property:", error);
    },
  });
};

export { usePropertyUpdate };
