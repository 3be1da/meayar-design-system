import { clsx } from 'clsx';
import type { CSSProperties } from 'react';
import styles from './Skeleton.module.css';

export interface SkeletonProps {
  /** `text` lines · `block` rectangle · `circle` avatar · `card` preset (Figma: Type = Card). */
  variant?: 'text' | 'block' | 'circle' | 'card';
  /** Number of lines for `text`. The last line is shorter. Default 3. */
  lines?: number;
  width?: CSSProperties['width'];
  height?: CSSProperties['height'];
  className?: string;
}

/**
 * Placeholder shapes while content loads. Hidden from screen readers; put
 * `aria-busy="true"` on the region that is loading. Figma: `Skeleton`.
 */
export function Skeleton({ variant = 'text', lines = 3, width, height, className }: SkeletonProps) {
  if (variant === 'card') {
    return (
      <div className={clsx(styles.card, className)} style={{ width }} aria-hidden="true">
        <span className={styles.block} style={{ height: 160 }} data-light />
        <span className={styles.block} style={{ height: 20, width: '70%' }} />
        <span className={styles.lines}>
          <span className={styles.block} style={{ height: 12 }} />
          <span className={styles.block} style={{ height: 12 }} />
          <span className={styles.block} style={{ height: 12, width: '56%' }} />
        </span>
        <span className={styles.block} style={{ height: 36, width: 120 }} />
      </div>
    );
  }
  if (variant === 'text') {
    return (
      <span className={clsx(styles.lines, className)} style={{ width }} aria-hidden="true">
        {Array.from({ length: lines }, (_, i) => (
          <span key={i} className={styles.block} style={{ height: 12, width: i === lines - 1 && lines > 1 ? '60%' : '100%' }} />
        ))}
      </span>
    );
  }
  return (
    <span
      className={clsx(styles.block, variant === 'circle' && styles.circle, className)}
      style={{ width: width ?? (variant === 'circle' ? 40 : '100%'), height: height ?? (variant === 'circle' ? 40 : 80) }}
      aria-hidden="true"
    />
  );
}
