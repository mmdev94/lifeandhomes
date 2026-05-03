import type { PropertiesRetrieve200 } from "@/gen/types/PropertiesRetrieve";
import { propertySubTypeEnumEnum } from "@/gen/types/PropertySubTypeEnum";
import { propertyTypeEnumEnum } from "@/gen/types/PropertyTypeEnum";
import { P, match } from "ts-pattern";

import type { PropertyDetailSection } from "@/components/features/properties/properties.types.ts";

import { PropertiesForm } from "../properties.form.tsx";
import { BasicInfoForm } from "./basic-info.form";
// Commercial forms
import { OfficePropertyDetailsForm } from "./commercial/office";
import { FeaturesAmenitiesForm } from "./features-amenities.form";
// Land forms
import { LandPropertyDetailsForm } from "./land";
// Multi-family forms
import {
  MultiFamilyAmenitiesForm,
  MultiFamilyPropertyDetailsForm,
} from "./multi-family";
import { PropertyDetailsForm } from "./property-details.form";
import {
  BuildingAmenitiesForm,
  CondoPropertyDetailsForm,
} from "./residential/condominium";
// Residential forms
import {
  ConstructionUtilitiesForm,
  SingleFamilyPropertyDetailsForm,
} from "./residential/single-family-residence";

export interface PropertyFormSection {
  id: PropertyDetailSection;
  title: string;
  component: React.ReactNode;
}

