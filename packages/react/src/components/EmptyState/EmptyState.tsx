import { clsx } from 'clsx';
import { RiInboxLine, RiSearchLine, RiErrorWarningLine } from '@remixicon/react';
import type { ReactNode } from 'react';
import { Icon, type RemixIcon } from '../Icon/Icon';
import { useStrings } from '../../i18n/strings';
import styles from './EmptyState.module.css';

export interface EmptyStateProps {
  /** Figma: Type. Sets the default icon, title and colors. Default `no-data`. */
  type?: 'no-data' | 'no-results' | 'error';
  /** Defaults to a built-in Arabic/English title for the type. */
  title?: ReactNode;
  /** What happened and what the user can do next. */
  description?: ReactNode;
  icon?: RemixIcon;
  /** Buttons (Figma: Primary / Secondary Action). */
  actions?: ReactNode;
  /** Heading level of the title. Default 3. */
  headingLevel?: 2 | 3 | 4;
  className?: string;
}

const ICONS = { 'no-data': RiInboxLine, 'no-results': RiSearchLine, error: RiErrorWarningLine };

/** What to show when there's nothing to show: no data yet, no search results, or an error. Figma: `Empty State`. */
export function EmptyState({ type = 'no-data', title, description, icon, actions, headingLevel = 3, className }: EmptyStateProps) {
  const t = useStrings();
  const H = `h${headingLevel}` as 'h3';
  const defaultTitle = type === 'error' ? t('errorTitle') : type === 'no-results' ? t('noResults') : t('noData');
  return (
    <div className={clsx(styles.empty, className)} data-type={type} role={type === 'error' ? 'alert' : undefined}>
      <span className={styles.icon}>
        <Icon icon={icon ?? ICONS[type]} size={32} />
      </span>
      <div className={styles.texts}>
        <H className={styles.title}>{title ?? defaultTitle}</H>
        {description && <p className={styles.description}>{description}</p>}
      </div>
      {actions && <div className={styles.actions}>{actions}</div>}
    </div>
  );
}
