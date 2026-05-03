import type { Login } from "@/gen/types/Login";
import type { V1AuthLoginCreateMutationResponse } from "@/gen";

type LoginFormProps = {
  onSubmit?: (payload: Login) => void;
  isLoading?: boolean;
  error?: string;
};

export interface LoginError {
  response?: {
    data?: {
      non_field_errors?: string[];
    };
  };
}

export type {
  Login as LoginPayload,
  LoginFormProps,
  V1AuthLoginCreateMutationResponse as LoginResponse,
};
