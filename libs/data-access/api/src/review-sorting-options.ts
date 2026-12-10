import { PaginationRequest } from './entity';
import { ReviewsOrder } from './models/enums';

interface SortOption<T extends PaginationRequest> {
  title: string;
  value: Partial<T>;
  isSelected: (filters: Partial<T>) => boolean;
}

type ReviewSortingOptions<T extends PaginationRequest> = Record<ReviewsOrder, SortOption<T>>;

export function getReviewSortingOptions<T extends PaginationRequest>(
  t: (key: string) => string
): ReviewSortingOptions<T> {
  return {
    [ReviewsOrder.LATEST]: {
      title: t('TEXT_LATEST'),
      value: {
        orderBy: 'created_at',
        desc: true
      } as T,
      isSelected: (filters) => filters.orderBy === 'created_at' && !!filters.desc
    },
    [ReviewsOrder.POSITIVE_FIRST]: {
      title: t('TEXT_POSITIVE_FIRST'),
      value: {
        orderBy: 'rate',
        desc: true
      } as T,
      isSelected: (filters) => filters.orderBy === 'rate' && !!filters.desc
    },
    [ReviewsOrder.NEGATIVE_FIRST]: {
      title: t('TEXT_NEGATIVE_FIRST'),
      value: {
        orderBy: 'rate',
        desc: false
      } as T,
      isSelected: (filters) => filters.orderBy === 'rate' && filters.desc === false
    }
  };
}
