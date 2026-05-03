import type { FormEvent } from "react";

import { createFormHook, createFormHookContexts } from "@tanstack/react-form";
import { P, match } from "ts-pattern";
import { z } from "zod";

import { usePropertyForm } from "@/components/features/properties/properties.hooks";
import type { PropertySectionFormProps } from "@/components/features/properties/properties.types";
import { Button } from "@/components/ui/button.tsx";
import { ErrorMessage, Field, Label } from "@/components/ui/fieldset.tsx";
import { Input } from "@/components/ui/input.tsx";

import { FormLayout } from "./form.layout";

const { fieldContext, formContext } = createFormHookContexts();

const { useAppForm } = createFormHook({
  fieldComponents: {
    Input,
  },
  formComponents: {
    Button,
  },
  fieldContext,
  formContext,
});

const PropertyDetailsForm = ({
  property,
  onSubmit,
  isLoading = false,
  formId,
}: PropertySectionFormProps) => {
  const { preparePayload } = usePropertyForm();

  const defaultValues = {
    bedrooms_total: property.bedrooms_total,
    bathrooms_total: property.bathrooms_total,
    year_built: property.year_built,
    living_area: property.living_area,
    lot_size_area: property.lot_size_area,
    garage_spaces: property.residential_details?.garage_spaces,
  };

  const form = useAppForm({
    defaultValues,
    onSubmit: async ({ value }) => {
      const payload = preparePayload(value, property);
      await onSubmit(payload);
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
        className="grid grid-cols-1 gap-8 sm:grid-cols-2"
        onSubmit={handleSubmit}
      >
        <Field>
          <form.Field
            name="bedrooms_total"
            validators={{
              onChange: z.coerce
                .number()
                .int()
                .min(0)
                .nullable()
                .optional()
                .transform((val) => (val === 0 ? null : val)),
            }}
          >
            {(field) => (
              <>
                <Label htmlFor={field.name}>Bedrooms</Label>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value?.toString() ?? ""}
                  type="number"
                  placeholder="0"
                  onChange={(e) =>
                    field.handleChange(
                      e.target.value ? Number(e.target.value) : null,
                    )
                  }
                  invalid={!field.state.meta.isValid}
                />
                {match(field.state.meta)
                  .with({ isValid: false, errors: P.select() }, (errors) => (
                    <ErrorMessage>{errors?.at(0)?.message}</ErrorMessage>
                  ))
                  .otherwise(() => null)}
              </>
            )}
          </form.Field>
        </Field>

        <Field>
          <form.Field
            name="bathrooms_total"
            validators={{
              onChange: z
                .string()
                .regex(/^-?\d{0,3}(?:\.\d{0,1})?$/, "Invalid format")
                .nullable()
                .optional()
                .transform((val) => (val === "" ? null : val)),
            }}
          >
            {(field) => (
              <>
                <Label htmlFor={field.name}>Bathrooms</Label>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value ?? ""}
                  type="text"
                  placeholder="2.5"
                  onChange={(e) => field.handleChange(e.target.value)}
                  invalid={!field.state.meta.isValid}
                />
                {match(field.state.meta)
                  .with({ isValid: false, errors: P.select() }, (errors) => (
                    <ErrorMessage>{errors?.at(0)?.message}</ErrorMessage>
                  ))
                  .otherwise(() => null)}
              </>
            )}
          </form.Field>
        </Field>

        <Field>
          <form.Field
            name="year_built"
            validators={{
              onChange: z.coerce
                .number()
                .int()
                .min(1800)
                .max(new Date().getFullYear() + 1)
                .nullable()
                .optional(),
            }}
          >
            {(field) => (
              <>
                <Label htmlFor={field.name}>Year Built</Label>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value?.toString() ?? ""}
                  type="number"
                  placeholder="2005"
                  onChange={(e) =>
                    field.handleChange(
                      e.target.value ? Number(e.target.value) : null,
                    )
                  }
                  invalid={!field.state.meta.isValid}
                />
                {match(field.state.meta)
                  .with({ isValid: false, errors: P.select() }, (errors) => (
                    <ErrorMessage>{errors?.at(0)?.message}</ErrorMessage>
                  ))
                  .otherwise(() => null)}
              </>
            )}
          </form.Field>
        </Field>

        <Field>
          <form.Field
            name="living_area"
            validators={{
              onChange: z.coerce
                .number()
                .int()
                .positive()
                .nullable()
                .optional(),
            }}
          >
            {(field) => (
              <>
                <Label htmlFor={field.name}>Square Feet</Label>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value?.toString() ?? ""}
                  type="number"
                  placeholder="0"
                  onChange={(e) =>
                    field.handleChange(
                      e.target.value ? Number(e.target.value) : null,
                    )
                  }
                  invalid={!field.state.meta.isValid}
                />
                {match(field.state.meta)
                  .with({ isValid: false, errors: P.select() }, (errors) => (
                    <ErrorMessage>{errors?.at(0)?.message}</ErrorMessage>
                  ))
                  .otherwise(() => null)}
              </>
            )}
          </form.Field>
        </Field>

        <Field>
          <form.Field
            name="lot_size_area"
            validators={{
              onChange: z
                .string()
                .regex(/^-?\d{0,11}(?:\.\d{0,4})?$/, "Invalid format")
                .nullable()
                .optional()
                .transform((val) => (val === "" ? null : val)),
            }}
          >
            {(field) => (
              <>
                <Label htmlFor={field.name}>Lot Size (sq ft)</Label>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value ?? ""}
                  type="text"
                  placeholder="7500"
                  onChange={(e) => field.handleChange(e.target.value)}
                  invalid={!field.state.meta.isValid}
                />
                {match(field.state.meta)
                  .with({ isValid: false, errors: P.select() }, (errors) => (
                    <ErrorMessage>{errors?.at(0)?.message}</ErrorMessage>
                  ))
                  .otherwise(() => null)}
              </>
            )}
          </form.Field>
        </Field>

        <Field>
          <form.Field
            name="garage_spaces"
            validators={{
              onChange: z
                .string()
                .regex(/^-?\d{0,2}(?:\.\d{0,1})?$/, "Invalid format")
                .nullable()
                .optional()
                .transform((val) => (val === "" ? null : val)),
            }}
          >
            {(field) => (
              <>
                <Label htmlFor={field.name}>Garage Spaces</Label>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value ?? ""}
                  type="text"
                  placeholder="2"
                  onChange={(e) => field.handleChange(e.target.value)}
                  invalid={!field.state.meta.isValid}
                />
                {match(field.state.meta)
                  .with({ isValid: false, errors: P.select() }, (errors) => (
                    <ErrorMessage>{errors?.at(0)?.message}</ErrorMessage>
                  ))
                  .otherwise(() => null)}
              </>
            )}
          </form.Field>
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

export { PropertyDetailsForm };
