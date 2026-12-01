import { clsx } from 'clsx';
import { Button as AriaButton } from 'react-aria-components';
import { RiCloseLine } from '@remixicon/react';
import type { HTMLAttributes, ReactNode } from 'react';
import { Icon, type RemixIcon } from '../Icon/Icon';
import { useStrings } from '../../i18n/strings';
import styles from './Tag.module.css';

export type TagColor = 'gray' | 'primary' | 'green' | 'red' | 'yellow' | 'gold' | 'blue';

export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma: Hierarchy. Default `secondary`. */
  hierarchy?: 'filled' | 'secondary' | 'outlined';
  /** Figma: Color. Default `gray`. */
  color?: TagColor;
  /** Figma: Size. Large 28 · Medium 24 · Small 20. Default `md`. */
  size?: 'lg' | 'md' | 'sm';
  iconStart?: RemixIcon;
  iconEnd?: RemixIcon;
  /** Adds a remove (×) button at the end. */
  onRemove?: () => void;
  /** Accessible label for the remove button. Default: "إغلاق" / "Close". */
  removeLabel?: string;
  children: ReactNode;
}

const ICON = { lg: 16, md: 16, sm: 14 } as const;

/** Short status or category label. Figma: `Tag`. */
export function Tag({ hierarchy = 'secondary', color = 'gray', size = 'md', iconStart, iconEnd, onRemove, removeLabel, className, children, ...rest }: TagProps) {
  const t = useStrings();
  return (
    <span {...rest} data-hierarchy={hierarchy} data-color={color} data-size={size} className={clsx(styles.tag, className)}>
      {iconStart && <Icon icon={iconStart} size={ICON[size]} />}
      <span className={styles.label}>{children}</span>
      {iconEnd && !onRemove && <Icon icon={iconEnd} size={ICON[size]} />}
      {onRemove && (
        <AriaButton className={styles.remove} onPress={onRemove} aria-label={removeLabel ?? t('close')}>
          <Icon icon={RiCloseLine} size={ICON[size]} />
        </AriaButton>
      )}
    </span>
  );
}
