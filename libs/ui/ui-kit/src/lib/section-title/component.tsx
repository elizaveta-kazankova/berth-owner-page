import clsx from 'clsx';
import { ReactElement, ReactNode } from 'react';
import styles from './component.module.scss';

interface SectionTitleProps {
  className?: string;
  children: ReactNode;
}

export function SectionTitle({ className, children }: SectionTitleProps): ReactElement {
  return <h2 className={clsx(styles.sectiontitle, className)}>{children}</h2>;
}
