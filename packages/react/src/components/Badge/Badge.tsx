import { clsx } from 'clsx';
import type { ReactNode } from 'react';
import { useLocale } from 'react-aria';
import styles from './Badge.module.css';

export interface BadgeProps {
  /** Number to show. `0` hides the badge unless `showZero`. Omit for a dot. */
  count?: number;
  /** Above this, shows "99+". Default 99. */
  max?: number;
  showZero?: boolean;
  /** `solid` (red circle, for icons) or `subtle` (light pill, for menus and lists). Default `solid`. */
  variant?: 'solid' | 'subtle';
  /** `error` for notifications, `brand` for neutral counts. Default `error`. */
  tone?: 'error' | 'brand' | 'neutral';
  /**
   * What the number means, read by screen readers, e.g. "3 إشعارات جديدة".
   * Without it the number is read alone.
   */
  label?: string;
  /** The element the badge sits on, e.g. an icon button. Without children the badge is inline. */
  children?: ReactNode;
  className?: string;
}

/**
 * A small count or dot, usually for unread notifications. Wrap an icon button to place it
 * on the top corner (the end corner: top-left in Arabic). Figma: notification-badge icon,
 * Side Navigation item badge.
 */
export function Badge({ count, max = 99, showZero, variant = 'solid', tone = 'error', label, children, className }: BadgeProps) {
  const { locale } = useLocale();
  const hidden = count !== undefined && count <= 0 && !showZero;
  const dot = count === undefined;
  const text = dot ? '' : count! > max ? `${new Intl.NumberFormat(locale).format(max)}+` : new Intl.NumberFormat(locale).format(count!);

  const badge = hidden ? null : (
    <span className={clsx(styles.badge, !children && className)} data-variant={variant} data-tone={tone} data-dot={dot || undefined}>
      <span aria-hidden={label ? true : undefined} dir="ltr">
        {text}
      </span>
      {label && <span className={styles.srOnly}>{label}</span>}
    </span>
  );
  if (!children) return badge;
  return (
    <span className={clsx(styles.anchor, className)}>
      {children}
      {badge && <span className={styles.position}>{badge}</span>}
    </span>
  );
}
