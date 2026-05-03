import type { VerifyEmail } from "@/gen/types/VerifyEmail";

type EmailVerificationFormProps = {
  onSubmit?: (payload: VerifyEmail) => void;
  isLoading?: boolean;
  error?: string;
};

export type { VerifyEmail as EmailVerificationPayload, EmailVerificationFormProps }; 