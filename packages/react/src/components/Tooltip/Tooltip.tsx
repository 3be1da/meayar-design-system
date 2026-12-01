import {
  TooltipTrigger,
  Tooltip as AriaTooltip,
  OverlayArrow,
  type TooltipProps as AriaTooltipProps,
} from 'react-aria-components';
import { clsx } from 'clsx';
import type { ReactElement, ReactNode } from 'react';
import styles from './Tooltip.module.css';

export interface TooltipProps {
  /** The element that shows the tooltip on hover and keyboard focus. Must be focusable (Button, Link, …). */
  children: ReactElement;
  /** Main text (Figma: "This is a tooltip", Text sm/Medium). */
  title: ReactNode;
  /** Supporting text (Figma: Supporting Text, Text xs/Regular). */
  description?: ReactNode;
  /** Optional content under the text, e.g. a small button (Figma: CTA). Tooltips with interactive content should be a Popover instead. */
  footer?: ReactNode;
  /** Figma: Pointer Direction (where the tooltip sits relative to the trigger). Uses logical start/end in RTL. */
  placement?: AriaTooltipProps['placement'];
  /** Delay before opening, ms. Default 500. */
  delay?: number;
  /** Controlled open state. */
  isOpen?: boolean;
  /** Initially open (uncontrolled). */
  defaultOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
  className?: string;
}

/**
 * Short hint on hover/focus. Built on React Aria `TooltipTrigger`: opens on keyboard focus,
 * closes on Escape, flips to stay on screen. Figma: `Tooltip`.
 */
export function Tooltip({ children, title, description, footer, placement = 'top', delay = 500, isOpen, defaultOpen, onOpenChange, className }: TooltipProps) {
  return (
    <TooltipTrigger delay={delay} isOpen={isOpen} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      {children}
      <AriaTooltip placement={placement} offset={10} className={clsx(styles.tooltip, className)}>
        <OverlayArrow className={styles.arrow}>
          <svg width={16} height={8} viewBox="0 0 16 8" aria-hidden="true">
            <path d="M0 0 L8 8 L16 0" />
          </svg>
        </OverlayArrow>
        <div className={styles.title}>{title}</div>
        {description && <div className={styles.description}>{description}</div>}
        {footer && <div className={styles.footer}>{footer}</div>}
      </AriaTooltip>
    </TooltipTrigger>
  );
}
