import type { FormEvent } from "react";

import { createFormHook, createFormHookContexts } from "@tanstack/react-form";

import { FormLayout } from "@/components/features/properties/forms/form.layout";
import type { PropertySectionFormProps } from "@/components/features/properties/properties.types";
import { Button } from "@/components/ui/button.tsx";
import { Field, Label } from "@/components/ui/fieldset.tsx";

const { fieldContext, formContext } = createFormHookContexts();

const { useAppForm } = createFormHook({
  fieldComponents: {},
  formComponents: {
    Button,
  },
  fieldContext,
  formContext,
});

const MultiFamilyPropertyDetailsForm = ({
  onSubmit,
  isLoading = false,
  formId,
}: PropertySectionFormProps) => {
  const form = useAppForm({
    defaultValues: {},
    onSubmit: async () => {
      // Multi-family details not supported by backend
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      await onSubmit({} as any);
    },
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.stopPropagation();
    form.handleSubmit();
  };

  return (
    <FormLayout>
      <form
        id={formId}
        action="#"
        method="POST"
        className="grid grid-cols-1 gap-8"
        onSubmit={handleSubmit}
      >
        <Field>
          <Label>Multi-Family Details</Label>
          <p className="text-sm text-gray-500">
            Multi-family property details are not currently supported by the
            backend. Please contact support if you need to update these details.
          </p>
        </Field>

        <div className="col-span-full">
          <form.Subscribe
            selector={(state) => [state.canSubmit, state.isSubmitting]}
            children={([canSubmit, isSubmitting]) => (
              <Button
                type="submit"
                disabled={!canSubmit || isSubmitting || isLoading}
              >
                {isSubmitting || isLoading ? "Saving..." : "Save Changes"}
              </Button>
            )}
          />
        </div>
      </form>
    </FormLayout>
  );
};

export { MultiFamilyPropertyDetailsForm };
