import { useV1AuthLoginCreate } from "@/gen";
import { getRouteApi } from "@tanstack/react-router";
import { isAxiosError } from "axios";

import { LoginForm } from "@/components/features/login/login.form.tsx";
import type { LoginPayload } from "@/components/features/login/login.types.ts";

const routeApi = getRouteApi("/_public/login");

const LoginPage = () => {
  const navigate = routeApi.useNavigate();
  const login = useV1AuthLoginCreate();

  const onSubmit = async (payload: LoginPayload) => {
    try {
      await login.mutateAsync({ data: payload });

      await navigate({
        to: "/app",
      });
    } catch (error) {
      if (isAxiosError(error)) {
        // Handle Axios error specifically
        console.error("Axios error:", error?.response?.data);
      } else {
        console.error("Login failed", error);
      }
    }
  };

  return (
    <LoginForm
      onSubmit={onSubmit}
      isLoading={login.isPending}
      // TODO: Handle error messages properly
      // error={getLoginErrorMessage(login.error)}
    />
  );
};

export { LoginPage };
