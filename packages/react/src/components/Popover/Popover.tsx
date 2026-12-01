import {
  DialogTrigger,
  Popover as AriaPopover,
  Dialog,
  Heading,
  OverlayArrow,
  Button as AriaButton,
  type PopoverProps as AriaPopoverProps,
} from 'react-aria-components';
import { clsx } from 'clsx';
import { RiCloseLine } from '@remixicon/react';
import type { ReactNode } from 'react';
import { Icon } from '../Icon/Icon';
import { useStrings } from '../../i18n/strings';
import styles from './Popover.module.css';

/** Wraps a trigger and a Popover: pressing the trigger opens it. */
export const PopoverTrigger = DialogTrigger;

export interface PopoverProps extends Omit<AriaPopoverProps, 'children' | 'className'> {
  title?: ReactNode;
  /** Show a close button in the corner. Default true when there is a title. */
  showClose?: boolean;
  /** Small pointer towards the trigger. Default true. */
  showArrow?: boolean;
  /** Default 320px. */
  width?: number | string;
  /** Accessible name when there is no visible title. */
  'aria-label'?: string;
  children: ReactNode | ((close: () => void) => ReactNode);
  className?: string;
}

/**
 * Interactive content that opens next to a button: a short form, filters, a help note with a link.
 * Unlike Tooltip it can hold buttons and links, and it opens on press, not hover.
 * Focus moves inside and returns to the trigger when closed. Figma: Popover color tokens.
 *
 * ```tsx
 * <PopoverTrigger>
 *   <Button>تفاصيل</Button>
 *   <Popover title="رسوم الخدمة">…</Popover>
 * </PopoverTrigger>
 * ```
 */
export function Popover({
  title,
  showClose,
  showArrow = true,
  width = 320,
  children,
  className,
  placement = 'bottom',
  offset = 10,
  'aria-label': ariaLabel,
  ...rest
}: PopoverProps) {
  const t = useStrings();
  const close = showClose ?? !!title;
  return (
    <AriaPopover {...rest} placement={placement} offset={offset} className={clsx(styles.popover, className)} style={{ width }}>
      {showArrow && (
        <OverlayArrow className={styles.arrow}>
          <svg width={14} height={8} viewBox="0 0 14 8" aria-hidden>
            <path d="M0 0 L7 7 L14 0" />
          </svg>
        </OverlayArrow>
      )}
      <Dialog className={styles.dialog} aria-label={title ? undefined : ariaLabel}>
        {({ close: closeFn }) => (
          <>
            {(title || close) && (
              <div className={styles.header}>
                {title && (
                  <Heading slot="title" className={styles.title}>
                    {title}
                  </Heading>
                )}
                {close && (
                  <AriaButton slot="close" className={styles.close} aria-label={t('close')}>
                    <Icon icon={RiCloseLine} size={18} />
                  </AriaButton>
                )}
              </div>
            )}
            <div className={styles.body}>{typeof children === 'function' ? children(closeFn) : children}</div>
          </>
        )}
      </Dialog>
    </AriaPopover>
  );
}
