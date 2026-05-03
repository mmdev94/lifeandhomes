import React from "react";

import type { PropertiesRetrieve200 } from "@/gen";
import type { CustomUser } from "@/gen/types/CustomUser";
import type { MlsStatusEnum } from "@/gen/types/MlsStatusEnum";
import type { Property } from "@/gen/types/Property";
import type { PropertyCreateUpdate } from "@/gen/types/PropertyCreateUpdate";
import type { PropertySubTypeEnum } from "@/gen/types/PropertySubTypeEnum";
import type { PropertyTypeEnum } from "@/gen/types/PropertyTypeEnum";
import type { InputValue } from "@/types.ts";
import { z } from "zod";

/**
 * Property sections types
 */

// Property detail section constants - includes all possible sections
const PROPERTY_DETAIL_SECTIONS = [
  "basic-information",
  "property-details",
  "condo-details",
  "office-details",
  "commercial-details",
  "land-details",
  "construction-utilities",
  "features-amenities",
  "building-amenities",
] as const;

type PropertyDetailSection = (typeof PROPERTY_DETAIL_SECTIONS)[number];

// Search schema for property details - dynamic validation
const detailsSearchSchema = z.object({
  section: z
    .enum(PROPERTY_DETAIL_SECTIONS)
    .default(PROPERTY_DETAIL_SECTIONS[0]),
});

type DetailsSearch = z.infer<typeof detailsSearchSchema>;

interface PropertiesDetailProps {
  property: PropertiesRetrieve200;
}

/**
 * Table types
 */

interface PropertiesTableProps {
  properties: PropertiesTableItem[];
}

type PropertiesTableItem = {
  property: Property;
  type: PropertyTypeEnum;
  subType?: PropertySubTypeEnum;
  status: MlsStatusEnum;
  size: string;
  units?: string;
  financial: string;
  financialSub?: string;
  occupant: string;
  occupantSub?: string;
  listed: string;
  updated: string;
  source: CustomUser;
  lhid: string;
  badgeLabel?: string;
  badgeColor?:
  | "lime"
  | "emerald"
  | "sky"
  | "amber"
  | "zinc"
  | "red"
  | "blue"
  | "violet";
  label: string;
};

interface PropertiesFormProps {
  property: PropertiesRetrieve200;
  children: React.ReactElement<PropertySectionFormProps>;
  formId?: string;
}

interface PropertySectionFormProps {
  property: PropertiesRetrieve200;
  onSubmit: (data: PropertyFormPayloads) => void | Promise<void>;
  isLoading?: boolean;
  formId?: string;
}

// type PropertyToFormData<T, K extends keyof T> = Pick<T, K> & {
//   [P in K]: T[P] | InputValue;
// };

// type AllFieldsToFormData<T> = {
//   [K in keyof T]: T[K] | InputValue;
// };

// type PropertyFormData = Record<string, InputValue>;
type PropertyFormData = Partial<Property>;

type PropertyUpdatePayload = PropertyCreateUpdate;

interface PropertyFormPayloads {
  mainPayload: PropertyCreateUpdate;
  residentialPayload?: Record<string, unknown> | null;
  landPayload?: Record<string, unknown> | null;
  commercialPayload?: Record<string, unknown> | null;
  multiFamilyPayload?: Record<string, unknown> | null;
}

interface UsePropertyFormReturn {
  preparePayload: (
    formData: PropertyFormData,
    property: PropertiesRetrieve200,
  ) => PropertyFormPayloads;
  // extractDefaultValues: (
  //   property: PropertiesRetrieve200,
  //   fields: (keyof PropertyFormData)[],
  // ) => PropertyFormData;
}

export { detailsSearchSchema, PROPERTY_DETAIL_SECTIONS };

export type {
  PropertiesFormProps,
  PropertySectionFormProps,
  PropertyFormData,
  PropertyUpdatePayload,
  PropertyFormPayloads,
  UsePropertyFormReturn,
  PropertiesTableProps,
  PropertiesTableItem,
  PropertiesDetailProps,
  DetailsSearch,
  PropertyDetailSection,
  InputValue,
};
