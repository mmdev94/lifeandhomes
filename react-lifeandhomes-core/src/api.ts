/* eslint-disable */
import axios from "axios";
import type { AxiosInstance, AxiosRequestConfig, AxiosError } from "axios";
import { API_URL } from "./const";

// Export the types that Kubb expects
export type RequestConfig<T = any> = AxiosRequestConfig<T>;
export type ResponseErrorConfig<T = any> = AxiosError<T>;

let csrfToken: string | null = null;

const getCsrfToken = (): string | null => {
  return (
    document?.cookie
      .split("; ")
      .find((row) => row.startsWith("csrftoken="))
      ?.split("=")[1] ?? null
  );
};

const fetchCsrfToken = async (client: AxiosInstance): Promise<void> => {
  try {
    // Make a GET request to get CSRF token
    await client.get("/api/v1/csrf/");
    csrfToken = getCsrfToken();
  } catch (error) {
    // If user endpoint fails, try a simpler endpoint or handle accordingly
    console.warn("Failed to fetch CSRF token:", error);
  }
};
// Base axios instance
export const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

// Interceptor to add CSRF token to requests
api.interceptors.request.use(
  async (config) => {
    // For state-changing methods, ensure we have CSRF token
    if (
      ["post", "put", "patch", "delete"].includes(
        config.method?.toLowerCase() || "",
      )
    ) {
      if (!csrfToken) {
        await fetchCsrfToken(api);
      }

      if (csrfToken) {
        config.headers["X-CSRFToken"] = csrfToken;
      }
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// Response interceptor to handle 403 errors and refresh CSRF token
api.interceptors.response.use(
  (response) => {
    // Update CSRF token if it changed
    const newToken = getCsrfToken();
    if (newToken && newToken !== csrfToken) {
      csrfToken = newToken;
    }
    return response;
  },
  async (error) => {
    // If we get a 403 error, it might be due to an invalid CSRF token
    if (
      error.response?.status === 403 &&
      error.response?.data?.detail?.includes("CSRF")
    ) {
      await fetchCsrfToken(api);

      if (csrfToken) {
        const originalRequest = error.config;
        originalRequest.headers["X-CSRFToken"] = csrfToken;
        return api.request(originalRequest);
      }
    }

    return Promise.reject(error);
  },
);

export default api;
