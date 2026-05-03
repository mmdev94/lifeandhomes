import type { PasswordReset } from "@/gen/types/PasswordReset";

type PasswordResetFormProps = {
  onSubmit?: (payload: PasswordReset) => void;
  isLoading?: boolean;
  error?: string;
};

export type { PasswordReset as PasswordResetPayload, PasswordResetFormProps }; 