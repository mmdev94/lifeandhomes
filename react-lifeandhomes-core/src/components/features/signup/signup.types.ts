import type { Register } from "@/gen/types/Register";

type SignupFormProps = {
  onSubmit?: (payload: Register) => void;
  isLoading?: boolean;
  error?: string;
};

export interface SignupError {
  response?: {
    data?: {
      username?: string[];
      password1?: string[];
      email?: string[];
    };
  };
}

export type { Register as SignupPayload, SignupFormProps };
