import { clsx } from 'clsx';
import { Button as AriaButton } from 'react-aria-components';
import { RiCloseLine } from '@remixicon/react';
import type { HTMLAttributes, ReactNode } from 'react';
import { Icon, type RemixIcon } from '../Icon/Icon';
import { useStrings } from '../../i18n/strings';
import styles from './Alert.module.css';

export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /**
   * Color scheme. `inverse` matches the Figma component (dark bar, white text).
   * `brand`, `subtle` and `neutral` use the `Alerts/Background/*` tokens.
   */
  variant?: 'inverse' | 'brand' | 'subtle' | 'neutral';
  /** Leading icon (Figma: Icon). */
  icon?: RemixIcon;
  /** Actions, usually one or two `<Button size="md">` (Figma: Primary / Secondary Button). */
  actions?: ReactNode;
  /** Shows a close button (Figma: Close). */
  onClose?: () => void;
  /** Announce immediately to screen readers (role="alert"). Use only for urgent messages. Default false → role="status". */
  urgent?: boolean;
  children: ReactNode;
}

/** Page-level message bar. Figma: `Alert`. */
export function Alert({ variant = 'inverse', icon, actions, onClose, urgent = false, className, children, ...rest }: AlertProps) {
  const t = useStrings();
  return (
    <div {...rest} role={urgent ? 'alert' : 'status'} data-variant={variant} className={clsx(styles.alert, className)}>
      <div className={styles.text}>
        {icon && <Icon icon={icon} size={20} />}
        <div className={styles.message}>{children}</div>
      </div>
      {(actions || onClose) && (
        <div className={styles.end}>
          {actions}
          {onClose && (
            <AriaButton className={styles.close} onPress={onClose} aria-label={t('close')}>
              <Icon icon={RiCloseLine} size={20} />
            </AriaButton>
          )}
        </div>
      )}
    </div>
  );
}
