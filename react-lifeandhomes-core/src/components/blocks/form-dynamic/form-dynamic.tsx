import type { FormEvent } from "react";

import { createFormHook, createFormHookContexts } from "@tanstack/react-form";
import { match } from "ts-pattern";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Checkbox,
  CheckboxField,
  CheckboxGroup,
} from "@/components/ui/checkbox";
import {
  Description,
  ErrorMessage,
  Field,
  FieldGroup,
  Fieldset,
  Label,
  Legend,
} from "@/components/ui/fieldset";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Text } from "@/components/ui/text";
import { Textarea } from "@/components/ui/textarea";

import type {
  FormDynamicInput,
  FormDynamicProps,
  FormDynamicRow,
} from "./form-dynamic.types";

const { fieldContext, formContext } = createFormHookContexts();

const { useAppForm } = createFormHook({
  fieldComponents: {
    Input,
    Textarea,
    Select,
  },
  formComponents: {
    Button,
  },
  fieldContext,
  formContext,
});

const FormDynamic = ({
  config,
  onSubmit,
  defaultValues = {},
  isLoading = false,
  formId,
  withModal = false,
  submitLabel = "Submit",
}: FormDynamicProps) => {
  // Generate default values from config
  const generateDefaultValues = () => {
    const defaults: Record<string, unknown> = {};
    config.rows.forEach((row) => {
      row.inputs.forEach((input) => {
        if (input.type === "checkbox") {
          defaults[input.name] = defaultValues[input.name] ?? false;
        } else {
          defaults[input.name] = defaultValues[input.name] ?? "";
        }
      });
    });
    return defaults;
  };

  const form = useAppForm({
    defaultValues: generateDefaultValues(),
    onSubmit: async ({ value }) => {
      onSubmit(value);
    },
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.stopPropagation();
    form.handleSubmit();
  };

  const getDefaultValidation = (input: FormDynamicInput) => {
    if (input.type === "checkbox") {
      return z.boolean();
    }

    let schema = z.string();

    if (input.required) {
      schema = schema.min(1, `${input.label} is required`);
    }

    return match(input.type)
      .with("email", () => schema.email("Please enter a valid email"))
      .with("number", () => z.coerce.number())
      .otherwise(() => schema);
  };

  const renderInput = (input: FormDynamicInput) => {
    const validation = input.validation ?? getDefaultValidation(input);

    if (input.type === "checkbox") {
      return (
        <form.Field
          key={input.name}
          name={input.name}
          validators={{
            onChange: validation,
            onBlur: validation,
          }}
        >
          {(field) => (
            <CheckboxField>
              <Checkbox
                id={field.name}
                name={field.name}
                // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                // @ts-expect-error
                checked={field.state.value}
                onChange={(checked) => field.handleChange(checked)}
              />
              <Label htmlFor={field.name}>{input.label}</Label>
              {input.description && (
                <Description>{input.description}</Description>
              )}
              {field.state.meta.errors.length > 0 && (
                <ErrorMessage>
                  {field.state.meta.errors?.[0]?.message}
                </ErrorMessage>
              )}
            </CheckboxField>
          )}
        </form.Field>
      );
    }

    return (
      <Field
        key={input.name}
        className={input.colSpan ? `sm:col-span-${input.colSpan}` : undefined}
      >
        <form.Field
          name={input.name}
          validators={{
            onChange: validation,
            onBlur: validation,
          }}
        >
          {(field) => (
            <>
              <Label htmlFor={field.name}>{input.label}</Label>
              {match(input.type)
                .with("textarea", () => (
                  <Textarea
                    id={field.name}
                    name={field.name}
                    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                    // @ts-expect-error
                    value={field.state.value}
                    placeholder={input.placeholder}
                    onChange={(e) => field.handleChange(e.target.value)}
                    invalid={field.state.meta.errors.length > 0}
                  />
                ))
                .with("select", () => (
                  <Select
                    id={field.name}
                    name={field.name}
                    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                    // @ts-expect-error
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                    invalid={field.state.meta.errors.length > 0}
                  >
                    <option value="">Select an option</option>
                    {input.options?.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </Select>
                ))
                .otherwise(() => (
                  <Input
                    id={field.name}
                    name={field.name}
                    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                    // @ts-expect-error
                    value={field.state.value}
                    type={input.type}
                    placeholder={input.placeholder}
                    onChange={(e) => field.handleChange(e.target.value)}
                    invalid={field.state.meta.errors.length > 0}
                  />
                ))}

              {input.description && (
                <Description>{input.description}</Description>
              )}

              {field.state.meta.errors.length > 0 && (
                <ErrorMessage>
                  {field.state.meta.errors?.[0]?.message}
                </ErrorMessage>
              )}
            </>
          )}
        </form.Field>
      </Field>
    );
  };

  const renderRow = (row: FormDynamicRow, index: number) => {
    const hasMultipleInputs = row.inputs.length > 1;
    const isCheckboxSection = row.inputs[0]?.type === "checkbox";
    const gridCols = Math.min(row.inputs.length, 3); // Max 3 columns

    return (
      <div key={index} className={row.className}>
        {row.title && (
          <h3 className="text-base/6 font-semibold text-zinc-950 data-disabled:opacity-50 sm:text-sm/6 dark:text-white mb-4">
            {row.title}
          </h3>
        )}

        {isCheckboxSection ? (
          <CheckboxGroup className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {row.inputs.map(renderInput)}
          </CheckboxGroup>
        ) : hasMultipleInputs ? (
          <div
            className={`grid grid-cols-1 gap-8 sm:grid-cols-${gridCols} sm:gap-4`}
          >
            {row.inputs.map(renderInput)}
          </div>
        ) : (
          <div>{row.inputs.map(renderInput)}</div>
        )}
      </div>
    );
  };

  return (
    <form
      id={formId}
      action="#"
      method="POST"
      className="w-full"
      onSubmit={handleSubmit}
    >
      <Fieldset>
        {config.title && <Legend>{config.title}</Legend>}
        {config.description && <Text>{config.description}</Text>}

        <FieldGroup className="space-y-8">
          {config.rows.map(renderRow)}
        </FieldGroup>
      </Fieldset>

      {!withModal && (
        <div className="mt-8">
          <form.Subscribe
            selector={(state) => [state.canSubmit, state.isSubmitting]}
            children={([canSubmit, isSubmitting]) => (
              <Button
                type="submit"
                disabled={!canSubmit || isSubmitting || isLoading}
              >
                {isSubmitting || isLoading ? `${submitLabel.replace(/e?$/, 'ing')}...` : submitLabel}
              </Button>
            )}
          />
        </div>
      )}
    </form>
  );
};

export { FormDynamic };
