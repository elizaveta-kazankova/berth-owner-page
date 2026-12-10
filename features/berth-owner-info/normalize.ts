import { plainToInstance } from 'class-transformer';
import { Pagination, PaginationResponse } from '@/api/entity';
import { PlainData } from '@/api/fetch';
import { Berth } from '@/api/models/berth';
import { BerthMeta } from '@/api/models/pagination';
import { Review } from '@/api/models/review';

/**
 * Turns the plain JSON the server component fetched into the same class instances
 * RTK Query produces on the client, so the first paint and the first client fetch
 * render through one code path.
 */
export const normalizeBerths = (response?: PlainData): PaginationResponse<Berth> | undefined => {
  if (!response) return;

  const data = response.data;
  const pagination = (response.pagination ?? response.meta) as unknown;

  if (!data || !pagination) return;

  return {
    data: data.map((berth: PlainData) => plainToInstance(Berth, berth)),
    pagination: plainToInstance(BerthMeta, pagination)
  };
};

export const normalizeReviews = (response?: PlainData): PaginationResponse<Review> | undefined => {
  if (!response) return;

  const data = response.data;
  const pagination = (response.pagination ?? response.meta) as unknown;

  if (!data || !pagination) return;

  return {
    data: data.map((review: PlainData) => plainToInstance(Review, review)),
    pagination: plainToInstance(Pagination, pagination)
  };
};
