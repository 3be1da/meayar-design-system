import { ProgressBar as AriaProgressBar, Label } from 'react-aria-components';
import { clsx } from 'clsx';
import type { ReactNode } from 'react';
import styles from './Progress.module.css';

export interface ProgressProps {
  /** 0–100 by default (see `minValue` / `maxValue`). */
  value: number;
  minValue?: number;
  maxValue?: number;
  /** Visible label above the bar (Figma: Label). Required unless you pass `aria-label`. */
  label?: ReactNode;
  'aria-label'?: string;
  /** Show the percentage under the bar (Figma: Trail Element). Default true. */
  showValue?: boolean;
  /** Custom text instead of the percentage, e.g. "3 من 5 مستندات". */
  valueLabel?: string;
  /** Figma: Progress / Bar or Progress / Circle. Default `bar`. */
  variant?: 'bar' | 'circle';
  /** Circle size (Figma: XS 32 · SM 48 · M 64 · L 96 · XL 128). */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const CIRCLE = { xs: 32, sm: 48, md: 64, lg: 96, xl: 128 } as const;

/** How much of a task is done. Announced as a percentage to screen readers. Figma: `Progress`. */
export function Progress({ value, minValue = 0, maxValue = 100, label, showValue = true, valueLabel, variant = 'bar', size = 'md', className, ...rest }: ProgressProps) {
  return (
    <AriaProgressBar
      value={value}
      minValue={minValue}
      maxValue={maxValue}
      valueLabel={valueLabel}
      aria-label={rest['aria-label']}
      className={clsx(styles.root, className)}
      data-variant={variant}
    >
      {({ percentage = 0, valueText }) =>
        variant === 'bar' ? (
          <>
            {label && <Label className={styles.label}>{label}</Label>}
            <div className={styles.track}>
              <div className={styles.fill} style={{ width: `${percentage}%` }} />
            </div>
            {showValue && <span className={styles.value}>{valueText}</span>}
          </>
        ) : (
          <>
            <Circle px={CIRCLE[size]} percentage={percentage} text={showValue ? valueText : undefined} />
            {label && <Label className={styles.label}>{label}</Label>}
          </>
        )
      }
    </AriaProgressBar>
  );
}

function Circle({ px, percentage, text }: { px: number; percentage: number; text?: string }) {
  const stroke = Math.max(4, px / 10);
  const r = (px - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <span className={styles.circle} style={{ width: px, height: px }}>
      <svg width={px} height={px} viewBox={`0 0 ${px} ${px}`} aria-hidden="true">
        <circle className={styles.circleTrack} cx={px / 2} cy={px / 2} r={r} strokeWidth={stroke} fill="none" />
        <circle
          className={styles.circleFill}
          cx={px / 2}
          cy={px / 2}
          r={r}
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - percentage / 100)}
        />
      </svg>
      {text && px >= 48 && (
        <span className={styles.circleText} style={{ fontSize: px >= 96 ? 20 : px >= 64 ? 14 : 12 }}>
          {text}
        </span>
      )}
    </span>
  );
}
