/* eslint-disable */
import { api } from './api';
import type { AxiosRequestConfig, AxiosResponse, AxiosError } from 'axios';

// Export the types that Kubb expects
export type RequestConfig<T = any> = AxiosRequestConfig<T>;
export type ResponseErrorConfig<T = any> = AxiosError<T>;

// Wrapper that uses your custom api instance
const client = async <TData = any, _TError = any, TRequest = any>(
  config: AxiosRequestConfig<TRequest>
): Promise<AxiosResponse<TData>> => {
  return api.request<TData>(config);
};

export default client;
