import { Separator } from 'react-aria-components';
import { clsx } from 'clsx';
import type { ReactNode } from 'react';
import styles from './Divider.module.css';

export interface DividerProps {
  /**
   * Figma: Type. `line` full rule · `label` centered label (e.g. "أو") ·
   * `labelStart` label at the start (right in RTL) · `vertical` inline separator.
   */
  type?: 'line' | 'label' | 'labelStart' | 'vertical';
  /** Text shown in `label` / `labelStart` types. */
  children?: ReactNode;
  className?: string;
}

/** Separates content. Figma: `Divider`. */
export function Divider({ type = 'line', children, className }: DividerProps) {
  if (type === 'line' || type === 'vertical' || !children) {
    return (
      <Separator
        orientation={type === 'vertical' ? 'vertical' : 'horizontal'}
        className={clsx(styles.line, type === 'vertical' && styles.vertical, className)}
      />
    );
  }
  return (
    <div role="separator" data-type={type} className={clsx(styles.labelled, className)}>
      {type === 'label' && <span className={styles.rule} />}
      <span className={styles.text}>{children}</span>
      <span className={styles.rule} />
    </div>
  );
}
