import type { FormEvent } from "react";

import { createFormHook, createFormHookContexts } from "@tanstack/react-form";

import { usePropertyForm } from "@/components/features/properties/properties.hooks";
import type {
  PropertyFormData,
  PropertySectionFormProps,
} from "@/components/features/properties/properties.types";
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

const BasicInfoForm = ({
  property,
  onSubmit,
  isLoading = false,
  formId,
}: PropertySectionFormProps) => {
  const { preparePayload } = usePropertyForm();

  const form = useAppForm({
    defaultValues: {
      unparsed_address: property.unparsed_address || "",
      city: property.city || "",
      state_or_province: property.state_or_province || "",
      postal_code: property.postal_code || "",
      county_or_parish: property.county_or_parish || "",
      living_area: property.living_area?.toString() || "",
    },
    onSubmit: async ({ value }) => {
      // TODO)): FIX BEFORE NEXT PR
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-expect-error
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
        <div className="col-span-full">
          <Field>
            <form.Field
              name="unparsed_address"
              validators={{
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                onChange: ({ value }: any) => {
                  if (!value || value === "") return undefined;
                  if (value.length < 1) {
                    return "Address is required";
                  }
                  return undefined;
                },
              }}
            >
              {(field) => {
                return (
                  <>
                    <Label htmlFor={field.name}>Property Address</Label>
                    <Input
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      type="text"
                      onChange={(e) => field.handleChange(e.target.value)}
                      invalid={
                        field.state.meta.isDirty &&
                        field.state.meta.errors.length > 0
                      }
                    />
                    {field.state.meta.isDirty &&
                      field.state.meta.errors.length > 0 && (
                        <ErrorMessage>
                          {field.state.meta.errors[0]}
                        </ErrorMessage>
                      )}
                  </>
                );
              }}
            </form.Field>
          </Field>
        </div>

        <Field>
          <form.Field
            name="city"
            validators={{
              onChange: () => undefined,
            }}
          >
            {(field) => (
              <>
                <Label htmlFor={field.name}>City</Label>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  type="text"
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
            name="state_or_province"
            validators={{
              onChange: () => undefined,
            }}
          >
            {(field) => (
              <>
                <Label htmlFor={field.name}>State</Label>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  type="text"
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
            name="postal_code"
            validators={{
              onChange: () => undefined,
            }}
          >
            {(field) => (
              <>
                <Label htmlFor={field.name}>ZIP Code</Label>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  type="text"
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
            name="county_or_parish"
            validators={{
              onChange: () => undefined,
            }}
          >
            {(field) => (
              <>
                <Label htmlFor={field.name}>County</Label>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  type="text"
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
            name="living_area"
            validators={{
              onChange: () => undefined, // No validation - accept any value
            }}
          >
            {(field) => (
              <>
                <Label htmlFor={field.name}>Square Footage</Label>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  type="text"
                  placeholder="0"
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

export { BasicInfoForm };
