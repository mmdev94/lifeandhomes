import { getRouteApi } from "@tanstack/react-router";
import { useV1AuthPasswordResetCreate } from "@/gen";
import { PasswordResetForm } from "@/components/features/password-reset/password-reset.form.tsx";
import type { PasswordResetPayload } from "@/components/features/password-reset/password-reset.types.ts";

const routeApi = getRouteApi("/_public/password-reset");

const PasswordResetPage = () => {
  const navigate = routeApi.useNavigate();
  const passwordReset = useV1AuthPasswordResetCreate();

  const onSubmit = async (payload: PasswordResetPayload) => {
    try {
      await passwordReset.mutateAsync(
        { data: payload },
        {
          onSuccess: async () => {
            await navigate({ to: "/login" });
          },
          onError(error) {
            console.error("Password reset error:", error);
          },
        },
      );
    } catch (error) {
      console.error("Unexpected error:", error);
    }
  };

  return (
    <PasswordResetForm
      onSubmit={onSubmit}
      isLoading={passwordReset.isPending}
      error={
        passwordReset.error
          ? "Failed to send password reset email. Please check your email address and try again."
          : undefined
      }
    />
  );
};

export { PasswordResetPage };
