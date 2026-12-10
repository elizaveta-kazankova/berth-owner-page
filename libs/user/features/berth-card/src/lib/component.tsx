import clsx from 'clsx';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { ReactElement } from 'react';
import { Berth } from '@app/data-access/api';
import { Rating } from '@app/ui/ui-kit';
import { formatPrice } from '@app/utils/format';
import styles from './component.module.scss';

interface BerthCardProps {
  berth: Berth;
}

/**
 * Simplified from the production `BookableItem`, which is a shared card that also renders
 * marinas, favourite toggles, booking-period tags and a photo viewer. The public owner page
 * only lists berths, so the union type and the interactive parts are gone.
 */
export function BerthCard({ berth }: BerthCardProps): ReactElement {
  const t = useTranslations('berth.LIST_ITEM');
  const [price] = berth.prices ?? [];
  const isUnavailable = !berth.isAvailableForBooking;

  return (
    <article className={clsx(styles.card, isUnavailable && styles.card_disabled)}>
      <div className={styles.card__media}>
        {!!berth.coverMedia?.link && (
          <Image
            src={berth.coverMedia.link}
            alt={berth.name ?? ''}
            fill
            sizes='(max-width: 900px) 100vw, 40vw'
            className={styles.card__image}
          />
        )}
      </div>
      <div className={styles.card__body}>
        {!!berth.type?.translatedName && <div className={styles.card__type}>{berth.type.translatedName}</div>}
        <h3 className={styles.card__title}>
          {berth.name}
          {!!berth.identificationNumber && (
            <span className={styles.card__id}>{` • ${berth.identificationNumber}`}</span>
          )}
        </h3>
        {!!berth.marina?.name && (
          <div className={styles.card__marina}>{`${t('TEXT_MARINA')}: ${berth.marina.name}`}</div>
        )}
        <div className={styles.card__footer}>
          <Rating count={berth.rating ?? 0} size='small' />
          {price?.costPerDay != null && (
            <span className={styles.card__price}>
              {formatPrice(price.costPerDay, price.currency?.code)}
              <span className={styles.card__period}>{t('TEXT_PER_DAY')}</span>
            </span>
          )}
        </div>
        {isUnavailable && <div className={styles.card__caption}>{t('TEXT_UNAVAILABLE')}</div>}
      </div>
    </article>
  );
}
