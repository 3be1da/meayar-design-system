import { Link as AriaLink, Button as AriaButton } from 'react-aria-components';
import { clsx } from 'clsx';
import { useId, type ReactNode } from 'react';
import { Icon, type RemixIcon } from '../Icon/Icon';
import { Badge } from '../Badge/Badge';
import styles from './SideNavigation.module.css';

export interface SideNavItem {
  id: string;
  label: ReactNode;
  icon?: RemixIcon;
  /** Link target. Without it the item is a button that calls `onAction`. */
  href?: string;
  /** Count on the item, e.g. unread requests. */
  badge?: number;
  /** What the count means for screen readers, e.g. "34 طلباً جديداً". */
  badgeLabel?: string;
  isDisabled?: boolean;
}

export interface SideNavSection {
  /** Figma: Section Label ("الرئيسية", "الحساب"). */
  label?: ReactNode;
  items: SideNavItem[];
}

export interface SideNavigationProps {
  sections: SideNavSection[];
  /** `id` of the current page. Gets the Active style and `aria-current="page"`. */
  currentId?: string;
  /** Called for items without `href`. */
  onAction?: (id: string) => void;
  /** Name of the navigation landmark, e.g. "لوحة التحكم". */
  'aria-label': string;
  className?: string;
}

/**
 * Vertical navigation for dashboards and service portals, grouped into labelled sections.
 * Figma: `Side Navigation` and `.Side Navigation / Item` (Default, Hover, Active, Disabled).
 */
export function SideNavigation({ sections, currentId, onAction, className, ...rest }: SideNavigationProps) {
  const base = useId();
  return (
    <nav aria-label={rest['aria-label']} className={clsx(styles.nav, className)}>
      {sections.map((sec, i) => {
        const labelId = `${base}-s${i}`;
        return (
          <div key={i} className={styles.section}>
            {sec.label && (
              <p id={labelId} className={styles.sectionLabel}>
                {sec.label}
              </p>
            )}
            <ul className={styles.list} aria-labelledby={sec.label ? labelId : undefined}>
              {sec.items.map((it) => {
                const current = it.id === currentId;
                const content = (
                  <>
                    {it.icon && <Icon icon={it.icon} size={20} className={styles.icon} />}
                    <span className={styles.label}>{it.label}</span>
                    {it.badge !== undefined && it.badge > 0 && (
                      <Badge count={it.badge} variant="subtle" tone="error" label={it.badgeLabel} />
                    )}
                  </>
                );
                const common = {
                  className: styles.item,
                  isDisabled: it.isDisabled,
                  'data-current': current || undefined,
                };
                return (
                  <li key={it.id}>
                    {it.href ? (
                      <AriaLink {...common} href={it.href} aria-current={current ? 'page' : undefined}>
                        {content}
                      </AriaLink>
                    ) : (
                      <AriaButton {...common} aria-current={current ? 'page' : undefined} onPress={() => onAction?.(it.id)}>
                        {content}
                      </AriaButton>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </nav>
  );
}
