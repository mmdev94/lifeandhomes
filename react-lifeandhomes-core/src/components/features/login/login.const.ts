const LOGIN_API_URL = "/auth/login/";
const GENERIC_LOGIN_ERROR = "Incorrect email/password combination, please try again.";
const ERROR_MESSAGES = {
  "Account is locked due to too many failed login attempts. Please try again later.": "Account is locked due to too many failed login attempts. Please try again later.",
  "Unable to log in with provided credentials.": GENERIC_LOGIN_ERROR,
} as const;

export { LOGIN_API_URL, GENERIC_LOGIN_ERROR, ERROR_MESSAGES };
