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

const LandPropertyDetailsForm = ({
  property,
  onSubmit,
  isLoading = false,
  formId,
}: PropertySectionFormProps) => {
  const { preparePayload } = usePropertyForm();

  const form = useAppForm({
    defaultValues: {
      land_use: property.land_details?.land_use || "",
      topography: property.land_details?.topography || "",
      soil_type: property.land_details?.soil_type || "",
      fencing: property.land_details?.fencing || "",
      road_surface_type: property.land_details?.road_surface_type || "",
      road_frontage_type: property.land_details?.road_frontage_type || "",
      lot_size_acres: property.land_details?.lot_size_acres || "",
      zoning: property.land_details?.zoning || "",
      road_frontage: property.land_details?.road_frontage || "",
      water_rights: property.land_details?.water_rights || false,
      mineral_rights: property.land_details?.mineral_rights || false,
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
            name="land_use"
            validators={{
              onChange: () => {
                // Optional field, no validation needed
                return undefined;
              },
            }}
          >
            {(field) => (
              <>
                <Label htmlFor={field.name}>Land Use</Label>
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
                  <option value="">Select land use</option>
                  <option value="Agricultural">Agricultural</option>
                  <option value="Residential">Residential</option>
                  <option value="Commercial">Commercial</option>
                  <option value="Industrial">Industrial</option>
                  <option value="Recreational">Recreational</option>
                  <option value="Mixed Use">Mixed Use</option>
                </Select>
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
            name="topography"
            validators={{
              onChange: () => {
                // Optional field, no validation needed
                return undefined;
              },
            }}
          >
            {(field) => (
              <>
                <Label htmlFor={field.name}>Topography</Label>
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
                  <option value="">Select topography</option>
                  <option value="Level">Level</option>
                  <option value="Sloped">Sloped</option>
                  <option value="Rolling">Rolling</option>
                  <option value="Hillside">Hillside</option>
                  <option value="Mountainous">Mountainous</option>
                </Select>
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
            name="lot_size_acres"
            validators={{
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              onChange: ({ value }: any) => {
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
                <Label htmlFor={field.name}>Lot Size (acres)</Label>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  type="text"
                  placeholder="5.5"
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
            name="zoning"
            validators={{
              onChange: () => {
                // Optional field, no validation needed
                return undefined;
              },
            }}
          >
            {(field) => (
              <>
                <Label htmlFor={field.name}>Zoning</Label>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  type="text"
                  placeholder="e.g., R-1, C-2"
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
            name="soil_type"
            validators={{
              onChange: () => {
                // Optional field, no validation needed
                return undefined;
              },
            }}
          >
            {(field) => (
              <>
                <Label htmlFor={field.name}>Soil Type</Label>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  type="text"
                  placeholder="e.g., Clay, Sandy, Loam"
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
            name="road_frontage"
            validators={{
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              onChange: ({ value }: any) => {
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
                <Label htmlFor={field.name}>Road Frontage (feet)</Label>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  type="text"
                  placeholder="150"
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
            name="water_rights"
            validators={{
              onChange: () => {
                // Boolean field, no validation needed
                return undefined;
              },
            }}
          >
            {(field) => (
              <CheckboxField>
                <Checkbox
                  id={field.name}
                  name={field.name}
                  checked={field.state.value}
                  onChange={(checked) => field.handleChange(checked)}
                />
                <Label htmlFor={field.name}>Water Rights Included</Label>
                {field.state.meta.isDirty &&
                  field.state.meta.errors.length > 0 && (
                    <ErrorMessage>{field.state.meta.errors[0]}</ErrorMessage>
                  )}
              </CheckboxField>
            )}
          </form.Field>
        </Field>

        <Field>
          <form.Field
            name="mineral_rights"
            validators={{
              onChange: () => {
                // Boolean field, no validation needed
                return undefined;
              },
            }}
          >
            {(field) => (
              <CheckboxField>
                <Checkbox
                  id={field.name}
                  name={field.name}
                  checked={field.state.value}
                  onChange={(checked) => field.handleChange(checked)}
                />
                <Label htmlFor={field.name}>Mineral Rights Included</Label>
                {field.state.meta.isDirty &&
                  field.state.meta.errors.length > 0 && (
                    <ErrorMessage>{field.state.meta.errors[0]}</ErrorMessage>
                  )}
              </CheckboxField>
            )}
          </form.Field>
        </Field>

        <Field>
          <form.Field
            name="fencing"
            validators={{
              onChange: () => {
                // Optional field, no validation needed
                return undefined;
              },
            }}
          >
            {(field) => (
              <>
                <Label htmlFor={field.name}>Fencing</Label>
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
                  <option value="">Select fencing</option>
                  <option value="None">None</option>
                  <option value="Partial">Partial</option>
                  <option value="Full">Full</option>
                  <option value="Barbed Wire">Barbed Wire</option>
                  <option value="Wood">Wood</option>
                  <option value="Chain Link">Chain Link</option>
                </Select>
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
            name="road_surface_type"
            validators={{
              onChange: () => {
                // Optional field, no validation needed
                return undefined;
              },
            }}
          >
            {(field) => (
              <>
                <Label htmlFor={field.name}>Road Surface Type</Label>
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
                  <option value="">Select surface type</option>
                  <option value="Paved">Paved</option>
                  <option value="Gravel">Gravel</option>
                  <option value="Dirt">Dirt</option>
                  <option value="Private Road">Private Road</option>
                </Select>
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
            name="road_frontage_type"
            validators={{
              onChange: () => {
                // Optional field, no validation needed
                return undefined;
              },
            }}
          >
            {(field) => (
              <>
                <Label htmlFor={field.name}>Road Frontage Type</Label>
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
                  <option value="">Select frontage type</option>
                  <option value="Highway">Highway</option>
                  <option value="County Road">County Road</option>
                  <option value="City Street">City Street</option>
                  <option value="Private Road">Private Road</option>
                  <option value="No Road Frontage">No Road Frontage</option>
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

export { LandPropertyDetailsForm };