export function getPropertyForms(
  property: PropertiesRetrieve200,
): PropertyFormSection[] {
  const baseInfoForm: PropertyFormSection = {
    id: "basic-information",
    title: "Basic Information",
    component: (
      <PropertiesForm property={property}>
        <BasicInfoForm property={property} onSubmit={() => {}} />
      </PropertiesForm>
    ),
  };

  return match(property)
    .with(
      {
        property_type: propertyTypeEnumEnum.Residential,
        property_sub_type: propertySubTypeEnumEnum.SingleFamilyResidence,
      },
      () => [
        baseInfoForm,
        {
          id: "property-details" as const,
          title: "Property Details",
          component: (
            <PropertiesForm property={property}>
              <SingleFamilyPropertyDetailsForm
                property={property}
                onSubmit={() => {}}
              />
            </PropertiesForm>
          ),
        },
        {
          id: "construction-utilities" as const,
          title: "Construction & Utilities",
          component: (
            <PropertiesForm property={property}>
              <ConstructionUtilitiesForm
                property={property}
                onSubmit={() => {}}
              />
            </PropertiesForm>
          ),
        },
        {
          id: "features-amenities" as const,
          title: "Features & Amenities",
          component: (
            <PropertiesForm property={property}>
              <FeaturesAmenitiesForm property={property} onSubmit={() => {}} />
            </PropertiesForm>
          ),
        },
      ],
    )
    .with(
      {
        property_type: propertyTypeEnumEnum.Residential,
        property_sub_type: propertySubTypeEnumEnum.Condominium,
      },
      () => [
        baseInfoForm,
        {
          id: "condo-details" as const,
          title: "Condominium Details",
          component: (
            <PropertiesForm property={property}>
              <CondoPropertyDetailsForm
                property={property}
                onSubmit={() => {}}
              />
            </PropertiesForm>
          ),
        },
        {
          id: "building-amenities" as const,
          title: "Building Amenities",
          component: (
            <PropertiesForm property={property}>
              <BuildingAmenitiesForm property={property} onSubmit={() => {}} />
            </PropertiesForm>
          ),
        },
      ],
    )
    .with(
      {
        property_type: propertyTypeEnumEnum.Residential,
        property_sub_type: propertySubTypeEnumEnum.Townhouse,
      },
      () => [
        baseInfoForm,
        {
          id: "property-details" as const,
          title: "Townhouse Details",
          component: (
            <PropertiesForm property={property}>
              <SingleFamilyPropertyDetailsForm
                property={property}
                onSubmit={() => {}}
              />
            </PropertiesForm>
          ),
        },
        {
          id: "features-amenities" as const,
          title: "Features & Amenities",
          component: (
            <PropertiesForm property={property}>
              <FeaturesAmenitiesForm property={property} onSubmit={() => {}} />
            </PropertiesForm>
          ),
        },
      ],
    )
    .with(
      {
        property_type: propertyTypeEnumEnum.Residential,
      },
      () => [
        baseInfoForm,
        {
          id: "property-details" as const,
          title: "Property Details",
          component: (
            <PropertiesForm property={property}>
              <PropertyDetailsForm property={property} onSubmit={() => {}} />
            </PropertiesForm>
          ),
        },
        {
          id: "features-amenities" as const,
          title: "Features & Amenities",
          component: (
            <PropertiesForm property={property}>
              <FeaturesAmenitiesForm property={property} onSubmit={() => {}} />
            </PropertiesForm>
          ),
        },
      ],
    )
    .with(
      {
        property_type: propertyTypeEnumEnum.MultiFamily,
      },
      () => [
        baseInfoForm,
        {
          id: "property-details" as const,
          title: "Multi-Family Details",
          component: (
            <PropertiesForm property={property}>
              <MultiFamilyPropertyDetailsForm
                property={property}
                onSubmit={() => {}}
              />
            </PropertiesForm>
          ),
        },
        {
          id: "building-amenities" as const,
          title: "Building Amenities",
          component: (
            <PropertiesForm property={property}>
              <MultiFamilyAmenitiesForm
                property={property}
                onSubmit={() => {}}
              />
            </PropertiesForm>
          ),
        },
      ],
    )
    .with(
      {
        property_type: P.union(
          propertyTypeEnumEnum.CommercialSale,
          propertyTypeEnumEnum.CommercialLease,
        ),
        property_sub_type: propertySubTypeEnumEnum.Office,
      },
      () => [
        baseInfoForm,
        {
          id: "office-details" as const,
          title: "Office Details",
          component: (
            <PropertiesForm property={property}>
              <OfficePropertyDetailsForm
                property={property}
                onSubmit={() => {}}
              />
            </PropertiesForm>
          ),
        },
      ],
    )
    .with(
      {
        property_type: P.union(
          propertyTypeEnumEnum.CommercialSale,
          propertyTypeEnumEnum.CommercialLease,
        ),
        property_sub_type: P.union(
          propertySubTypeEnumEnum.Retail,
          propertySubTypeEnumEnum.Warehouse,
        ),
      },
      () => [
        baseInfoForm,
        {
          id: "commercial-details" as const,
          title: "Commercial Details",
          component: (
            <PropertiesForm property={property}>
              <OfficePropertyDetailsForm
                property={property}
                onSubmit={() => {}}
              />
            </PropertiesForm>
          ),
        },
      ],
    )
    .with(
      {
        property_type: P.union(
          propertyTypeEnumEnum.CommercialSale,
          propertyTypeEnumEnum.CommercialLease,
        ),
      },
      () => [
        baseInfoForm,
        {
          id: "commercial-details" as const,
          title: "Commercial Details",
          component: (
            <PropertiesForm property={property}>
              <OfficePropertyDetailsForm
                property={property}
                onSubmit={() => {}}
              />
            </PropertiesForm>
          ),
        },
      ],
    )
    .with(
      {
        property_type: propertyTypeEnumEnum.Land,
      },
      () => [
        baseInfoForm,
        {
          id: "land-details" as const,
          title: "Land Details",
          component: (
            <PropertiesForm property={property}>
              <LandPropertyDetailsForm
                property={property}
                onSubmit={() => {}}
              />
            </PropertiesForm>
          ),
        },
      ],
    )
    .otherwise(() => [
      baseInfoForm,
      {
        id: "property-details" as const,
        title: "Property Details",
        component: (
          <PropertiesForm property={property}>
            <PropertyDetailsForm property={property} onSubmit={() => {}} />
          </PropertiesForm>
        ),
      },
      {
        id: "features-amenities" as const,
        title: "Features & Amenities",
        component: (
          <PropertiesForm property={property}>
            <FeaturesAmenitiesForm property={property} onSubmit={() => {}} />
          </PropertiesForm>
        ),
      },
    ]);
}
