import {
  ToggleButtonGroup,
  type ToggleButtonGroupProps,
  ToggleButton,
  type ToggleButtonProps,
} from 'react-aria-components';
import { clsx } from 'clsx';
import type { ReactNode } from 'react';
import { Icon, type RemixIcon } from '../Icon/Icon';
import styles from './ButtonGroup.module.css';

export interface ButtonGroupProps extends Omit<ToggleButtonGroupProps, 'className'> {
  /** Figma: Style. Default `outlined`. */
  variant?: 'outlined' | 'secondary';
  /** Size of the buttons. Default `md` (44px, matches Button MD). */
  size?: 'sm' | 'md';
  /** Stretch the buttons to fill the width. */
  fullWidth?: boolean;
  className?: string;
}

/**
 * Joined buttons for picking one view or filter (or several, with `selectionMode="multiple"`).
 * Arrow keys move between options. Figma: `Button Group`.
 */
export function ButtonGroup({ variant = 'outlined', size = 'md', fullWidth, className, selectionMode = 'single', disallowEmptySelection, ...rest }: ButtonGroupProps) {
  return (
    <ToggleButtonGroup
      {...rest}
      selectionMode={selectionMode}
      // Single choice can't be emptied by default (a view switcher always has a view); multiple can.
      disallowEmptySelection={disallowEmptySelection ?? selectionMode === 'single'}
      data-variant={variant}
      data-size={size}
      data-full={fullWidth || undefined}
      className={clsx(styles.group, className)}
    />
  );
}

export interface ButtonGroupItemProps extends Omit<ToggleButtonProps, 'className' | 'children'> {
  icon?: RemixIcon;
  /** Icon only: pass `aria-label`. */
  children?: ReactNode;
  className?: string;
}

export function ButtonGroupItem({ icon, children, className, ...rest }: ButtonGroupItemProps) {
  return (
    <ToggleButton {...rest} className={clsx(styles.item, className)} data-icon-only={!children || undefined}>
      {icon && <Icon icon={icon} size={20} />}
      {children && <span>{children}</span>}
    </ToggleButton>
  );
}
