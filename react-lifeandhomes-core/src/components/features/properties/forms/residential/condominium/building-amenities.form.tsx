import type { FormEvent } from "react";

import { createFormHook, createFormHookContexts } from "@tanstack/react-form";
import { z } from "zod";

import { FormLayout } from "@/components/features/properties/forms/form.layout";
import { usePropertyForm } from "@/components/features/properties/properties.hooks";
import type { PropertySectionFormProps } from "@/components/features/properties/properties.types";
import { Button } from "@/components/ui/button.tsx";
import { Checkbox, CheckboxField } from "@/components/ui/checkbox.tsx";
import { Description, Field, Label } from "@/components/ui/fieldset.tsx";

const { fieldContext, formContext } = createFormHookContexts();

const { useAppForm } = createFormHook({
  fieldComponents: {
    CheckboxField,
    Checkbox,
  },
  formComponents: {
    Button,
  },
  fieldContext,
  formContext,
});

const BuildingAmenitiesForm = ({
  property,
  onSubmit,
  isLoading = false,
  formId,
}: PropertySectionFormProps) => {
  const { preparePayload } = usePropertyForm();

  const defaultValues = {
    fitness_center: property.fitness_center,
    pool_features: property.pool_features,
    elevator_yn: property.elevator_yn,
    business_center: property.business_center,
    concierge: property.concierge,
    doorman: property.doorman,
    rooftop_deck: property.rooftop_deck,
    party_room: property.party_room,
    guest_parking: property.guest_parking,
    pet_friendly: property.pet_friendly,
    bike_storage: property.bike_storage,
    package_room: property.package_room,
    storage_unit: property.storage_unit,
    security_features: property.security_features,
    covered_parking: property.covered_parking,
    on_site_management: property.on_site_management,
    package_receiving: property.package_receiving,
    ev_charging: property.ev_charging,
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
        <div className="col-span-full">
          <h3 className="text-base font-semibold text-gray-900">
            Building Amenities
          </h3>
          <Description className="mt-1">
            Select all amenities available in the building
          </Description>
        </div>

        <Field>
          <form.Field
            name="fitness_center"
            validators={{
              onChange: z.boolean().optional(),
            }}
          >
            {(field) => (
              <CheckboxField>
                <Checkbox
                  name={field.name}
                  checked={field.state.value ?? false}
                  onChange={(checked) => field.handleChange(checked)}
                />
                <Label>Fitness Center</Label>
              </CheckboxField>
            )}
          </form.Field>
        </Field>

        <Field>
          <form.Field
            name="pool_features"
            validators={{
              onChange: z.boolean().optional(),
            }}
          >
            {(field) => (
              <CheckboxField>
                <Checkbox
                  name={field.name}
                  checked={field.state.value ?? false}
                  onChange={(checked) => field.handleChange(checked)}
                />
                <Label>Swimming Pool</Label>
              </CheckboxField>
            )}
          </form.Field>
        </Field>

        <Field>
          <form.Field
            name="elevator_yn"
            validators={{
              onChange: z.boolean().optional(),
            }}
          >
            {(field) => (
              <CheckboxField>
                <Checkbox
                  name={field.name}
                  checked={field.state.value ?? false}
                  onChange={(checked) => field.handleChange(checked)}
                />
                <Label>Elevator</Label>
              </CheckboxField>
            )}
          </form.Field>
        </Field>

        <Field>
          <form.Field
            name="business_center"
            validators={{
              onChange: z.boolean().optional(),
            }}
          >
            {(field) => (
              <CheckboxField>
                <Checkbox
                  name={field.name}
                  checked={field.state.value ?? false}
                  onChange={(checked) => field.handleChange(checked)}
                />
                <Label>Business Center</Label>
              </CheckboxField>
            )}
          </form.Field>
        </Field>

        <Field>
          <form.Field
            name="concierge"
            validators={{
              onChange: z.boolean().optional(),
            }}
          >
            {(field) => (
              <CheckboxField>
                <Checkbox
                  name={field.name}
                  checked={field.state.value ?? false}
                  onChange={(checked) => field.handleChange(checked)}
                />
                <Label>Concierge Service</Label>
              </CheckboxField>
            )}
          </form.Field>
        </Field>

        <Field>
          <form.Field
            name="doorman"
            validators={{
              onChange: z.boolean().optional(),
            }}
          >
            {(field) => (
              <CheckboxField>
                <Checkbox
                  name={field.name}
                  checked={field.state.value ?? false}
                  onChange={(checked) => field.handleChange(checked)}
                />
                <Label>Doorman</Label>
              </CheckboxField>
            )}
          </form.Field>
        </Field>

        <Field>
          <form.Field
            name="rooftop_deck"
            validators={{
              onChange: z.boolean().optional(),
            }}
          >
            {(field) => (
              <CheckboxField>
                <Checkbox
                  name={field.name}
                  checked={field.state.value ?? false}
                  onChange={(checked) => field.handleChange(checked)}
                />
                <Label>Rooftop Deck</Label>
              </CheckboxField>
            )}
          </form.Field>
        </Field>

        <Field>
          <form.Field
            name="party_room"
            validators={{
              onChange: z.boolean().optional(),
            }}
          >
            {(field) => (
              <CheckboxField>
                <Checkbox
                  name={field.name}
                  checked={field.state.value ?? false}
                  onChange={(checked) => field.handleChange(checked)}
                />
                <Label>Party/Community Room</Label>
              </CheckboxField>
            )}
          </form.Field>
        </Field>

        <Field>
          <form.Field
            name="guest_parking"
            validators={{
              onChange: z.boolean().optional(),
            }}
          >
            {(field) => (
              <CheckboxField>
                <Checkbox
                  name={field.name}
                  checked={field.state.value ?? false}
                  onChange={(checked) => field.handleChange(checked)}
                />
                <Label>Guest Parking</Label>
              </CheckboxField>
            )}
          </form.Field>
        </Field>

        <Field>
          <form.Field
            name="pet_friendly"
            validators={{
              onChange: z.boolean().optional(),
            }}
          >
            {(field) => (
              <CheckboxField>
                <Checkbox
                  name={field.name}
                  checked={field.state.value ?? false}
                  onChange={(checked) => field.handleChange(checked)}
                />
                <Label>Pet Friendly</Label>
              </CheckboxField>
            )}
          </form.Field>
        </Field>

        <Field>
          <form.Field
            name="bike_storage"
            validators={{
              onChange: z.boolean().optional(),
            }}
          >
            {(field) => (
              <CheckboxField>
                <Checkbox
                  name={field.name}
                  checked={field.state.value ?? false}
                  onChange={(checked) => field.handleChange(checked)}
                />
                <Label>Bike Storage</Label>
              </CheckboxField>
            )}
          </form.Field>
        </Field>

        <Field>
          <form.Field
            name="package_room"
            validators={{
              onChange: z.boolean().optional(),
            }}
          >
            {(field) => (
              <CheckboxField>
                <Checkbox
                  name={field.name}
                  checked={field.state.value ?? false}
                  onChange={(checked) => field.handleChange(checked)}
                />
                <Label>Package Room</Label>
              </CheckboxField>
            )}
          </form.Field>
        </Field>

        <Field>
          <form.Field
            name="storage_unit"
            validators={{
              onChange: z.boolean().optional(),
            }}
          >
            {(field) => (
              <CheckboxField>
                <Checkbox
                  name={field.name}
                  checked={field.state.value ?? false}
                  onChange={(checked) => field.handleChange(checked)}
                />
                <Label>Storage Unit Available</Label>
              </CheckboxField>
            )}
          </form.Field>
        </Field>

        <Field>
          <form.Field
            name="security_features"
            validators={{
              onChange: z.boolean().optional(),
            }}
          >
            {(field) => (
              <CheckboxField>
                <Checkbox
                  name={field.name}
                  checked={field.state.value ?? false}
                  onChange={(checked) => field.handleChange(checked)}
                />
                <Label>Security Features</Label>
              </CheckboxField>
            )}
          </form.Field>
        </Field>

        <Field>
          <form.Field
            name="covered_parking"
            validators={{
              onChange: z.boolean().optional(),
            }}
          >
            {(field) => (
              <CheckboxField>
                <Checkbox
                  name={field.name}
                  checked={field.state.value ?? false}
                  onChange={(checked) => field.handleChange(checked)}
                />
                <Label>Covered Parking</Label>
              </CheckboxField>
            )}
          </form.Field>
        </Field>

        <Field>
          <form.Field
            name="on_site_management"
            validators={{
              onChange: z.boolean().optional(),
            }}
          >
            {(field) => (
              <CheckboxField>
                <Checkbox
                  name={field.name}
                  checked={field.state.value ?? false}
                  onChange={(checked) => field.handleChange(checked)}
                />
                <Label>On-Site Management</Label>
              </CheckboxField>
            )}
          </form.Field>
        </Field>

        <Field>
          <form.Field
            name="package_receiving"
            validators={{
              onChange: z.boolean().optional(),
            }}
          >
            {(field) => (
              <CheckboxField>
                <Checkbox
                  name={field.name}
                  checked={field.state.value ?? false}
                  onChange={(checked) => field.handleChange(checked)}
                />
                <Label>Package Receiving Service</Label>
              </CheckboxField>
            )}
          </form.Field>
        </Field>

        <Field>
          <form.Field
            name="ev_charging"
            validators={{
              onChange: z.boolean().optional(),
            }}
          >
            {(field) => (
              <CheckboxField>
                <Checkbox
                  name={field.name}
                  checked={field.state.value ?? false}
                  onChange={(checked) => field.handleChange(checked)}
                />
                <Label>EV Charging Stations</Label>
              </CheckboxField>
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

export { BuildingAmenitiesForm };
