import type { ChangeEvent, FormEvent } from "react";
import { createFormHook, createFormHookContexts } from "@tanstack/react-form";
import { z } from "zod";
import { Button } from "@/components/ui/button.tsx";
import { Field, Label, ErrorMessage } from "@/components/ui/fieldset.tsx";
import { Heading } from "@/components/ui/heading.tsx";
import { Input } from "@/components/ui/input.tsx";
import { Strong, Text, TextLink } from "@/components/ui/text.tsx";
import type { SignupFormProps, SignupPayload } from "./signup.types.ts";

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

const SignupForm = ({ onSubmit, isLoading = false, error }: SignupFormProps) => {
  const defaultValues: SignupPayload = {
    username: "",
    email: "",
    password1: "",
    password2: "",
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
      <Heading>Create your account</Heading>

      {error && (
        <div className="rounded-lg bg-red-50 p-4 dark:bg-red-900/10">
          <Text className="text-red-600 dark:text-red-400">{error}</Text>
        </div>
      )}

      <Field>
        <form.Field
          name="username"
          validators={{
            onChange: z.string().min(1, "Username is required"),
          }}
        >
          {(field) => (
            <>
              <Label htmlFor={field.name}>Username</Label>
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

      <Field>
        <form.Field
          name="email"
          validators={{
            onChange: z.string().min(1, "Email is required").email("Invalid email address"),
          }}
        >
          {(field) => (
            <>
              <Label htmlFor={field.name}>Email</Label>
              <Input
                id={field.name}
                name={field.name}
                value={field.state.value}
                type="email"
                onChange={(event: ChangeEvent<HTMLInputElement>) =>
                  field.handleChange(event.target.value)
                }
                invalid={field.state.meta.errors.length > 0}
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

      <Field>
        <form.Field
          name="password1"
          validators={{
            onChange: z.string().min(1, "Password is required").min(8, "Password must be at least 8 characters"),
          }}
        >
          {(field) => (
            <>
              <Label htmlFor={field.name}>Password</Label>
              <Input
                id={field.name}
                name={field.name}
                value={field.state.value}
                type="password"
                onChange={(event: ChangeEvent<HTMLInputElement>) =>
                  field.handleChange(event.target.value)
                }
                invalid={field.state.meta.errors.length > 0}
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

      <Field>
        <form.Field
          name="password2"
          validators={{
            onChange: z.string().min(1, "Confirm password is required"),
          }}
        >
          {(field) => (
            <>
              <Label htmlFor={field.name}>Confirm Password</Label>
              <Input
                id={field.name}
                name={field.name}
                value={field.state.value}
                type="password"
                onChange={(event: ChangeEvent<HTMLInputElement>) =>
                  field.handleChange(event.target.value)
                }
                invalid={field.state.meta.errors.length > 0}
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
        selector={(state) => [
          state.canSubmit,
          state.isSubmitting,
          state.values.username,
          state.values.email,
          state.values.password1,
          state.values.password2,
          state.values.password1 === state.values.password2
        ]}
        children={([canSubmit, isSubmitting, username, email, password1, password2, passwordsMatch]) => {
          const allFieldsFilled = username && email && password1 && password2;
          const isFormValid = allFieldsFilled && passwordsMatch && canSubmit;

          return (
            <Button type="submit" disabled={!isFormValid}>
              {isSubmitting || isLoading ? "..." : "Sign Up"}
            </Button>
          );
        }}
      />

      <Text>
        Already have an account?{" "}
        <TextLink href="/login">
          <Strong>Sign in</Strong>
        </TextLink>
      </Text>
    </form>
  );
};

export { SignupForm };
