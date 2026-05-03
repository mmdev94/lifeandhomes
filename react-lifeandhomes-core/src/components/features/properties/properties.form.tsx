import React from "react";
import toast from "react-hot-toast";

import { usePropertyUpdate } from "@/components/features/properties/properties.hooks.ts";
import type {
  PropertiesFormProps,
  PropertyFormPayloads,
} from "@/components/features/properties/properties.types";

function PropertiesForm({ property, children, formId }: PropertiesFormProps) {
  const propertyUpdate = usePropertyUpdate(property);

  const handleSubmit = async (payloads: PropertyFormPayloads) => {
    const toastId = toast.loading("Updating property...");
    try {
      await propertyUpdate.mutateAsync(payloads);
      toast.success("Property updated successfully", {
        id: toastId,
      });
    } catch (error) {
      console.error("Error updating property:", error);
      toast.error("Failed to update property", {
        id: toastId,
      });
    }
  };

  return (
    <div className="space-y-4">
      {React.cloneElement(children, {
        property,
        onSubmit: handleSubmit,
        isLoading: propertyUpdate.isPending,
        formId,
      })}
    </div>
  );
}

export { PropertiesForm };
