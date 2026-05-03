import type { ChangeEvent, FormEvent } from "react";
import { createFormHook, createFormHookContexts } from "@tanstack/react-form";
import { z } from "zod";
import { Button } from "@/components/ui/button.tsx";
import { Field, Label, ErrorMessage } from "@/components/ui/fieldset.tsx";
import { Heading } from "@/components/ui/heading.tsx";
import { Input } from "@/components/ui/input.tsx";
import { Strong, Text, TextLink } from "@/components/ui/text.tsx";
import type { LoginFormProps, LoginPayload } from "./login.types.ts";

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

const LoginForm = ({ onSubmit, isLoading = false, error }: LoginFormProps) => {
  const defaultValues: LoginPayload = {
    email: "",
    password: "",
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
      <Heading>Sign in to your account</Heading>

      {error && (
        <div className="rounded-lg bg-red-50 p-4 dark:bg-red-900/10">
          <Text className="text-red-600 dark:text-red-400">{error}</Text>
        </div>
      )}

      <Field>
        <form.Field
          name="email"
          validators={{
            onChange: z.string().min(1, "Email is required").email("Invalid email address"),
          }}
        >
          {(field) => {
            return (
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
                  autoFocus
                  required
                />
                {field.state.meta.errors.length > 0 && (
                  <ErrorMessage>
                    {field.state.meta.errors?.[0]?.message}
                  </ErrorMessage>
                )}
              </>
            );
          }}
        </form.Field>
      </Field>
      <Field>
        <form.Field
          name="password"
          validators={{
            onChange: z.string().min(1, "Password is required"),
          }}
        >
          {(field) => {
            return (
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
            );
          }}
        </form.Field>
      </Field>
      <div className="flex justify-end">
        <TextLink href="/password-reset" className="text-sm">
          <Strong>Forgot password?</Strong>
        </TextLink>
      </div>
      <form.Subscribe
        selector={(state) => [state.canSubmit, state.isSubmitting, state.values.email, state.values.password]}
        children={([canSubmit, isSubmitting, email, password]) => {
          const allFieldsFilled = email && password;
          const isFormValid = allFieldsFilled && canSubmit;

          return (
            <Button type="submit" disabled={!isFormValid}>
              {isSubmitting || isLoading ? "..." : "Sign In"}
            </Button>
          );
        }}
      />
      <Text>
        Don't have an account?{" "}
        <TextLink href="/signup">
          <Strong>Sign up</Strong>
        </TextLink>
      </Text>
    </form>
  );
};

export { LoginForm };
