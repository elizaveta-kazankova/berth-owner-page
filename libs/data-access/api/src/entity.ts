// class-transformer's decorators read design-time metadata, so the polyfill has to be
// evaluated before any decorated class. Every model imports this module, which makes it
// the one place that is guaranteed to load first on both the server and the client.
import 'reflect-metadata';
import { Expose, Type, instanceToPlain } from 'class-transformer';

/**
 * Compact stand-in for the entity/pagination primitives the original project took from
 * a shared RTK Query helper package. Only the parts this page needs are implemented:
 * a base entity, a paginated search request, the pagination meta block, and the
 * class-transformer based request serializer. Wire names match the original contract.
 */

export class BaseEntity {
  @Expose()
  @Type(() => Number)
  public id?: number;

  constructor(model: Partial<BaseEntity> = {}) {
    Object.assign(this, model);
  }
}

export type BaseOrderBy = 'created_at' | 'updated_at' | 'id';

export class PaginationRequest {
  @Expose()
  public page?: number;

  @Expose({ name: 'per_page' })
  public perPage?: number;

  @Expose({ name: 'order_by' })
  public orderBy?: string;

  @Expose()
  public desc?: boolean;

  @Expose()
  public relations?: Array<string>;

  @Expose({ name: 'with_avg' })
  public withAvg?: Array<string>;

  constructor(request: Partial<PaginationRequest> = {}) {
    Object.assign(this, request);
  }
}

export class Pagination {
  @Expose({ name: 'current_page' })
  @Type(() => Number)
  public currentPage?: number;

  @Expose({ name: 'last_page' })
  @Type(() => Number)
  public lastPage?: number;

  @Expose({ name: 'per_page' })
  @Type(() => Number)
  public perPage?: number;

  @Expose()
  @Type(() => Number)
  public total?: number;

  constructor(model: Partial<Pagination> = {}) {
    Object.assign(this, model);
  }
}

export interface PaginationResponse<TEntity> {
  data: Array<TEntity>;
  pagination: Pagination;
}

/** Serializes a request model, applying its class-transformer `@Expose` names. */
export const prepareRequestParams = <TRequest extends object>(
  params: Partial<TRequest>,
  RequestConstructor: new (request: any) => TRequest
): Record<string, unknown> => instanceToPlain(new RequestConstructor(params)) as Record<string, unknown>;
