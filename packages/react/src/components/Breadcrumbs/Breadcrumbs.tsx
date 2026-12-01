import { Breadcrumbs as AriaBreadcrumbs, Breadcrumb, Link as AriaLink } from 'react-aria-components';
import { clsx } from 'clsx';
import { RiArrowRightSLine, RiHome5Line } from '@remixicon/react';
import type { ReactNode } from 'react';
import { Icon } from '../Icon/Icon';
import { useStrings } from '../../i18n/strings';
import styles from './Breadcrumbs.module.css';

export interface BreadcrumbItem {
  label: ReactNode;
  /** Omit on the last item: it is the current page. */
  href?: string;
}

export interface BreadcrumbsProps {
  /** From the home page to the current page. The last item is the current page. */
  items: BreadcrumbItem[];
  /** Figma: Icon. Shows a home icon on the first item. Default true. */
  homeIcon?: boolean;
  /** Called instead of following the link, for client-side routers. */
  onNavigate?: (href: string) => void;
  'aria-label'?: string;
  className?: string;
}

/** Where the current page sits in the site. Separators point in the reading direction. Figma: `Breadcrumb`. */
export function Breadcrumbs({ items, homeIcon = true, onNavigate, className, ...rest }: BreadcrumbsProps) {
  const t = useStrings();
  return (
    <nav aria-label={rest['aria-label'] ?? t('breadcrumbs')} className={clsx(styles.nav, className)}>
      <AriaBreadcrumbs className={styles.list}>
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <Breadcrumb key={i} className={styles.item}>
              <AriaLink
                href={last ? undefined : item.href}
                className={styles.link}
                onPress={onNavigate && item.href && !last ? () => onNavigate(item.href!) : undefined}
              >
                {i === 0 && homeIcon && <Icon icon={RiHome5Line} size={16} />}
                <span>{item.label}</span>
              </AriaLink>
              {!last && <Icon icon={RiArrowRightSLine} size={16} flipInRtl className={styles.sep} />}
            </Breadcrumb>
          );
        })}
      </AriaBreadcrumbs>
    </nav>
  );
}
