import clsx from 'clsx';
import { ReactElement } from 'react';
import styles from './component.module.scss';

export type IconName = 'message' | 'chevron_down' | 'arrow_left' | 'star' | 'berth';

const ICON_PATHS: Record<IconName, string> = {
  message: 'M4 4h16v12H8l-4 4V4z',
  chevron_down: 'M6 9l6 6 6-6',
  arrow_left: 'M19 12H5m0 0l7 7m-7-7l7-7',
  star: 'M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1L12 2z',
  berth: 'M3 18h18M6 18V9l6-4 6 4v9'
};

interface IconProps {
  name: IconName;
  className?: string;
}

export function Icon({ name, className }: IconProps): ReactElement {
  return (
    <svg
      className={clsx(styles.icon, className)}
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth={1.8}
      strokeLinecap='round'
      strokeLinejoin='round'
      aria-hidden>
      <path d={ICON_PATHS[name]} />
    </svg>
  );
}
