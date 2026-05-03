import type { FormEvent } from "react";
import { z } from "zod";
import { createFormHook, createFormHookContexts } from "@tanstack/react-form";
import { Input } from "@/components/ui/input.tsx";
import { Textarea } from "@/components/ui/textarea.tsx";
import { Field, Label, ErrorMessage } from "@/components/ui/fieldset.tsx";
import { Button } from "@/components/ui/button.tsx";
import type {
  PostsFormProps,
  PostCreatePayload,
  PostUpdatePayload,
} from "./posts.types.ts";

const { fieldContext, formContext } = createFormHookContexts();

const { useAppForm } = createFormHook({
  fieldComponents: {
    Input,
    Textarea,
  },
  formComponents: {
    Button,
  },
  fieldContext,
  formContext,
});

const PostsForm = <T extends PostCreatePayload | PostUpdatePayload>({
  formId,
  onSubmit,
  isLoading = false,
  defaultValues,
  withModal = false,
}: PostsFormProps<T>) => {
  const form = useAppForm({
    defaultValues: {
      title: defaultValues?.title ?? "",
      content: defaultValues?.content ?? "",
    },
    onSubmit: async ({ value }) => {
      onSubmit?.(value as T);
    },
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.stopPropagation();
    form.handleSubmit();
  };

  return (
    <form
      id={formId}
      action="#"
      method="POST"
      className="grid w-full max-w-sm grid-cols-1 gap-8"
      onSubmit={handleSubmit}
    >
      <Field>
        <form.Field
          name="title"
          validators={{
            onChange: z
              .string()
              .min(1, "Title is required")
              .max(255, "Title must be 255 characters or less"),
            onBlur: z
              .string()
              .min(1, "Title is required")
              .max(255, "Title must be 255 characters or less"),
          }}
        >
          {(field) => {
            return (
              <>
                <Label htmlFor={field.name}>Title</Label>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  type="text"
                  onChange={(e) => field.handleChange(e.target.value)}
                  invalid={field.state.meta.errors.length > 0}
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
          name="content"
          validators={{
            onChange: z.string().min(1, "Content is required"),
            onBlur: z.string().min(1, "Content is required"),
          }}
        >
          {(field) => {
            return (
              <>
                <Label htmlFor={field.name}>Content</Label>
                <Textarea
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  invalid={field.state.meta.errors.length > 0}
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

      {!withModal && (
        <form.Subscribe
          selector={(state) => [state.canSubmit, state.isSubmitting]}
          children={([, isSubmitting]) => (
            <Button type="submit">
              {isSubmitting || isLoading ? "..." : "Submit"}
            </Button>
          )}
        />
      )}
    </form>
  );
};

export { PostsForm };
