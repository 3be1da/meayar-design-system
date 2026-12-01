import { RadioGroup, Radio, Label } from 'react-aria-components';
import { clsx } from 'clsx';
import { RiStarFill, RiStarHalfFill, RiStarLine } from '@remixicon/react';
import type { ReactNode } from 'react';
import { Icon } from '../Icon/Icon';
import { useStrings } from '../../i18n/strings';
import styles from './Rating.module.css';

export interface RatingProps {
  /** 0–5. Halves are shown in read-only mode (e.g. 4.5). */
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  /** Read-only display, e.g. an average. Default false. */
  isReadOnly?: boolean;
  isDisabled?: boolean;
  /** Figma: Size. MD 24 · SM 16. */
  size?: 'md' | 'sm';
  /** Figma: Label. Shows the number next to the stars (e.g. "4.5"). */
  showValue?: boolean;
  /** Number of reviews, e.g. 128 → "(128 تقييم)". */
  count?: number;
  /** Accessible name / visible label for an input rating. */
  label?: ReactNode;
  'aria-label'?: string;
  className?: string;
}

const STARS = [1, 2, 3, 4, 5];

/**
 * Star rating. Interactive mode is a radio group (arrow keys change the value);
 * read-only mode is announced as "4.5 من 5". Figma: `Rating`.
 */
export function Rating({ value, defaultValue, onChange, isReadOnly = false, isDisabled, size = 'md', showValue = false, count, label, className, ...rest }: RatingProps) {
  const t = useStrings();
  const px = size === 'md' ? 24 : 16;
  const extras = (v: number) =>
    (showValue || count != null) && (
      <span className={styles.extras}>
        {showValue && <span className={styles.value}>{v.toFixed(1)}</span>}
        {count != null && (
          <span className={styles.count}>
            ({count} {t('reviews')})
          </span>
        )}
      </span>
    );

  if (isReadOnly) {
    const v = value ?? defaultValue ?? 0;
    return (
      <div className={clsx(styles.rating, className)} data-size={size} role="img" aria-label={rest['aria-label'] ?? t('ratingOf').replace('{v}', String(v))}>
        <span className={styles.stars} aria-hidden="true">
          {STARS.map((s) => (
            <Icon
              key={s}
              icon={v >= s ? RiStarFill : v >= s - 0.5 ? RiStarHalfFill : RiStarLine}
              size={px}
              flipInRtl
              className={v >= s - 0.5 ? styles.filled : styles.empty}
            />
          ))}
        </span>
        {extras(v)}
      </div>
    );
  }

  return (
    <RadioGroup
      value={value != null ? String(value) : undefined}
      defaultValue={defaultValue != null ? String(defaultValue) : undefined}
      onChange={(v) => onChange?.(Number(v))}
      isDisabled={isDisabled}
      orientation="horizontal"
      aria-label={rest['aria-label']}
      className={clsx(styles.rating, styles.input, className)}
      data-size={size}
    >
      {({ state }) => {
        const current = Number(state.selectedValue ?? 0);
        return (
          <>
            {label && <Label className={styles.label}>{label}</Label>}
            <span className={styles.stars}>
              {STARS.map((s) => (
                <Radio key={s} value={String(s)} aria-label={t('starsOf').replace('{v}', String(s))} className={styles.star}>
                  <Icon icon={current >= s ? RiStarFill : RiStarLine} size={px} className={current >= s ? styles.filled : styles.empty} />
                </Radio>
              ))}
            </span>
            {extras(current)}
          </>
        );
      }}
    </RadioGroup>
  );
}
