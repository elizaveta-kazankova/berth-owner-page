'use client';

import { useTranslations } from 'next-intl';
import { ReactElement } from 'react';
import { PaginationResponse } from '@/api/entity';
import { UserReviewPaginationRequest } from '@/api/models/pagination';
import { Review } from '@/api/models/review';
import { Pagination } from '@/components/ui';
import { ReviewsListView } from '@/features/reviews-list-view';
import styles from './user-info.module.scss';

export interface ReviewsListProps {
  response: PaginationResponse<Review>;
  isFetching: boolean;
  changePage: (page: number) => void;
  changeParams: (value: Partial<UserReviewPaginationRequest>) => void;
  params: Partial<UserReviewPaginationRequest>;
  overallRating: number;
}

export function ReviewsList({
  overallRating,
  response,
  params,
  changeParams,
  isFetching,
  changePage
}: ReviewsListProps): ReactElement {
  const t = useTranslations('user.INFO');

  return (
    <div>
      <ReviewsListView
        title={t('TEXT_REVIEWS')}
        overallRating={overallRating}
        totalReviewsCount={response.pagination.total ?? 0}
        reviews={response.data ?? []}
        filters={params}
        onChangeSorting={changeParams}
        isDisabled={isFetching}
        placeholderText={t('TEXT_REVIEWS_PLACEHOLDER')}
      />
      <Pagination
        className={styles.reviewslist__pagination}
        page={response.pagination.currentPage ?? 1}
        total={response.pagination.lastPage ?? 1}
        onChange={changePage}
      />
    </div>
  );
}
