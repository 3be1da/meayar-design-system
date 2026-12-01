import { ProgressBar, Label } from 'react-aria-components';
import { clsx } from 'clsx';
import { useStrings } from '../../i18n/strings';
import styles from './Spinner.module.css';

export interface SpinnerProps {
  /** Figma: Size. SM 16 · MD 24 · LG 40. */
  size?: 'sm' | 'md' | 'lg';
  /** Figma: Color. `brand` on light surfaces, `inverse` on dark/brand surfaces, `current` follows text color. */
  color?: 'brand' | 'inverse' | 'current';
  /** Visible label next to the spinner (Figma: Label). */
  label?: string;
  /** Accessible name when there is no visible label. Default: "جارٍ التحميل" / "Loading". */
  'aria-label'?: string;
  className?: string;
}

const SIZE = { sm: 16, md: 24, lg: 40 } as const;

export function Spinner({ size = 'md', color = 'brand', label, className, ...rest }: SpinnerProps) {
  const t = useStrings();
  const px = SIZE[size];
  const stroke = px * 0.125; // Figma ring inner radius 0.75 → thickness 12.5% of size
  const r = (px - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <ProgressBar
      isIndeterminate
      aria-label={label ? undefined : (rest['aria-label'] ?? t('loading'))}
      className={clsx(styles.root, styles[color], className)}
    >
      <svg className={styles.ring} width={px} height={px} viewBox={`0 0 ${px} ${px}`} aria-hidden="true">
        <circle className={styles.track} cx={px / 2} cy={px / 2} r={r} strokeWidth={stroke} fill="none" />
        <circle
          className={styles.indicator}
          cx={px / 2}
          cy={px / 2}
          r={r}
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={`${c / 3} ${c}`}
        />
      </svg>
      {label && <Label className={styles.label}>{label}</Label>}
    </ProgressBar>
  );
}
