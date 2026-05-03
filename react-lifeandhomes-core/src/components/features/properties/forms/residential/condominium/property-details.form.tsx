import type { FormEvent } from "react";

import { createFormHook, createFormHookContexts } from "@tanstack/react-form";
import { P, match } from "ts-pattern";
import { z } from "zod";

import { FormLayout } from "@/components/features/properties/forms/form.layout";
import { usePropertyForm } from "@/components/features/properties/properties.hooks.ts";
import type { PropertySectionFormProps } from "@/components/features/properties/properties.types";
import { Button } from "@/components/ui/button.tsx";
import { ErrorMessage, Field, Label } from "@/components/ui/fieldset.tsx";
import { Input } from "@/components/ui/input.tsx";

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

const CondoPropertyDetailsForm = ({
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
    floor_number: property.residential_details?.floor_number,
    parking_spaces: property.parking_spaces,
    hoa_fee: property.hoa_fee,
  };

  const form = useAppForm({
    defaultValues,
    onSubmit: async ({ value }) => {
      const payload = preparePayload(value, property);
      await onSubmit(payload);
    },
  });

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.stopPropagation();
    await form.handleSubmit();
  };

  const maxYear = new Date().getFullYear() + 1;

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
              onChange: z.coerce.number().optional(),
            }}
          >
            {(field) => (
              <>
                <Label htmlFor={field.name}>Bedrooms</Label>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value ?? ""}
                  type="number"
                  placeholder="0"
                  onChange={(e) =>
                    field.handleChange(
                      // Inputs pass string values, so we need to convert it
                      Number(e.target.value),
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
                .transform((val) => parseFloat(val))
                .pipe(z.number().min(0).max(10))
                .optional(),
            }}
          >
            {(field) => (
              <>
                <Label htmlFor={field.name}>Bathrooms</Label>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value ?? ""}
                  type="number"
                  step="0.5"
                  min="0"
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
                .max(maxYear)
                .optional(),
            }}
          >
            {(field) => (
              <>
                <Label htmlFor={field.name}>Year Built</Label>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value ?? ""}
                  type="number"
                  placeholder="2005"
                  onChange={(e) =>
                    field.handleChange(
                      // Inputs pass string values, so we need to convert it
                      Number(e.target.value),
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
              onChange: z.coerce.number().positive().optional(),
            }}
          >
            {(field) => (
              <>
                <Label htmlFor={field.name}>Square Feet</Label>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value ?? ""}
                  type="text"
                  placeholder="0"
                  onChange={(e) =>
                    field.handleChange(
                      // Inputs pass string values, so we need to convert it
                      Number(e.target.value),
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
            name="floor_number"
            validators={{
              onChange: z.coerce.number().int().positive().optional(),
            }}
          >
            {(field) => (
              <>
                <Label htmlFor={field.name}>Floor Number</Label>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value ?? ""}
                  type="text"
                  placeholder="15"
                  onChange={(e) =>
                    field.handleChange(
                      // Inputs pass string values, so we need to convert it
                      Number(e.target.value),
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
            name="parking_spaces"
            validators={{
              onChange: z.coerce.number().int().min(0).optional(),
            }}
          >
            {(field) => (
              <>
                <Label htmlFor={field.name}>Parking Spaces</Label>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value ?? ""}
                  type="text"
                  placeholder="2"
                  onChange={(e) =>
                    field.handleChange(
                      // Inputs pass string values, so we need to convert it
                      Number(e.target.value),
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
            name="hoa_fee"
            validators={{
              onChange: z.coerce.string().optional(),
            }}
          >
            {(field) => (
              <>
                <Label htmlFor={field.name}>HOA Fee (monthly)</Label>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value ?? ""}
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="350.00"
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

export { CondoPropertyDetailsForm };
