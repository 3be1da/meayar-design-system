import { Link as AriaLink } from 'react-aria-components';
import { clsx } from 'clsx';
import type { ReactNode } from 'react';
import { Icon, type RemixIcon } from '../Icon/Icon';
import styles from './Card.module.css';

export interface CardProps {
  title: ReactNode;
  description?: ReactNode;
  /** Image URL at the top (Figma: Image). */
  image?: string;
  imageAlt?: string;
  /** Icon in a tinted square (Figma: Icon). */
  icon?: RemixIcon;
  /** Small details with icons, e.g. author and date (Figma: Information). */
  meta?: { icon?: RemixIcon; label: ReactNode }[];
  /** Tags row (Figma: Tags). Pass `<Tag>` elements. */
  tags?: ReactNode;
  /** Buttons or a link at the bottom (Figma: Link / Two Buttons). */
  actions?: ReactNode;
  /** Makes the whole card a link. Don't combine with `actions`. */
  href?: string;
  /** Figma: Orientation. Default `vertical`. */
  orientation?: 'vertical' | 'horizontal';
  /** Figma: State = Disabled. */
  isDisabled?: boolean;
  /** Heading level of the title. Default 3. */
  headingLevel?: 2 | 3 | 4;
  /**
   * Extra content in the card body (a form, a list, a chart…). Rendered after the title and
   * description, before `meta`, `tags` and `actions`. The props above stay available, so simple
   * cards need no children at all.
   */
  children?: ReactNode;
  className?: string;
}

/**
 * Groups related content: image or icon, title, description, details and actions.
 * With `href`, the title becomes a link that covers the whole card. Figma: `Card`.
 */
export function Card({
  title,
  description,
  image,
  imageAlt = '',
  icon,
  meta,
  tags,
  actions,
  href,
  orientation = 'vertical',
  isDisabled = false,
  headingLevel = 3,
  children,
  className,
}: CardProps) {
  const H = `h${headingLevel}` as 'h3';
  return (
    <article
      className={clsx(styles.card, className)}
      data-orientation={orientation}
      data-interactive={href && !isDisabled ? true : undefined}
      data-disabled={isDisabled || undefined}
      aria-disabled={isDisabled || undefined}
    >
      {image && <img className={styles.image} src={image} alt={imageAlt} />}
      <div className={styles.content}>
        {icon && (
          <span className={styles.icon}>
            <Icon icon={icon} size={32} />
          </span>
        )}
        <div className={styles.texts}>
          <H className={styles.title}>
            {href && !isDisabled ? (
              <AriaLink href={href} className={styles.link}>
                {title}
              </AriaLink>
            ) : (
              title
            )}
          </H>
          {description && <p className={styles.description}>{description}</p>}
        </div>
        {children}
        {meta && meta.length > 0 && (
          <ul className={styles.meta}>
            {meta.map((m, i) => (
              <li key={i}>
                {m.icon && <Icon icon={m.icon} size={20} />}
                <span>{m.label}</span>
              </li>
            ))}
          </ul>
        )}
        {tags && <div className={styles.tags}>{tags}</div>}
        {actions && <div className={styles.actions}>{actions}</div>}
      </div>
    </article>
  );
}
