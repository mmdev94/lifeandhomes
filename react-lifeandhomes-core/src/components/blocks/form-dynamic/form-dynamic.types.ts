import { z } from "zod";

interface FormDynamicInput {
  name: string;
  label: string;
  type: "text" | "email" | "password" | "number" | "textarea" | "select" | "checkbox" | "date" | "tel" | "url";
  placeholder?: string;
  required?: boolean;
  options?: { label: string; value: string }[];
  description?: string;
  validation?: z.ZodSchema;
  // Layout properties
  colSpan?: 1 | 2 | 3; // For grid layout
  fullWidth?: boolean;
  // Value properties for pre-populating forms
  value?: string | number | boolean;
  checked?: boolean; // For checkbox inputs
  rows?: number; // For textarea inputs
}

interface FormDynamicRow {
  inputs: FormDynamicInput[];
  className?: string;
  title?: string;
}

interface FormDynamicConfig {
  title?: string;
  description?: string;
  rows: FormDynamicRow[];
}

interface FormDynamicProps {
  config: FormDynamicConfig;
  onSubmit: (data: Record<string, unknown>) => void;
  defaultValues?: Record<string, unknown>;
  isLoading?: boolean;
  formId?: string;
  withModal?: boolean;
  submitLabel?: string;
}

export type {
  FormDynamicInput,
  FormDynamicRow,
  FormDynamicConfig,
  FormDynamicProps,
};
