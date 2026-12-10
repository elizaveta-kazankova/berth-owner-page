'use client';

import { ReactElement, ReactNode } from 'react';
import styles from './component.module.scss';

export interface DropdownItemOptions {
  id: string;
  text: string;
  onClick: () => void;
}

export interface DropdownItem extends DropdownItemOptions {
  isSelected?: boolean;
}

interface DropdownProps {
  items: Array<DropdownItem>;
  ariaLabel: string;
  trigger: ReactNode;
}

export function Dropdown({ items, ariaLabel, trigger }: DropdownProps): ReactElement {
  return (
    <details className={styles.dropdown}>
      <summary className={styles.dropdown__trigger} aria-label={ariaLabel}>
        {trigger}
      </summary>
      <ul className={styles.dropdown__menu} role='menu'>
        {items.map((item) => (
          <li key={item.id} role='none'>
            <button
              type='button'
              role='menuitem'
              className={styles.dropdown__item}
              data-selected={item.isSelected || undefined}
              onClick={item.onClick}>
              {item.text}
            </button>
          </li>
        ))}
      </ul>
    </details>
  );
}
