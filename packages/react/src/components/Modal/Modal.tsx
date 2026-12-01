import {
  ModalOverlay,
  Modal as AriaModal,
  Dialog,
  Heading,
  Button as AriaButton,
  DialogTrigger,
  type ModalOverlayProps,
} from 'react-aria-components';
import { clsx } from 'clsx';
import { RiCloseLine } from '@remixicon/react';
import type { ReactNode } from 'react';
import { Icon, type RemixIcon } from '../Icon/Icon';
import { useStrings } from '../../i18n/strings';
import styles from './Modal.module.css';

/** Wraps a trigger (usually a Button) and a Modal: pressing the trigger opens it. */
export const ModalTrigger = DialogTrigger;

export interface ModalProps extends Omit<ModalOverlayProps, 'children' | 'className'> {
  /** Heading (Figma: modal heading, Text lg/Medium). */
  title: ReactNode;
  /** Supporting text under the title (Figma: Description). */
  description?: ReactNode;
  /** Icon in a circle above the title (Figma: Icon). */
  icon?: RemixIcon;
  /** Icon color. `danger` for destructive confirmations. */
  tone?: 'brand' | 'danger';
  /** Figma: Style. `vertical` stacks full-width buttons; `horizontal` puts them side by side at the end. */
  layout?: 'vertical' | 'horizontal';
  /** Buttons (Figma: Actions). A function receives `close`. */
  actions?: ReactNode | ((close: () => void) => ReactNode);
  /** Body content between the description and the actions. */
  children?: ReactNode | ((close: () => void) => ReactNode);
  /** Width. `sm` 384px (Figma) · `md` 520px · `lg` 720px. */
  size?: 'sm' | 'md' | 'lg';
  /** Show the × close button. Default true. */
  showClose?: boolean;
  /** `alertdialog` for confirmations that need an answer. Default `dialog`. */
  role?: 'dialog' | 'alertdialog';
  className?: string;
}

/**
 * Dialog over the page. Built on React Aria `Modal`: traps focus, closes on Escape,
 * restores focus to the trigger, and hides the page from screen readers while open.
 * Figma: `Modal`.
 */
export function Modal({
  title,
  description,
  icon,
  tone = 'brand',
  layout = 'vertical',
  actions,
  children,
  size = 'sm',
  showClose = true,
  role = 'dialog',
  isDismissable = true,
  className,
  ...rest
}: ModalProps) {
  const t = useStrings();
  return (
    <ModalOverlay {...rest} isDismissable={isDismissable} className={styles.overlay}>
      <AriaModal className={clsx(styles.modal, className)} data-size={size}>
        <Dialog role={role} className={styles.dialog} data-layout={layout}>
          {({ close }) => (
            <>
              {showClose && (
                <AriaButton slot="close" className={styles.close} aria-label={t('close')}>
                  <Icon icon={RiCloseLine} size={20} />
                </AriaButton>
              )}
              <div className={styles.head}>
                {icon && (
                  <span className={styles.icon} data-tone={tone}>
                    <Icon icon={icon} size={24} />
                  </span>
                )}
                <div className={styles.texts}>
                  <Heading slot="title" className={styles.title}>
                    {title}
                  </Heading>
                  {description && <p className={styles.description}>{description}</p>}
                </div>
              </div>
              {children && <div className={styles.body}>{typeof children === 'function' ? children(close) : children}</div>}
              {actions && <div className={styles.actions}>{typeof actions === 'function' ? actions(close) : actions}</div>}
            </>
          )}
        </Dialog>
      </AriaModal>
    </ModalOverlay>
  );
}
