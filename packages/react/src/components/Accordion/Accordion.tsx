import {
  DisclosureGroup,
  type DisclosureGroupProps,
  Disclosure,
  type DisclosureProps,
  DisclosurePanel,
  Heading,
  Button as AriaButton,
} from 'react-aria-components';
import { clsx } from 'clsx';
import { RiArrowDownSLine } from '@remixicon/react';
import type { ReactNode } from 'react';
import { Icon, type RemixIcon } from '../Icon/Icon';
import styles from './Accordion.module.css';

export interface AccordionProps extends Omit<DisclosureGroupProps, 'className'> {
  /** Figma: Separator. Lines between items. Default true. */
  separators?: boolean;
  className?: string;
}

/**
 * Collapsible sections, e.g. FAQs. Built on React Aria `DisclosureGroup`.
 * Pass `allowsMultipleExpanded` to open several at once. Figma: `Accordion`.
 */
export function Accordion({ separators = true, className, ...rest }: AccordionProps) {
  return <DisclosureGroup {...rest} data-separators={separators || undefined} className={clsx(styles.accordion, className)} />;
}

export interface AccordionItemProps extends Omit<DisclosureProps, 'className' | 'children'> {
  /** Header text (Figma: Label, Text md/Bold). */
  title: ReactNode;
  /** Figma: Leading Icon. */
  icon?: RemixIcon;
  /** Heading level for the title, to fit the page outline. Default 3. */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  children: ReactNode;
  className?: string;
}

export function AccordionItem({ title, icon, headingLevel = 3, children, className, ...rest }: AccordionItemProps) {
  return (
    <Disclosure {...rest} className={clsx(styles.item, className)}>
      <Heading level={headingLevel} className={styles.heading}>
        <AriaButton slot="trigger" className={styles.trigger}>
          {icon && <Icon icon={icon} size={20} className={styles.icon} />}
          <span className={styles.title}>{title}</span>
          <Icon icon={RiArrowDownSLine} size={20} className={styles.chevron} />
        </AriaButton>
      </Heading>
      <DisclosurePanel className={styles.panel}>
        <div className={styles.content}>{children}</div>
      </DisclosurePanel>
    </Disclosure>
  );
}
