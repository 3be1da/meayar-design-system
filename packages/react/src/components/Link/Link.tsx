import { Link as AriaLink, type LinkProps as AriaLinkProps } from 'react-aria-components';
import { clsx } from 'clsx';
import { RiExternalLinkLine } from '@remixicon/react';
import type { ReactNode } from 'react';
import { Icon, type RemixIcon } from '../Icon/Icon';
import styles from './Link.module.css';

export interface LinkProps extends Omit<AriaLinkProps, 'className' | 'children'> {
  /** Text size. `sm` 14 · `md` 16 · `lg` 18. Default `md`. */
  size?: 'sm' | 'md' | 'lg';
  /** Opens in a new tab with `rel="noopener noreferrer"` and an external-link icon. */
  external?: boolean;
  iconStart?: RemixIcon;
  className?: string;
  children: ReactNode;
}

/**
 * Inline navigation link. Colors from the `Link/*` component tokens (default, hover, visited, disabled).
 * Note: the Link component itself is not in the Figma file yet — only its tokens are.
 */
export function Link({ size = 'md', external = false, iconStart, className, children, ...rest }: LinkProps) {
  const iconSize = size === 'sm' ? 16 : 20;
  return (
    <AriaLink
      {...rest}
      target={external ? '_blank' : rest.target}
      rel={external ? 'noopener noreferrer' : rest.rel}
      data-size={size}
      className={clsx(styles.link, className)}
    >
      {iconStart && <Icon icon={iconStart} size={iconSize} />}
      <span>{children}</span>
      {external && <Icon icon={RiExternalLinkLine} size={iconSize} flipInRtl />}
    </AriaLink>
  );
}
