import { apiConfig } from './config';
import { prepareRequestParams } from './entity';
import { BerthPaginationRequest, UserReviewPaginationRequest } from './models/pagination';
import { ReviewType } from './models/enums';

export type PlainData = Record<string, any>;

const BERTH_IMAGE_SIZE = apiConfig.imageContentSizes.medium;

export const getBerthOwnerBerthsParams = (ownerID: number, page = 1): BerthPaginationRequest =>
  new BerthPaginationRequest({
    ownerID,
    page,
    perPage: 4,
    orderBy: 'created_at',
    desc: true,
    relations: ['photos.media', 'berth_type', 'berth_prices.currency', 'marina'],
    withAvg: ['rating'],
    imageContentSizeWidth: BERTH_IMAGE_SIZE.imageContentSizeWidth,
    imageContentSizeHeight: BERTH_IMAGE_SIZE.imageContentSizeHeight
  });

export const getBerthOwnerReviewsParams = (ownerID: number): UserReviewPaginationRequest =>
  new UserReviewPaginationRequest({
    userID: ownerID,
    fromRole: ReviewType.GUEST,
    page: 1,
    perPage: 5,
    orderBy: 'created_at',
    desc: true,
    relations: ['user']
  });

interface FetchOptions {
  revalidate?: number;
  tags?: Array<string>;
  signal?: AbortSignal;
}

async function get(path: string, params: PlainData, options: FetchOptions = {}): Promise<PlainData> {
  const searchParams = new URLSearchParams();

  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null) continue;

    if (Array.isArray(value)) {
      value.forEach((item) => searchParams.append(key, String(item)));
    } else {
      searchParams.append(key, String(value));
    }
  }

  const response = await fetch(`${apiConfig.root}${path}?${searchParams.toString()}`, {
    next: { revalidate: options.revalidate, tags: options.tags },
    signal: options.signal
  });

  if (!response.ok) {
    throw new Error(`Request to ${path} failed with ${response.status}`);
  }

  return response.json();
}

export const fetchUser = (ownerID: number, options?: FetchOptions): Promise<PlainData> =>
  get(`/users/${ownerID}`, { relations: ['avatar'] }, options);

export const fetchBerths = (params: BerthPaginationRequest, options?: FetchOptions): Promise<PlainData> =>
  get('/berths', prepareRequestParams(params, BerthPaginationRequest), options);

export const fetchUserReviews = (params: UserReviewPaginationRequest, options?: FetchOptions): Promise<PlainData> =>
  get(
    `/user-reviews/${params.userID}/reviews-made-to-user`,
    prepareRequestParams(params, UserReviewPaginationRequest),
    options
  );
