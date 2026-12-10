'use client';

import { useTranslations } from 'next-intl';
import { ReactElement } from 'react';
import { PaginationResponse, UserReviewPaginationRequest, Review } from '@app/data-access/api';
import { Pagination } from '@app/ui/ui-kit';
import { ReviewsListView } from '@app/user/features/reviews-list-view';
import styles from './component.module.scss';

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
