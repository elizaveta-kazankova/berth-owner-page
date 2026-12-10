import { BaseQueryApi, BaseQueryFn } from '@reduxjs/toolkit/query';
import { AxiosError, AxiosRequestConfig } from 'axios';
import { fromEvent, lastValueFrom, takeUntil } from 'rxjs';
import { apiService } from './service';

export interface ApiError {
  code?: string;
  message?: string;
}

/**
 * Adapts the observable-based `ApiService` client to an RTK Query base query.
 *
 * The request stays signal-free on purpose: axios-observable warns when an AbortSignal is
 * passed through, so cancellation is expressed as `takeUntil(abort)` on the response stream.
 */
export const axiosBaseQuery =
  (): BaseQueryFn<AxiosRequestConfig, unknown, ApiError> =>
  async (requestConfig, api: BaseQueryApi) => {
    try {
      const request$ = apiService.httpClient.request(requestConfig);
      const abort = api.signal ? fromEvent(api.signal, 'abort') : undefined;

      const response = await lastValueFrom(abort ? request$.pipe(takeUntil(abort)) : request$);

      return { data: response.data, meta: response };
    } catch (error) {
      const axiosError = error as AxiosError<{ message?: string; error?: string }>;

      if (!axiosError?.isAxiosError) {
        throw error;
      }

      return {
        error: {
          code: String(axiosError.response?.status),
          message: axiosError.response?.data?.message || axiosError.response?.data?.error
        },
        meta: axiosError.response
      };
    }
  };
