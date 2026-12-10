'use client';

import { useTranslations } from 'next-intl';
import { ReactElement } from 'react';
import { PaginationResponse, Berth } from '@app/data-access/api';
import { Pagination, SectionTitle } from '@app/ui/ui-kit';
import { BerthCard } from '@app/user/features/berth-card';
import styles from './component.module.scss';

export interface BerthsListProps {
  response: PaginationResponse<Berth>;
  isFetching: boolean;
  changePage: (page: number) => void;
}

export function BerthsList({ response, isFetching, changePage }: BerthsListProps): ReactElement {
  const t = useTranslations('user.INFO');
  const berths = response.data ?? [];

  return (
    <div className={styles.berthslist}>
      <SectionTitle>{t('TEXT_BERTHS')}</SectionTitle>
      <div className={styles.berthslist__grid} data-fetching={isFetching || undefined}>
        {!berths.length && <div className={styles.berthslist__placeholder}>{t('TEXT_BERTHS_PLACEHOLDER')}</div>}
        {berths.map((berth) => (
          <BerthCard key={berth.id} berth={berth} />
        ))}
      </div>
      <Pagination
        page={response.pagination.currentPage ?? 1}
        total={response.pagination.lastPage ?? 1}
        onChange={changePage}
      />
    </div>
  );
}
