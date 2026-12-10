import clsx from 'clsx';
import { ReactElement, ReactNode } from 'react';
import styles from './component.module.scss';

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
