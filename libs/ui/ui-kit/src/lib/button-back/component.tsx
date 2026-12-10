'use client';

import clsx from 'clsx';
import { useRouter } from 'next/navigation';
import { ReactElement, ReactNode } from 'react';
import { Icon } from '../icon/component';
import styles from './component.module.scss';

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
