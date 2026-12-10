'use client';

import clsx from 'clsx';
import Image from 'next/image';
import { ButtonHTMLAttributes, ReactElement, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import styles from './ui.module.scss';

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

type ButtonVariant = 'solid' | 'bordered' | 'light';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  fullWidth?: boolean;
  startContent?: ReactNode;
}

export function Button({
  variant = 'solid',
  fullWidth,
  startContent,
  className,
  children,
  ...restProps
}: ButtonProps): ReactElement {
  return (
    <button
      className={clsx(styles.button, styles[`button_${variant}`], fullWidth && styles.button_full, className)}
      {...restProps}>
      {startContent}
      {children}
    </button>
  );
}

interface ButtonBackProps {
  className?: string;
  children?: ReactNode;
}

export function ButtonBack({ className, children }: ButtonBackProps): ReactElement {
  const router = useRouter();

  return (
    <button type='button' className={clsx(styles.back, className)} onClick={() => router.back()}>
      <Icon name='arrow_left' />
      {children}
    </button>
  );
}

interface AvatarProps {
  src?: string;
  alt?: string;
}

export function Avatar({ src, alt = '' }: AvatarProps): ReactElement {
  return (
    <span className={styles.avatar}>
      {src ? <Image src={src} alt={alt} fill sizes='96px' className={styles.avatar__image} /> : <Icon name='berth' />}
    </span>
  );
}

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

export function SectionTitle({ className, children }: { className?: string; children: ReactNode }): ReactElement {
  return <h2 className={clsx(styles.sectiontitle, className)}>{children}</h2>;
}

interface ListWrapperProps {
  hasItems: boolean;
  isLoading?: boolean;
  classNames?: {
    list?: string;
  };
  children: ReactNode;
}

export function ListWrapper({ hasItems, isLoading, classNames, children }: ListWrapperProps): ReactElement {
  return (
    <div className={clsx(styles.listwrapper, isLoading && styles.listwrapper_loading, classNames?.list)}>
      {hasItems && children}
    </div>
  );
}
