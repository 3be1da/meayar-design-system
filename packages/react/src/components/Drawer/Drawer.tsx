import { ModalOverlay, Modal, Dialog, Heading, Button as AriaButton, DialogTrigger, type ModalOverlayProps } from 'react-aria-components';
import { clsx } from 'clsx';
import { RiCloseLine } from '@remixicon/react';
import type { ReactNode } from 'react';
import { Icon } from '../Icon/Icon';
import { useStrings } from '../../i18n/strings';
import styles from './Drawer.module.css';

/** Wraps a trigger and a Drawer: pressing the trigger opens it. */
export const DrawerTrigger = DialogTrigger;

export interface DrawerProps extends Omit<ModalOverlayProps, 'children' | 'className'> {
  title: ReactNode;
  /** Side of the screen, in reading terms: `start` is the right side in Arabic. Default `start`. */
  side?: 'start' | 'end';
  /** Width. Default 320px (Figma: 304). */
  width?: number | string;
  /** Sticky footer, e.g. buttons. A function receives `close`. */
  footer?: ReactNode | ((close: () => void) => ReactNode);
  children: ReactNode | ((close: () => void) => ReactNode);
  className?: string;
}

/**
 * Panel that slides in from the side, for navigation on mobile, filters, or details.
 * Traps focus, closes on Escape or a tap outside, restores focus. Figma: `Drawer`.
 */
export function Drawer({ title, side = 'start', width = 320, footer, children, isDismissable = true, className, ...rest }: DrawerProps) {
  const t = useStrings();
  return (
    <ModalOverlay {...rest} isDismissable={isDismissable} className={styles.overlay}>
      <Modal className={clsx(styles.panel, className)} data-side={side} style={{ width }}>
        <Dialog className={styles.dialog}>
          {({ close }) => (
            <>
              <header className={styles.header}>
                <Heading slot="title" className={styles.title}>
                  {title}
                </Heading>
                <AriaButton slot="close" className={styles.close} aria-label={t('close')}>
                  <Icon icon={RiCloseLine} size={20} />
                </AriaButton>
              </header>
              <div className={styles.body}>{typeof children === 'function' ? children(close) : children}</div>
              {footer && <footer className={styles.footer}>{typeof footer === 'function' ? footer(close) : footer}</footer>}
            </>
          )}
        </Dialog>
      </Modal>
    </ModalOverlay>
  );
}
