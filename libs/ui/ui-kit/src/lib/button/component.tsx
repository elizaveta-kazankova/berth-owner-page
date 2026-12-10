import clsx from 'clsx';
import { ButtonHTMLAttributes, ReactElement, ReactNode } from 'react';
import styles from './component.module.scss';

type ButtonVariant = 'solid' | 'bordered' | 'light';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  fullWidth?: boolean;
  startContent?: ReactNode;
}

export function Button({
  variant = 'solid',
  fullWidth,
  startContent,
  className,
  children,
  ...restProps
}: ButtonProps): ReactElement {
  return (
    <button
      className={clsx(styles.button, styles[`button_${variant}`], fullWidth && styles.button_full, className)}
      {...restProps}>
      {startContent}
      {children}
    </button>
  );
}
