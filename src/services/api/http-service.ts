import type {
  AxiosRequestConfig,
  AxiosRequestHeaders,
  AxiosResponse,
  ResponseType,
} from 'axios';
import axios from 'axios';

import { errorHandler } from './http-error-strategies';
import type { IErrorResponse } from './types';

interface CustomAxiosRequestConfig extends AxiosRequestConfig {
  _retry?: boolean;
}

const httpService = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_FRONT_API}`,
  headers: {
    'Accept-language': 'en-US',
    'Accept-Language': 'fa-IR',
  },
  withCredentials: true,
});

httpService.interceptors.response.use(
  (response) => {
    if (response?.data?.StatusMessage === '2001') {
      return {
        ...response,
        data: {
          ...response.data,
          Message: undefined,
        },
      };
    }

    return response;
  },
  async (error) => {
    if (error?.response) {
      const statusCode = error?.response?.status;
      const originalConfig: CustomAxiosRequestConfig = error.config;

      if (statusCode === 401 && !originalConfig._retry) {
        // handle refresh token
        originalConfig._retry = true;

        try {
          await httpService.get('/TokenRefresh', {
            withCredentials: true,
          });
          return await httpService(originalConfig);
        } catch {
          if (typeof window !== undefined) {
            await axios.get('/api/logout');
            localStorage.clear();
            window.location.href = '/login';
          }
        }

        return;
      }

      if (statusCode >= 400 && !originalConfig._retry) {
        originalConfig._retry = true;
        const errorData: IErrorResponse = error.response?.data;
        errorHandler[statusCode](errorData);
      }
    } else {
      return Promise.reject(error);
    }
  }
);

async function apiBase<T>(
  url: string,
  options?: AxiosRequestConfig
): Promise<T> {
  const response: AxiosResponse = await httpService(url, options);
  return response.data as T;
}

async function getData<T>(
  url: string,
  headers?: AxiosRequestHeaders,
  responseType?: ResponseType
): Promise<T> {
  const options: AxiosRequestConfig = {
    headers,
    method: 'GET',
    responseType: responseType || 'json',
  };
  return apiBase<T>(url, options);
}

async function postData<TPayload, TResult>(
  url: string,
  data: TPayload,
  config?: AxiosRequestConfig
): Promise<TResult> {
  const options: AxiosRequestConfig = {
    method: 'POST',
    data,
    headers: config?.headers,
    onUploadProgress: config?.onUploadProgress,
    withCredentials: config?.withCredentials,
  };

  return apiBase<TResult>(url, options);
}

async function updateData<TModel, TResult>(
  url: string,
  data: TModel,
  headers?: AxiosRequestHeaders
): Promise<TResult> {
  const options: AxiosRequestConfig = {
    method: 'PUT',
    headers,
    data: JSON.stringify(data),
  };

  return apiBase<TResult>(url, options);
}

async function deleteData(
  url: string,
  headers?: AxiosRequestHeaders
): Promise<void> {
  const options: AxiosRequestConfig = {
    method: 'DELETE',
    headers,
  };

  return apiBase(url, options);
}

export { deleteData, getData, postData, updateData };
