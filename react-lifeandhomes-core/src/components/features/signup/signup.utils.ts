import { GENERIC_SIGNUP_ERROR, USERNAME_EXISTS_ERROR, WEAK_PASSWORD_ERROR } from "./signup.const";
import type { SignupError } from "./signup.types";

export const getSignupErrorMessage = (error: SignupError | null | undefined): string | undefined => {
  if (!error) return;

  if (error?.response?.data) {
    const fieldErrors = error.response.data;

    if (fieldErrors.username && fieldErrors.username.includes("A user with that username already exists.")) {
      return USERNAME_EXISTS_ERROR;
    }

    if (fieldErrors.password1 && fieldErrors.password1.includes("This password is too common.")) {
      return WEAK_PASSWORD_ERROR;
    }

    if (fieldErrors.username || fieldErrors.password1 || fieldErrors.email) {
      return GENERIC_SIGNUP_ERROR;
    }
  }

  return GENERIC_SIGNUP_ERROR;
}; 