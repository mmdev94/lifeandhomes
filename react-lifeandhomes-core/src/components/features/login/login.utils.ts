import { GENERIC_LOGIN_ERROR, ERROR_MESSAGES } from "./login.const";
import type { LoginError } from "./login.types";

export const getLoginErrorMessage = (error: LoginError | null | undefined): string | undefined => {
  if (!error) return;

  if (error?.response?.data) {
    const errorMessages = error.response.data.non_field_errors;

    if (Array.isArray(errorMessages)) {
      for (const errorMessage of errorMessages) {
        const mappedError = ERROR_MESSAGES[errorMessage as keyof typeof ERROR_MESSAGES];
        if (mappedError) {
          return mappedError;
        }
      }
      
      if (errorMessages.length > 0) {
        return errorMessages[0];
      }
    }
  }
  
  return GENERIC_LOGIN_ERROR;
}; 