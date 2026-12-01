import { clsx } from 'clsx';
import { RiCheckLine } from '@remixicon/react';
import type { ReactNode } from 'react';
import { Icon } from '../Icon/Icon';
import { useStrings } from '../../i18n/strings';
import styles from './Stepper.module.css';

export interface Step {
  title: ReactNode;
  description?: ReactNode;
}

export interface StepperProps {
  steps: Step[];
  /** Index of the current step, starting at 0. Steps before it are complete. */
  current: number;
  /** Figma: Orientation. Default `horizontal`; switches to vertical on narrow screens. */
  orientation?: 'horizontal' | 'vertical';
  'aria-label'?: string;
  className?: string;
}

/** Shows the stages of a multi-step form and where the user is. Figma: `Stepper`. */
export function Stepper({ steps, current, orientation = 'horizontal', className, ...rest }: StepperProps) {
  const t = useStrings();
  return (
    <ol className={clsx(styles.stepper, className)} data-orientation={orientation} aria-label={rest['aria-label']}>
      {steps.map((s, i) => {
        const state = i < current ? 'complete' : i === current ? 'current' : 'upcoming';
        return (
          <li key={i} className={styles.step} data-state={state} aria-current={state === 'current' ? 'step' : undefined}>
            <div className={styles.marker}>
              <span className={styles.dot}>
                {state === 'complete' ? <Icon icon={RiCheckLine} size={16} /> : <span>{i + 1}</span>}
              </span>
              {i < steps.length - 1 && <span className={styles.connector} />}
            </div>
            <div className={styles.texts}>
              <span className={styles.srOnly}>
                {t('step')} {i + 1}
                {state === 'complete' ? `، ${t('completed')}` : state === 'current' ? `، ${t('current')}` : ''}:{' '}
              </span>
              <span className={styles.title}>{s.title}</span>
              {s.description && <span className={styles.description}>{s.description}</span>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
