import { clsx } from 'clsx';
import { RiArrowUpLine, RiArrowDownLine } from '@remixicon/react';
import type { ReactNode } from 'react';
import { Icon, type RemixIcon } from '../Icon/Icon';
import styles from './Stat.module.css';

export interface StatProps {
  /** Figma: Overline. What the number measures, e.g. "الطلبات المكتملة". */
  label: ReactNode;
  /** The number, already formatted, e.g. "12,480" or "98%". */
  value: ReactNode;
  /** Figma: Description. Context, e.g. "منذ بداية العام". */
  description?: ReactNode;
  /** Figma: Leading Icon. */
  icon?: RemixIcon;
  /** Figma: Badge. Change vs a previous period, e.g. { value: '12%', direction: 'up' }. */
  change?: { value: ReactNode; direction: 'up' | 'down'; /** Is this change good? Default: up is good. */ positive?: boolean };
  /** Figma: Size. Default `lg`. */
  size?: 'sm' | 'lg';
  className?: string;
}

/** A key figure with its label and trend. Figma: `Stat`. */
export function Stat({ label, value, description, icon, change, size = 'lg', className }: StatProps) {
  const good = change ? (change.positive ?? change.direction === 'up') : true;
  return (
    <div className={clsx(styles.stat, className)} data-size={size}>
      {icon && (
        <span className={styles.icon}>
          <Icon icon={icon} size={24} />
        </span>
      )}
      <div className={styles.body}>
        <div className={styles.texts}>
          <span className={styles.label}>{label}</span>
          <span className={styles.value}>{value}</span>
          {description && <span className={styles.description}>{description}</span>}
        </div>
        {change && (
          <span className={styles.change} data-good={good || undefined}>
            <Icon icon={change.direction === 'up' ? RiArrowUpLine : RiArrowDownLine} size={14} />
            <span dir="ltr">{change.value}</span>
          </span>
        )}
      </div>
    </div>
  );
}
