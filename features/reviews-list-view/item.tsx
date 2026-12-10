import { useLocale } from 'next-intl';
import { ReactElement } from 'react';
import { Review } from '@/api/models/review';
import { Rating } from '@/components/ui';
import { formatDate } from '@/lib/formatters';
import styles from './reviews-list-view.module.scss';

interface ReviewItemProps {
  review: Review;
}

/**
 * The production version ran the review body through an auto-translate hook that picked the
 * translation matching the viewer's language and offered a "show original" toggle. That hook
 * reads the language from a settings slice this example does not have, so the source text is
 * rendered directly.
 */
export function ReviewItem({ review }: ReviewItemProps): ReactElement {
  const locale = useLocale();

  return (
    <div className={styles.item}>
      <Rating count={review.rate ?? 0} size='small' />
      <div className={styles.item__text}>{review.text}</div>
      <div className={styles.item__footer}>
        <span>{formatDate(review.createdAt, locale)}</span>·<span>{review.user?.fullName}</span>
      </div>
    </div>
  );
}
