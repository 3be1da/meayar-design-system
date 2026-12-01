import {
  MenuTrigger,
  Menu,
  MenuItem as AriaMenuItem,
  type MenuItemProps as AriaMenuItemProps,
  MenuSection,
  Header,
  Popover,
  Separator,
  Keyboard,
  type Key,
  type PopoverProps,
} from 'react-aria-components';
import { clsx } from 'clsx';
import type { ReactElement, ReactNode } from 'react';
import { Icon, type RemixIcon } from '../Icon/Icon';
import styles from './DropdownMenu.module.css';

export interface DropdownMenuProps {
  /** The element that opens the menu, usually a `<Button>`. */
  trigger: ReactElement;
  /** Figma: Header. Optional title at the top of the menu. */
  header?: ReactNode;
  /** Called with the `id` of the chosen item. */
  onAction?: (key: Key) => void;
  placement?: PopoverProps['placement'];
  /** Accessible name of the menu. Defaults to the trigger's name. */
  'aria-label'?: string;
  children: ReactNode;
  className?: string;
}

/**
 * A list of actions that opens from a button. Built on React Aria `Menu`: arrow keys,
 * typeahead, Escape to close, focus returns to the trigger. Figma: `Dropdown Menu`.
 */
export function DropdownMenu({ trigger, header, onAction, placement = 'bottom end', children, className, ...rest }: DropdownMenuProps) {
  return (
    <MenuTrigger>
      {trigger}
      <Popover placement={placement} offset={6} className={clsx(styles.popover, className)}>
        <Menu onAction={onAction ? (key) => onAction(key) : undefined} className={styles.menu} aria-label={rest['aria-label']}>
          {header ? (
            <MenuSection>
              <Header className={styles.header}>{header}</Header>
              {children}
            </MenuSection>
          ) : (
            children
          )}
        </Menu>
      </Popover>
    </MenuTrigger>
  );
}

export interface MenuItemProps extends Omit<AriaMenuItemProps, 'className' | 'children'> {
  icon?: RemixIcon;
  /** Red text for delete and other destructive actions. */
  destructive?: boolean;
  /** Keyboard shortcut hint, e.g. "⌘D". */
  shortcut?: string;
  children: ReactNode;
}

export function MenuItem({ icon, destructive, shortcut, children, textValue, ...rest }: MenuItemProps) {
  return (
    <AriaMenuItem
      {...rest}
      textValue={textValue ?? (typeof children === 'string' ? children : undefined)}
      data-destructive={destructive || undefined}
      className={styles.item}
    >
      {icon && <Icon icon={icon} size={20} className={styles.icon} />}
      <span className={styles.text}>{children}</span>
      {shortcut && (
        <Keyboard className={styles.shortcut} dir="ltr">
          {shortcut}
        </Keyboard>
      )}
    </AriaMenuItem>
  );
}

/** A line between groups of menu items. */
export function MenuSeparator() {
  return <Separator className={styles.separator} />;
}
