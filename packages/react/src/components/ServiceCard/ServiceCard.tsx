import { Link as AriaLink } from 'react-aria-components';
import { clsx } from 'clsx';
import { RiArrowLeftLine } from '@remixicon/react';
import type { ReactNode } from 'react';
import { Icon, type RemixIcon } from '../Icon/Icon';
import { useStrings } from '../../i18n/strings';
import styles from './ServiceCard.module.css';

export interface ServiceCardProps {
  icon: RemixIcon;
  title: ReactNode;
  /** Figma: Description. */
  description?: ReactNode;
  /** Category tag at the top end (Figma: Tag), e.g. "الأحوال المدنية". */
  category?: ReactNode;
  /** Figma: Meta. Up to three facts: duration, fee, channel. */
  meta?: { icon: RemixIcon; label: ReactNode }[];
  /** Link to the service. The whole card is clickable. */
  href?: string;
  /** Footer link text. Default "ابدأ الخدمة" / "Start service". */
  cta?: ReactNode;
  /** Figma: State = Disabled, e.g. a service that is temporarily unavailable. */
  isDisabled?: boolean;
  headingLevel?: 2 | 3 | 4;
  className?: string;
}

/** A government service in a catalogue: what it is, how long, how much, where. Figma: `Service Card`. */
export function ServiceCard({ icon, title, description, category, meta, href, cta, isDisabled = false, headingLevel = 3, className }: ServiceCardProps) {
  const t = useStrings();
  const H = `h${headingLevel}` as 'h3';
  const interactive = !!href && !isDisabled;
  return (
    <article className={clsx(styles.card, className)} data-interactive={interactive || undefined} data-disabled={isDisabled || undefined}>
      <div className={styles.top}>
        <span className={styles.icon}>
          <Icon icon={icon} size={24} />
        </span>
        {category && <span className={styles.category}>{category}</span>}
      </div>
      <div className={styles.texts}>
        <H className={styles.title}>
          {interactive ? (
            <AriaLink href={href} className={styles.link}>
              {title}
            </AriaLink>
          ) : (
            title
          )}
        </H>
        {description && <p className={styles.description}>{description}</p>}
      </div>
      {meta && meta.length > 0 && (
        <ul className={styles.meta}>
          {meta.map((m, i) => (
            <li key={i}>
              <Icon icon={m.icon} size={16} />
              <span>{m.label}</span>
            </li>
          ))}
        </ul>
      )}
      {href && (
        <div className={styles.footer} aria-hidden="true">
          <span>{cta ?? t('startService')}</span>
          <Icon icon={RiArrowLeftLine} size={18} className={styles.arrow} />
        </div>
      )}
    </article>
  );
}
