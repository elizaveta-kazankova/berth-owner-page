'use client';

import clsx from 'clsx';
import { useTranslations } from 'next-intl';
import { ReactElement, ReactNode } from 'react';
import { ButtonBack } from '@/components/ui';
import styles from './user-info.module.scss';

export interface UserInfoLayoutProps {
  isDisabled?: boolean;
  sidebar?: ReactNode;
  content?: ReactNode;
}

export function UserInfoLayout({ isDisabled, sidebar, content }: UserInfoLayoutProps): ReactElement {
  const t = useTranslations('user.INFO');

  return (
    <div className={clsx(styles.layout, isDisabled && styles.layout_disabled)}>
      <div className={styles.layout__row}>
        <div className={styles.layout__sidebar}>
          <ButtonBack className={styles.layout__back}>
            <span>{t('BUTTON_BACK')}</span>
          </ButtonBack>
          {sidebar}
        </div>
        <div className={styles.layout__content}>{content}</div>
      </div>
    </div>
  );
}
