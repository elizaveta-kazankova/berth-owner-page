import clsx from 'clsx';
import { ReactElement } from 'react';
import { Icon } from '../icon/component';
import styles from './component.module.scss';

interface RatingProps {
  count: number;
  size?: 'small' | 'medium';
}

export function Rating({ count, size = 'medium' }: RatingProps): ReactElement {
  const rounded = Math.round(count * 2) / 2;

  return (
    <span className={clsx(styles.rating, size === 'small' && styles.rating_small)} title={String(rounded)}>
      {Array.from({ length: 5 }, (_, index) => (
        <Icon key={index} name='star' className={clsx(index < Math.round(rounded) && styles.rating__star_filled)} />
      ))}
      <span className={styles.rating__value}>{rounded.toFixed(1)}</span>
    </span>
  );
}
