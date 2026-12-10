import clsx from 'clsx';
import { useTranslations } from 'next-intl';
import { ReactElement } from 'react';
import { PaginationRequest } from '@/api/entity';
import { Review } from '@/api/models/review';
import { ListWrapper, Rating, SectionTitle } from '@/components/ui';
import styles from './reviews-list-view.module.scss';
import { ReviewItem } from './item';
import { ReviewSorting } from './sorting';

export interface ReviewsListViewProps<T extends PaginationRequest> {
  title: string;
  overallRating: number;
  totalReviewsCount: number;
  reviews: Array<Review>;
  isLoading?: boolean;
  filters: Partial<T>;
  onChangeSorting: (value: Partial<T>) => void;
  isDisabled?: boolean;
  placeholderText: string;
  classNames?: {
    title?: string;
  };
}

export function ReviewsListView<T extends PaginationRequest>({
  title,
  overallRating,
  totalReviewsCount,
  reviews,
  isLoading,
  filters,
  onChangeSorting,
  isDisabled,
  placeholderText,
  classNames
}: ReviewsListViewProps<T>): ReactElement {
  const t = useTranslations('web-shared.REVIEWS_LIST_VIEW');

  return (
    <div className={styles.list}>
      <div className={styles.list__header}>
        <div className={styles.list__titlecontainer}>
          <SectionTitle className={clsx(styles.list__title, classNames?.title)}>{title}</SectionTitle>
          {!!totalReviewsCount && <ReviewSorting filters={filters} onSelect={onChangeSorting} />}
        </div>
        {!!totalReviewsCount && (
          <div className={styles.list__summary}>
            <div className={styles.list__rating}>
              <Rating count={overallRating} />
            </div>
            <div className={styles.list__hint}>{t('TEXT_REVIEWS', { count: totalReviewsCount })}</div>
          </div>
        )}
      </div>
      <ListWrapper
        hasItems={!!reviews.length}
        isLoading={isLoading}
        classNames={{ list: clsx(isDisabled && styles.list_disabled) }}>
        {reviews.map((review) => (
          <ReviewItem review={review} key={review.id} />
        ))}
      </ListWrapper>
      {!reviews.length && !isLoading && <div className={styles.list__hint}>{placeholderText}</div>}
    </div>
  );
}
