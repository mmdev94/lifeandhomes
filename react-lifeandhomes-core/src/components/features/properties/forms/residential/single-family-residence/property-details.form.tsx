import { PropertyDetailsForm } from "@/components/features/properties/forms/property-details.form";
import type { PropertySectionFormProps } from "@/components/features/properties/properties.types";

const SingleFamilyPropertyDetailsForm = ({
  property,
  onSubmit,
  isLoading,
  formId,
}: PropertySectionFormProps) => {
  return (
    <PropertyDetailsForm
      property={property}
      onSubmit={onSubmit}
      isLoading={isLoading}
      formId={formId}
    />
  );
};

export { SingleFamilyPropertyDetailsForm };
