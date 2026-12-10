'use client';

import clsx from 'clsx';
import { ReactElement } from 'react';
import styles from './component.module.scss';

interface PaginationProps {
  page: number;
  total: number;
  onChange: (page: number) => void;
  className?: string;
}

export function Pagination({ page, total, onChange, className }: PaginationProps): ReactElement | null {
  if (total <= 1) {
    return null;
  }

  const pages = Array.from({ length: total }, (_, index) => index + 1);

  return (
    <nav className={clsx(styles.pagination, className)} aria-label='Pagination'>
      <button type='button' disabled={page <= 1} onClick={() => onChange(page - 1)}>
        ‹
      </button>
      {pages.map((item) => (
        <button
          key={item}
          type='button'
          data-current={item === page || undefined}
          aria-current={item === page ? 'page' : undefined}
          onClick={() => onChange(item)}>
          {item}
        </button>
      ))}
      <button type='button' disabled={page >= total} onClick={() => onChange(page + 1)}>
        ›
      </button>
    </nav>
  );
}
