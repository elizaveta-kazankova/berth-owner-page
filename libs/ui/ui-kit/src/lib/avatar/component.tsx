import Image from 'next/image';
import { ReactElement } from 'react';
import { Icon } from '../icon/component';
import styles from './component.module.scss';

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
