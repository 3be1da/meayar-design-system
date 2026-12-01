import {
  Tabs as AriaTabs,
  type TabsProps as AriaTabsProps,
  TabList as AriaTabList,
  type TabListProps as AriaTabListProps,
  Tab as AriaTab,
  type TabProps as AriaTabProps,
  TabPanel as AriaTabPanel,
  type TabPanelProps as AriaTabPanelProps,
} from 'react-aria-components';
import { clsx } from 'clsx';
import type { ReactNode } from 'react';
import { Icon, type RemixIcon } from '../Icon/Icon';
import styles from './Tabs.module.css';

export interface TabsProps extends Omit<AriaTabsProps, 'className'> {
  /** Figma: Style. `line` underline indicator · `pill` segmented. Default `line`. */
  variant?: 'line' | 'pill';
  className?: string;
}

/**
 * Switch between sections of content on the same page. Arrow keys move between tabs and
 * follow the reading direction in Arabic. Figma: `Tabs`.
 */
export function Tabs({ variant = 'line', className, ...rest }: TabsProps) {
  return <AriaTabs {...rest} data-variant={variant} className={clsx(styles.tabs, className)} />;
}

export function TabList<T extends object>({ className, ...rest }: Omit<AriaTabListProps<T>, 'className'> & { className?: string }) {
  return <AriaTabList {...rest} className={clsx(styles.list, className)} />;
}

export interface TabProps extends Omit<AriaTabProps, 'className' | 'children'> {
  icon?: RemixIcon;
  children: ReactNode;
  className?: string;
}

export function Tab({ icon, children, className, ...rest }: TabProps) {
  return (
    <AriaTab {...rest} className={clsx(styles.tab, className)}>
      {icon && <Icon icon={icon} size={20} />}
      <span>{children}</span>
    </AriaTab>
  );
}

export function TabPanel({ className, ...rest }: Omit<AriaTabPanelProps, 'className'> & { className?: string }) {
  return <AriaTabPanel {...rest} className={clsx(styles.panel, className)} />;
}
