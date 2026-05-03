import type { ChangeEvent, FormEvent } from "react";
import { createFormHook, createFormHookContexts } from "@tanstack/react-form";
import { z } from "zod";
import { Button } from "@/components/ui/button.tsx";
import { Field, Label, ErrorMessage } from "@/components/ui/fieldset.tsx";
import { Heading } from "@/components/ui/heading.tsx";
import { Input } from "@/components/ui/input.tsx";
import { Strong, Text, TextLink } from "@/components/ui/text.tsx";
import type { EmailVerificationFormProps, EmailVerificationPayload } from "./email-verification.types.ts";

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

const EmailVerificationForm = ({ onSubmit, isLoading = false, error }: EmailVerificationFormProps) => {
  const defaultValues: EmailVerificationPayload = {
    key: "",
  };

  const form = useAppForm({
    defaultValues: defaultValues,
    onSubmit: async ({ value }) => {
      onSubmit?.(value);
    },
  });

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.stopPropagation();
    await form.handleSubmit();
  };

  return (
    <form
      action="#"
      method="POST"
      className="grid w-full max-w-sm grid-cols-1 gap-8"
      onSubmit={handleSubmit}
    >
      <Heading>Verify your email</Heading>

      <Text>Enter the verification code sent to your email address.</Text>

      {error && (
        <div className="rounded-lg bg-red-50 p-4 dark:bg-red-900/10">
          <Text className="text-red-600 dark:text-red-400">{error}</Text>
        </div>
      )}

      <Field>
        <form.Field
          name="key"
          validators={{
            onChange: z.string().min(1, "Verification code is required"),
          }}
        >
          {(field) => (
            <>
              <Label htmlFor={field.name}>Verification Code</Label>
              <Input
                id={field.name}
                name={field.name}
                value={field.state.value}
                type="text"
                onChange={(event: ChangeEvent<HTMLInputElement>) =>
                  field.handleChange(event.target.value)
                }
                invalid={field.state.meta.errors.length > 0}
                autoFocus
                required
              />
              {field.state.meta.errors.length > 0 && (
                <ErrorMessage>
                  {field.state.meta.errors?.[0]?.message}
                </ErrorMessage>
              )}
            </>
          )}
        </form.Field>
      </Field>

      <form.Subscribe
        selector={(state) => [state.canSubmit, state.isSubmitting, state.values.key]}
        children={([canSubmit, isSubmitting, key]) => {
          const allFieldsFilled = key;
          const isFormValid = allFieldsFilled && canSubmit;

          return (
            <Button type="submit" disabled={!isFormValid}>
              {isSubmitting || isLoading ? "..." : "Verify Email"}
            </Button>
          );
        }}
      />

      <Text>
        Didn't receive the code?{" "}
        <TextLink href="/login">
          <Strong>Back to login</Strong>
        </TextLink>
      </Text>
    </form>
  );
};

export { EmailVerificationForm }; 