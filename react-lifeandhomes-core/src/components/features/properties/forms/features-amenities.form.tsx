import type { FormEvent } from "react";

import { createFormHook, createFormHookContexts } from "@tanstack/react-form";
import { P, match } from "ts-pattern";
import { z } from "zod";

import { usePropertyForm } from "@/components/features/properties/properties.hooks";
import type { PropertySectionFormProps } from "@/components/features/properties/properties.types";
import { Button } from "@/components/ui/button.tsx";
import { Checkbox, CheckboxField } from "@/components/ui/checkbox.tsx";
import { ErrorMessage, Label } from "@/components/ui/fieldset.tsx";

import { FormLayout } from "./form.layout";

const { fieldContext, formContext } = createFormHookContexts();

const { useAppForm } = createFormHook({
  fieldComponents: {
    Checkbox,
  },
  formComponents: {
    Button,
  },
  fieldContext,
  formContext,
});

const FeaturesAmenitiesForm = ({
  property,
  onSubmit,
  isLoading = false,
  formId,
}: PropertySectionFormProps) => {
  const { preparePayload } = usePropertyForm();

  const defaultValues = {
    pool: property.residential_details?.pool,
    spa_hot_tub: property.residential_details?.spa_hot_tub,
    fireplace: property.residential_details?.fireplace,
    solar_panels: property.residential_details?.solar_panels,
    security_system: property.residential_details?.security_system,
    smart_home: property.residential_details?.smart_home,
    wine_cellar: property.residential_details?.wine_cellar,
    home_theater: property.residential_details?.home_theater,
    guest_house: property.residential_details?.guest_house,
    workshop: property.residential_details?.workshop,
    rv_parking: property.residential_details?.rv_parking,
    waterfront: property.residential_details?.waterfront,
    gated_community: property.gated_community,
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
        className="w-full"
        onSubmit={handleSubmit}
      >
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3">
          <form.Field
            name="pool"
            validators={{
              onChange: z.boolean().optional(),
            }}
          >
            {(field) => (
              <CheckboxField>
                <Checkbox
                  id={field.name}
                  name={field.name}
                  checked={field.state.value ?? false}
                  onChange={(checked) => field.handleChange(checked)}
                />
                <Label htmlFor={field.name}>Pool</Label>
                {match(field.state.meta)
                  .with({ isValid: false, errors: P.select() }, (errors) => (
                    <ErrorMessage>{errors?.at(0)?.message}</ErrorMessage>
                  ))
                  .otherwise(() => null)}
              </CheckboxField>
            )}
          </form.Field>

          <form.Field
            name="spa_hot_tub"
            validators={{
              onChange: z.boolean().optional(),
            }}
          >
            {(field) => (
              <CheckboxField>
                <Checkbox
                  id={field.name}
                  name={field.name}
                  checked={field.state.value ?? false}
                  onChange={(checked) => field.handleChange(checked)}
                />
                <Label htmlFor={field.name}>Spa/Hot Tub</Label>
                {match(field.state.meta)
                  .with({ isValid: false, errors: P.select() }, (errors) => (
                    <ErrorMessage>{errors?.at(0)?.message}</ErrorMessage>
                  ))
                  .otherwise(() => null)}
              </CheckboxField>
            )}
          </form.Field>

          <form.Field
            name="fireplace"
            validators={{
              onChange: z.boolean().optional(),
            }}
          >
            {(field) => (
              <CheckboxField>
                <Checkbox
                  id={field.name}
                  name={field.name}
                  checked={field.state.value ?? false}
                  onChange={(checked) => field.handleChange(checked)}
                />
                <Label htmlFor={field.name}>Fireplace</Label>
                {match(field.state.meta)
                  .with({ isValid: false, errors: P.select() }, (errors) => (
                    <ErrorMessage>{errors?.at(0)?.message}</ErrorMessage>
                  ))
                  .otherwise(() => null)}
              </CheckboxField>
            )}
          </form.Field>

          <form.Field
            name="solar_panels"
            validators={{
              onChange: z.boolean().optional(),
            }}
          >
            {(field) => (
              <CheckboxField>
                <Checkbox
                  id={field.name}
                  name={field.name}
                  checked={field.state.value ?? false}
                  onChange={(checked) => field.handleChange(checked)}
                />
                <Label htmlFor={field.name}>Solar Panels</Label>
                {match(field.state.meta)
                  .with({ isValid: false, errors: P.select() }, (errors) => (
                    <ErrorMessage>{errors?.at(0)?.message}</ErrorMessage>
                  ))
                  .otherwise(() => null)}
              </CheckboxField>
            )}
          </form.Field>

          <form.Field
            name="security_system"
            validators={{
              onChange: z.boolean().optional(),
            }}
          >
            {(field) => (
              <CheckboxField>
                <Checkbox
                  id={field.name}
                  name={field.name}
                  checked={field.state.value ?? false}
                  onChange={(checked) => field.handleChange(checked)}
                />
                <Label htmlFor={field.name}>Security System</Label>
                {match(field.state.meta)
                  .with({ isValid: false, errors: P.select() }, (errors) => (
                    <ErrorMessage>{errors?.at(0)?.message}</ErrorMessage>
                  ))
                  .otherwise(() => null)}
              </CheckboxField>
            )}
          </form.Field>

          <form.Field
            name="smart_home"
            validators={{
              onChange: z.boolean().optional(),
            }}
          >
            {(field) => (
              <CheckboxField>
                <Checkbox
                  id={field.name}
                  name={field.name}
                  checked={field.state.value ?? false}
                  onChange={(checked) => field.handleChange(checked)}
                />
                <Label htmlFor={field.name}>Smart Home Features</Label>
                {match(field.state.meta)
                  .with({ isValid: false, errors: P.select() }, (errors) => (
                    <ErrorMessage>{errors?.at(0)?.message}</ErrorMessage>
                  ))
                  .otherwise(() => null)}
              </CheckboxField>
            )}
          </form.Field>

          <form.Field
            name="wine_cellar"
            validators={{
              onChange: z.boolean().optional(),
            }}
          >
            {(field) => (
              <CheckboxField>
                <Checkbox
                  id={field.name}
                  name={field.name}
                  checked={field.state.value ?? false}
                  onChange={(checked) => field.handleChange(checked)}
                />
                <Label htmlFor={field.name}>Wine Cellar</Label>
                {match(field.state.meta)
                  .with({ isValid: false, errors: P.select() }, (errors) => (
                    <ErrorMessage>{errors?.at(0)?.message}</ErrorMessage>
                  ))
                  .otherwise(() => null)}
              </CheckboxField>
            )}
          </form.Field>

          <form.Field
            name="home_theater"
            validators={{
              onChange: z.boolean().optional(),
            }}
          >
            {(field) => (
              <CheckboxField>
                <Checkbox
                  id={field.name}
                  name={field.name}
                  checked={field.state.value ?? false}
                  onChange={(checked) => field.handleChange(checked)}
                />
                <Label htmlFor={field.name}>Home Theater</Label>
                {match(field.state.meta)
                  .with({ isValid: false, errors: P.select() }, (errors) => (
                    <ErrorMessage>{errors?.at(0)?.message}</ErrorMessage>
                  ))
                  .otherwise(() => null)}
              </CheckboxField>
            )}
          </form.Field>

          <form.Field
            name="guest_house"
            validators={{
              onChange: z.boolean().optional(),
            }}
          >
            {(field) => (
              <CheckboxField>
                <Checkbox
                  id={field.name}
                  name={field.name}
                  checked={field.state.value ?? false}
                  onChange={(checked) => field.handleChange(checked)}
                />
                <Label htmlFor={field.name}>Guest House</Label>
                {match(field.state.meta)
                  .with({ isValid: false, errors: P.select() }, (errors) => (
                    <ErrorMessage>{errors?.at(0)?.message}</ErrorMessage>
                  ))
                  .otherwise(() => null)}
              </CheckboxField>
            )}
          </form.Field>

          <form.Field
            name="workshop"
            validators={{
              onChange: z.boolean().optional(),
            }}
          >
            {(field) => (
              <CheckboxField>
                <Checkbox
                  id={field.name}
                  name={field.name}
                  checked={field.state.value ?? false}
                  onChange={(checked) => field.handleChange(checked)}
                />
                <Label htmlFor={field.name}>Workshop</Label>
                {match(field.state.meta)
                  .with({ isValid: false, errors: P.select() }, (errors) => (
                    <ErrorMessage>{errors?.at(0)?.message}</ErrorMessage>
                  ))
                  .otherwise(() => null)}
              </CheckboxField>
            )}
          </form.Field>

          <form.Field
            name="rv_parking"
            validators={{
              onChange: z.boolean().optional(),
            }}
          >
            {(field) => (
              <CheckboxField>
                <Checkbox
                  id={field.name}
                  name={field.name}
                  checked={field.state.value ?? false}
                  onChange={(checked) => field.handleChange(checked)}
                />
                <Label htmlFor={field.name}>RV Parking</Label>
                {match(field.state.meta)
                  .with({ isValid: false, errors: P.select() }, (errors) => (
                    <ErrorMessage>{errors?.at(0)?.message}</ErrorMessage>
                  ))
                  .otherwise(() => null)}
              </CheckboxField>
            )}
          </form.Field>

          <form.Field
            name="waterfront"
            validators={{
              onChange: z.boolean().optional(),
            }}
          >
            {(field) => (
              <CheckboxField>
                <Checkbox
                  id={field.name}
                  name={field.name}
                  checked={field.state.value ?? false}
                  onChange={(checked) => field.handleChange(checked)}
                />
                <Label htmlFor={field.name}>Waterfront</Label>
                {match(field.state.meta)
                  .with({ isValid: false, errors: P.select() }, (errors) => (
                    <ErrorMessage>{errors?.at(0)?.message}</ErrorMessage>
                  ))
                  .otherwise(() => null)}
              </CheckboxField>
            )}
          </form.Field>

          <form.Field
            name="gated_community"
            validators={{
              onChange: z.boolean().optional(),
            }}
          >
            {(field) => (
              <CheckboxField>
                <Checkbox
                  id={field.name}
                  name={field.name}
                  checked={field.state.value ?? false}
                  onChange={(checked) => field.handleChange(checked)}
                />
                <Label htmlFor={field.name}>Gated Community</Label>
                {match(field.state.meta)
                  .with({ isValid: false, errors: P.select() }, (errors) => (
                    <ErrorMessage>{errors?.at(0)?.message}</ErrorMessage>
                  ))
                  .otherwise(() => null)}
              </CheckboxField>
            )}
          </form.Field>
        </div>

        <div className="mt-8">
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

export { FeaturesAmenitiesForm };
