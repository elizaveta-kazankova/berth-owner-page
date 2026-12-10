'use client';

import { useTranslations } from 'next-intl';
import { ReactElement } from 'react';
import { PaginationResponse } from '@/api/entity';
import { Berth } from '@/api/models/berth';
import { Pagination, SectionTitle } from '@/components/ui';
import { BerthCard } from '@/features/berth-card/component';
import styles from './user-info.module.scss';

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
