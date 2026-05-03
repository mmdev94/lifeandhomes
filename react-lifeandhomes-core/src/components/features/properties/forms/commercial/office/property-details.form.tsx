import type { FormEvent } from "react";

import { createFormHook, createFormHookContexts } from "@tanstack/react-form";

import { FormLayout } from "@/components/features/properties/forms/form.layout";
import { usePropertyForm } from "@/components/features/properties/properties.hooks";
import type {
  PropertyFormData,
  PropertySectionFormProps,
} from "@/components/features/properties/properties.types";
import { Button } from "@/components/ui/button.tsx";
import { Checkbox, CheckboxField } from "@/components/ui/checkbox.tsx";
import { ErrorMessage, Field, Label } from "@/components/ui/fieldset.tsx";
import { Input } from "@/components/ui/input.tsx";
import { Select } from "@/components/ui/select.tsx";

const { fieldContext, formContext } = createFormHookContexts();

const { useAppForm } = createFormHook({
  fieldComponents: {
    Input,
    Select,
    Checkbox,
  },
  formComponents: {
    Button,
  },
  fieldContext,
  formContext,
});

const OfficePropertyDetailsForm = ({
  property,
  onSubmit,
  isLoading = false,
  formId,
}: PropertySectionFormProps) => {
  const { preparePayload } = usePropertyForm();

  const form = useAppForm({
    defaultValues: {
      building_size_sqft:
        property.commercial_details?.building_size_sqft?.toString() || "",
      office_area: property.commercial_details?.office_area?.toString() || "",
      number_of_floors:
        property.commercial_details?.number_of_floors?.toString() || "",
      parking_spaces_total:
        property.commercial_details?.parking_spaces_total?.toString() || "",
      parking_ratio: property.commercial_details?.parking_ratio || "",
      elevator_yn: property.elevator_yn || false,
      class_of_space: property.commercial_details?.class_of_space || "",
      loading_dock: property.commercial_details?.loading_dock || false,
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
            name="building_size_sqft"
            validators={{
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              onChange: ({ value }: any) => {
                // Only validate if field has been changed and has a value
                if (!value || value === "") return undefined;

                if (!/^\d+$/.test(value)) {
                  return "Must be a whole number";
                }
                return undefined;
              },
            }}
          >
            {(field) => (
              <>
                <Label htmlFor={field.name}>Building Size (sq ft)</Label>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  type="text"
                  placeholder="50000"
                  onChange={(e) => field.handleChange(e.target.value)}
                  invalid={
                    field.state.meta.isDirty &&
                    field.state.meta.errors.length > 0
                  }
                />
                {field.state.meta.isDirty &&
                  field.state.meta.errors.length > 0 && (
                    <ErrorMessage>{field.state.meta.errors[0]}</ErrorMessage>
                  )}
              </>
            )}
          </form.Field>
        </Field>

        <Field>
          <form.Field
            name="office_area"
            validators={{
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              onChange: ({ value }: any) => {
                // Only validate if field has been changed and has a value
                if (!value || value === "") return undefined;

                if (!/^\d*$/.test(value)) {
                  return "Must be a whole number";
                }
                return undefined;
              },
            }}
          >
            {(field) => (
              <>
                <Label htmlFor={field.name}>Office Area (sq ft)</Label>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  type="text"
                  placeholder="25000"
                  onChange={(e) => field.handleChange(e.target.value)}
                  invalid={
                    field.state.meta.isDirty &&
                    field.state.meta.errors.length > 0
                  }
                />
                {field.state.meta.isDirty &&
                  field.state.meta.errors.length > 0 && (
                    <ErrorMessage>{field.state.meta.errors[0]}</ErrorMessage>
                  )}
              </>
            )}
          </form.Field>
        </Field>

        <Field>
          <form.Field
            name="number_of_floors"
            validators={{
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              onChange: ({ value }: any) => {
                // Only validate if field has been changed and has a value
                if (!value || value === "") return undefined;

                if (!/^\d*$/.test(value)) {
                  return "Must be a whole number";
                }
                return undefined;
              },
            }}
          >
            {(field) => (
              <>
                <Label htmlFor={field.name}>Number of Floors</Label>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  type="text"
                  placeholder="5"
                  onChange={(e) => field.handleChange(e.target.value)}
                  invalid={
                    field.state.meta.isDirty &&
                    field.state.meta.errors.length > 0
                  }
                />
                {field.state.meta.isDirty &&
                  field.state.meta.errors.length > 0 && (
                    <ErrorMessage>{field.state.meta.errors[0]}</ErrorMessage>
                  )}
              </>
            )}
          </form.Field>
        </Field>

        <Field>
          <form.Field
            name="parking_spaces_total"
            validators={{
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              onChange: ({ value }: any) => {
                // Only validate if field has been changed and has a value
                if (!value || value === "") return undefined;

                if (!/^\d*$/.test(value)) {
                  return "Must be a whole number";
                }
                return undefined;
              },
            }}
          >
            {(field) => (
              <>
                <Label htmlFor={field.name}>Total Parking Spaces</Label>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  type="text"
                  placeholder="200"
                  onChange={(e) => field.handleChange(e.target.value)}
                  invalid={
                    field.state.meta.isDirty &&
                    field.state.meta.errors.length > 0
                  }
                />
                {field.state.meta.isDirty &&
                  field.state.meta.errors.length > 0 && (
                    <ErrorMessage>{field.state.meta.errors[0]}</ErrorMessage>
                  )}
              </>
            )}
          </form.Field>
        </Field>

        <Field>
          <form.Field
            name="parking_ratio"
            validators={{
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              onChange: ({ value }: any) => {
                // Only validate if field has been changed and has a value
                if (!value || value === "") return undefined;

                if (!/^\d*\.?\d*$/.test(value)) {
                  return "Must be a valid number";
                }
                return undefined;
              },
            }}
          >
            {(field) => (
              <>
                <Label htmlFor={field.name}>
                  Parking Ratio (per 1000 sq ft)
                </Label>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  type="text"
                  placeholder="4.0"
                  onChange={(e) => field.handleChange(e.target.value)}
                  invalid={
                    field.state.meta.isDirty &&
                    field.state.meta.errors.length > 0
                  }
                />
                {field.state.meta.isDirty &&
                  field.state.meta.errors.length > 0 && (
                    <ErrorMessage>{field.state.meta.errors[0]}</ErrorMessage>
                  )}
              </>
            )}
          </form.Field>
        </Field>

        <Field>
          <form.Field
            name="class_of_space"
            validators={{
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              onChange: ({ value }: any) => {
                if (value && !["A", "B", "C", ""].includes(value)) {
                  return "Invalid class of space";
                }
                return undefined;
              },
            }}
          >
            {(field) => (
              <>
                <Label htmlFor={field.name}>Class of Space</Label>
                <Select
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  invalid={
                    field.state.meta.isDirty &&
                    field.state.meta.errors.length > 0
                  }
                >
                  <option value="">Select class</option>
                  <option value="A">Class A</option>
                  <option value="B">Class B</option>
                  <option value="C">Class C</option>
                </Select>
                {field.state.meta.isDirty &&
                  field.state.meta.errors.length > 0 && (
                    <ErrorMessage>{field.state.meta.errors[0]}</ErrorMessage>
                  )}
              </>
            )}
          </form.Field>
        </Field>

        <div className="col-span-full">
          <form.Field
            name="elevator_yn"
            // No validators needed for boolean fields
          >
            {(field) => (
              <CheckboxField>
                <Checkbox
                  id={field.name}
                  name={field.name}
                  checked={field.state.value}
                  onChange={(checked) => field.handleChange(checked)}
                />
                <Label htmlFor={field.name}>Elevator Available</Label>
                {field.state.meta.isDirty &&
                  field.state.meta.errors.length > 0 && (
                    <ErrorMessage>{field.state.meta.errors[0]}</ErrorMessage>
                  )}
              </CheckboxField>
            )}
          </form.Field>
        </div>

        <div className="col-span-full">
          <form.Field
            name="loading_dock"
            // No validators needed for boolean fields
          >
            {(field) => (
              <CheckboxField>
                <Checkbox
                  id={field.name}
                  name={field.name}
                  checked={field.state.value}
                  onChange={(checked) => field.handleChange(checked)}
                />
                <Label htmlFor={field.name}>Loading Dock Available</Label>
                {field.state.meta.isDirty &&
                  field.state.meta.errors.length > 0 && (
                    <ErrorMessage>{field.state.meta.errors[0]}</ErrorMessage>
                  )}
              </CheckboxField>
            )}
          </form.Field>
        </div>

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

export { OfficePropertyDetailsForm };
