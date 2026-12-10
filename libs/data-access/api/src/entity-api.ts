import { createApi } from '@reduxjs/toolkit/query/react';
import { AxiosRequestConfig } from 'axios';
import { plainToInstance } from 'class-transformer';
import { axiosBaseQuery } from './base-query';
import { BaseEntity, Pagination, PaginationRequest, PaginationResponse, prepareRequestParams } from './entity';

type PlainObject = Record<string, unknown>;

interface CreateEntityApiOptions<
  TEntity extends BaseEntity,
  TRequest extends PaginationRequest,
  TEntityName extends string
> {
  /** Unique reducer path and cache tag type for the entity. */
  entityName: TEntityName;
  baseEndpoint: string;
  entityConstructor: new (model: Partial<TEntity>) => TEntity;
  requestConstructor: new (request: Partial<TRequest>) => TRequest;
  /** Overrides the search URL, for entities nested under another resource. */
  searchUrl?: (params: TRequest) => string;
}

/**
 * Builds a single `search` query endpoint for an entity collection.
 *
 * The production project used a shared helper that generated the full CRUD endpoint set
 * (search, searchPaginated, get, create, update, delete). This page only reads, so only
 * the paginated search is kept.
 */
export function createEntityApi<
  TEntity extends BaseEntity,
  TRequest extends PaginationRequest,
  TEntityName extends string
>({
  entityName,
  baseEndpoint,
  entityConstructor,
  requestConstructor,
  searchUrl
}: CreateEntityApiOptions<TEntity, TRequest, TEntityName>) {
  return createApi({
    reducerPath: entityName,
    baseQuery: axiosBaseQuery(),
    tagTypes: [entityName],
    endpoints: (build) => ({
      search: build.query<PaginationResponse<TEntity>, TRequest>({
        query: (params): AxiosRequestConfig => ({
          method: 'get',
          url: searchUrl ? searchUrl(params) : baseEndpoint,
          params: prepareRequestParams(params, requestConstructor)
        }),
        transformResponse: (raw: any): PaginationResponse<TEntity> => {
          const items: Array<unknown> = raw?.data ?? [];
          const paginationSource: PlainObject = { ...(raw?.pagination ?? raw?.meta) };

          return {
            data: items.map((item) => plainToInstance(entityConstructor, item as PlainObject)),
            pagination: plainToInstance(Pagination, paginationSource)
          };
        },
        providesTags: (result) => [
          ...(result?.data.map(({ id }) => ({ type: entityName, id })) ?? []),
          { type: entityName, id: 'LIST' }
        ]
      })
    })
  });
}
