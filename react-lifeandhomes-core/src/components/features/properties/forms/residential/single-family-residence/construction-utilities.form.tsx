import type { FormEvent } from "react";

import { createFormHook, createFormHookContexts } from "@tanstack/react-form";

import { FormLayout } from "@/components/features/properties/forms/form.layout";
import { usePropertyForm } from "@/components/features/properties/properties.hooks";
import type {
  PropertyFormData,
  PropertySectionFormProps,
} from "@/components/features/properties/properties.types";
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

const ConstructionUtilitiesForm = ({
  property,
  onSubmit,
  isLoading = false,
  formId,
}: PropertySectionFormProps) => {
  const { preparePayload } = usePropertyForm();

  const form = useAppForm({
    defaultValues: {
      roof: property.residential_details?.roof || "",
      foundation_type: property.residential_details?.foundation_type || "",
      heating: property.residential_details?.heating || "",
      cooling: property.residential_details?.cooling || "",
      water_source: property.residential_details?.water_source || "",
      sewer: property.residential_details?.sewer || "",
      electric_service: property.residential_details?.electric_service || "",
    },
    onSubmit: async ({ value }) => {
      const payload = preparePayload(value as PropertyFormData, property);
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
            name="roof"
            validators={{
              onChange: () => undefined,
            }}
          >
            {(field) => (
              <>
                <Label htmlFor={field.name}>Roof Type</Label>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  type="text"
                  placeholder="e.g., Shingle, Tile, Metal"
                  onChange={(e) => field.handleChange(e.target.value)}
                  invalid={
                    field.state.meta.isDirty &&
                    field.state.meta.errors.length > 0
                  }
                />
                {field.state.meta.isDirty &&
                  field.state.meta.errors.length > 0 && (
                    <ErrorMessage>{field.state.meta.errors?.[0]}</ErrorMessage>
                  )}
              </>
            )}
          </form.Field>
        </Field>

        <Field>
          <form.Field
            name="foundation_type"
            validators={{
              onChange: () => undefined,
            }}
          >
            {(field) => (
              <>
                <Label htmlFor={field.name}>Foundation Type</Label>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  type="text"
                  placeholder="e.g., Slab, Crawl Space, Basement"
                  onChange={(e) => field.handleChange(e.target.value)}
                  invalid={
                    field.state.meta.isDirty &&
                    field.state.meta.errors.length > 0
                  }
                />
                {field.state.meta.isDirty &&
                  field.state.meta.errors.length > 0 && (
                    <ErrorMessage>{field.state.meta.errors?.[0]}</ErrorMessage>
                  )}
              </>
            )}
          </form.Field>
        </Field>

        <Field>
          <form.Field
            name="heating"
            validators={{
              onChange: () => undefined,
            }}
          >
            {(field) => (
              <>
                <Label htmlFor={field.name}>Heating Type</Label>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  type="text"
                  placeholder="e.g., Gas, Electric, Oil"
                  onChange={(e) => field.handleChange(e.target.value)}
                  invalid={
                    field.state.meta.isDirty &&
                    field.state.meta.errors.length > 0
                  }
                />
                {field.state.meta.isDirty &&
                  field.state.meta.errors.length > 0 && (
                    <ErrorMessage>{field.state.meta.errors?.[0]}</ErrorMessage>
                  )}
              </>
            )}
          </form.Field>
        </Field>

        <Field>
          <form.Field
            name="cooling"
            validators={{
              onChange: () => undefined,
            }}
          >
            {(field) => (
              <>
                <Label htmlFor={field.name}>Cooling Type</Label>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  type="text"
                  placeholder="e.g., Central Air, Window Units"
                  onChange={(e) => field.handleChange(e.target.value)}
                  invalid={
                    field.state.meta.isDirty &&
                    field.state.meta.errors.length > 0
                  }
                />
                {field.state.meta.isDirty &&
                  field.state.meta.errors.length > 0 && (
                    <ErrorMessage>{field.state.meta.errors?.[0]}</ErrorMessage>
                  )}
              </>
            )}
          </form.Field>
        </Field>

        <Field>
          <form.Field
            name="water_source"
            validators={{
              onChange: () => undefined,
            }}
          >
            {(field) => (
              <>
                <Label htmlFor={field.name}>Water Source</Label>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  type="text"
                  placeholder="e.g., City Water, Well"
                  onChange={(e) => field.handleChange(e.target.value)}
                  invalid={
                    field.state.meta.isDirty &&
                    field.state.meta.errors.length > 0
                  }
                />
                {field.state.meta.isDirty &&
                  field.state.meta.errors.length > 0 && (
                    <ErrorMessage>{field.state.meta.errors?.[0]}</ErrorMessage>
                  )}
              </>
            )}
          </form.Field>
        </Field>

        <Field>
          <form.Field
            name="sewer"
            validators={{
              onChange: () => undefined,
            }}
          >
            {(field) => (
              <>
                <Label htmlFor={field.name}>Sewer Type</Label>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  type="text"
                  placeholder="e.g., City Sewer, Septic"
                  onChange={(e) => field.handleChange(e.target.value)}
                  invalid={
                    field.state.meta.isDirty &&
                    field.state.meta.errors.length > 0
                  }
                />
                {field.state.meta.isDirty &&
                  field.state.meta.errors.length > 0 && (
                    <ErrorMessage>{field.state.meta.errors?.[0]}</ErrorMessage>
                  )}
              </>
            )}
          </form.Field>
        </Field>

        <Field>
          <form.Field
            name="electric_service"
            validators={{
              onChange: () => undefined,
            }}
          >
            {(field) => (
              <>
                <Label htmlFor={field.name}>Electric Service</Label>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  type="text"
                  placeholder="e.g., 100 Amp, 200 Amp"
                  onChange={(e) => field.handleChange(e.target.value)}
                  invalid={
                    field.state.meta.isDirty &&
                    field.state.meta.errors.length > 0
                  }
                />
                {field.state.meta.isDirty &&
                  field.state.meta.errors.length > 0 && (
                    <ErrorMessage>{field.state.meta.errors?.[0]}</ErrorMessage>
                  )}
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

export { ConstructionUtilitiesForm };
