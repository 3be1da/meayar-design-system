import { Button as AriaButton } from 'react-aria-components';
import { clsx } from 'clsx';
import { RiArrowLeftLine, RiArrowRightLine } from '@remixicon/react';
import type { ReactNode } from 'react';
import { Icon } from '../Icon/Icon';
import { useStrings } from '../../i18n/strings';
import styles from './Pagination.module.css';

export interface PaginationProps {
  /** Current page, starting at 1. */
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
  /** Figma: Type. `default` shows page numbers · `minimal` shows "صفحة 2 من 10". */
  variant?: 'default' | 'minimal';
  /** Pages shown on each side of the current one. Default 1. */
  siblings?: number;
  /** Optional text at the end, e.g. "عرض 1–10 من 240 طلباً" (Figma: Showing…). */
  summary?: ReactNode;
  'aria-label'?: string;
  className?: string;
}

/** Builds [1, '…', 4, 5, 6, '…', 20] around the current page. */
export function pageRange(page: number, total: number, siblings = 1): (number | 'gap')[] {
  const out: (number | 'gap')[] = [];
  const start = Math.max(2, page - siblings);
  const end = Math.min(total - 1, page + siblings);
  out.push(1);
  if (start > 2) out.push('gap');
  for (let i = start; i <= end; i++) out.push(i);
  if (end < total - 1) out.push('gap');
  if (total > 1) out.push(total);
  return out;
}

/** Move between pages of results. Previous/Next arrows follow the reading direction. Figma: `Pagination`. */
export function Pagination({ page, totalPages, onChange, variant = 'default', siblings = 1, summary, className, ...rest }: PaginationProps) {
  const t = useStrings();
  const go = (p: number) => onChange(Math.min(totalPages, Math.max(1, p)));
  return (
    <nav aria-label={rest['aria-label'] ?? t('pagination')} className={clsx(styles.nav, className)} data-variant={variant}>
      <AriaButton className={clsx(styles.btn, styles.step)} isDisabled={page <= 1} onPress={() => go(page - 1)}>
        <Icon icon={RiArrowLeftLine} size={20} flipInRtl className={styles.prevIcon} />
        <span className={styles.stepText}>{t('previous')}</span>
      </AriaButton>

      {variant === 'default' ? (
        <ul className={styles.pages}>
          {pageRange(page, totalPages, siblings).map((p, i) =>
            p === 'gap' ? (
              <li key={`g${i}`} className={styles.gap} aria-hidden="true">
                …
              </li>
            ) : (
              <li key={p}>
                <AriaButton
                  className={clsx(styles.btn, styles.num)}
                  aria-current={p === page ? 'page' : undefined}
                  aria-label={`${t('page')} ${p}`}
                  onPress={() => go(p)}
                >
                  {p}
                </AriaButton>
              </li>
            ),
          )}
        </ul>
      ) : (
        <span className={styles.minimal} aria-live="polite">
          {t('page')} {page} / {totalPages}
        </span>
      )}

      <AriaButton className={clsx(styles.btn, styles.step)} isDisabled={page >= totalPages} onPress={() => go(page + 1)}>
        <span className={styles.stepText}>{t('next')}</span>
        <Icon icon={RiArrowRightLine} size={20} flipInRtl />
      </AriaButton>

      {summary && <span className={styles.summary}>{summary}</span>}
    </nav>
  );
}
