import { getRouteApi } from "@tanstack/react-router";
import { useV1AuthRegistrationCreate } from "@/gen";
import { SignupForm } from "@/components/features/signup/signup.form.tsx";
import type { SignupPayload } from "@/components/features/signup/signup.types.ts";

const routeApi = getRouteApi("/_public/signup");

const SignupPage = () => {
  const navigate = routeApi.useNavigate();
  const register = useV1AuthRegistrationCreate();

  const onSubmit = async (payload: SignupPayload) => {
    try {
      await register.mutateAsync(
        { data: payload },
        {
          onSuccess: async () => {
            await navigate({ to: "/login" });
          },
          onError(error) {
            console.error("Registration error:", error);
          },
        },
      );
    } catch (error) {
      console.error("Unexpected error:", error);
    }
  };

  return (
    <SignupForm
      onSubmit={onSubmit}
      isLoading={register.isPending}
      // TODO: Handle error messages properly
      // error={getSignupErrorMessage(register.error)}
    />
  );
};

export { SignupPage };
