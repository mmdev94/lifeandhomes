import { EmailVerificationForm } from "@/components/features/email-verification/email-verification.form.tsx";
import type { EmailVerificationPayload } from "@/components/features/email-verification/email-verification.types.ts";

const EmailVerificationPage = () => {
  const onSubmit = async (payload: EmailVerificationPayload) => {
    try {
      console.log("Email verification requested for:", payload.key);
    } catch (error) {
      console.error("Email verification error:", error);
    }
  };

  return (
    <EmailVerificationForm
      onSubmit={onSubmit}
      isLoading={false}
      error={undefined}
    />
  );
};

export { EmailVerificationPage };
