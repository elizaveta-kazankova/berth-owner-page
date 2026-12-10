'use client';

import { useLocale, useTranslations } from 'next-intl';
import { ReactElement } from 'react';
import { UserRole } from '@/api/models/enums';
import { User } from '@/api/models/user';
import { Avatar, Button, Icon, Rating } from '@/components/ui';
import styles from './user-info.module.scss';

export interface UserInfoMainProps {
  user: User;
  role: UserRole;
  onContactPress: (recipientID: number, locale: string) => Promise<void> | void;
}

/**
 * The production component also rendered a "Report" button and an Intercom support button,
 * both gated on authentication and on the reported berth actually belonging to this owner.
 * Those flows are outside the scope of this example, so only the contact action remains.
 */
export function UserInfoMain({ user, role, onContactPress }: UserInfoMainProps): ReactElement {
  const t = useTranslations('user.INFO');
  const locale = useLocale();

  const isBerthOwner = role === UserRole.BERTH_OWNER;
  const reviewsCount = isBerthOwner ? user.berthsReviewsCount : 0;

  const contact = (): void => {
    void onContactPress(user.id as number, locale);
  };

  return (
    <section className={styles.main}>
      <div className={styles.main__user}>
        <Avatar src={user.avatar?.link} alt={user.fullName} />
        <h1 className={styles.main__name}>{user.fullName}</h1>
        {!user.isDeleted && (
          <Button onClick={contact} variant='bordered' fullWidth startContent={<Icon name='message' />}>
            {t('BUTTON_CONTACT')}
          </Button>
        )}
      </div>
      <div className={styles.main__reviewsinfo}>
        <Rating count={(isBerthOwner ? user.berthOwnerRating : 0) || 0} />
        {!!reviewsCount && <div>{t('TEXT_REVIEWS_COUNT', { count: reviewsCount })}</div>}
      </div>
    </section>
  );
}
