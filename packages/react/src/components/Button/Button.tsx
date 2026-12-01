import {
  Button as AriaButton,
  type ButtonProps as AriaButtonProps,
  Link as AriaLink,
  type LinkProps as AriaLinkProps,
  composeRenderProps,
} from 'react-aria-components';
import { clsx } from 'clsx';
import { forwardRef, type ReactNode, type Ref } from 'react';
import { Icon, type RemixIcon } from '../Icon/Icon';
import { Spinner } from '../Spinner/Spinner';
import styles from './Button.module.css';

export type ButtonSize = 'xl' | 'lg' | 'md' | 'sm' | 'xs';
export type ButtonColor = 'brand' | 'gray';
export type ButtonHierarchy = 'primary' | 'secondary' | 'outlined' | 'link';

export interface ButtonProps extends Omit<AriaButtonProps, 'children' | 'className'> {
  /** Figma: Size. XL 60 · LG 48 · MD 44 · SM 32 · XS 26 (px height). Default `md`. */
  size?: ButtonSize;
  /** Figma: Color. Default `brand`. */
  color?: ButtonColor;
  /** Figma: Hierarchy. Default `primary`. */
  hierarchy?: ButtonHierarchy;
  /**
   * Icon before the text (Figma: Icon Left in LTR / Icon Right in RTL).
   * Uses logical start, so it sits on the right in Arabic automatically.
   */
  iconStart?: RemixIcon;
  /** Icon after the text (Figma: Icon Right in LTR). */
  iconEnd?: RemixIcon;
  /** Mirror directional icons (arrows, chevrons) in RTL. Default true for `iconEnd`, false for `iconStart`. */
  flipIconsInRtl?: boolean;
  /** Figma: Icon Only = Yes. Renders `iconStart` alone; `aria-label` is required. */
  iconOnly?: boolean;
  /** Shows a spinner and blocks presses while keeping focus (React Aria `isPending`). Ignored when `href` is set. */
  isPending?: boolean;
  /** Stretch to the container width. */
  fullWidth?: boolean;
  /**
   * Renders a link styled as a button. Use it instead of wrapping a Button in an `<a>`
   * (a link inside a button is invalid and breaks keyboard use). With a React Aria
   * `RouterProvider` in the app, client-side routing is used automatically.
   */
  href?: string;
  /** Link target, when `href` is set. */
  target?: string;
  /** Link rel, when `href` is set. */
  rel?: string;
  className?: string;
  children?: ReactNode;
}

const ICON_SIZE: Record<ButtonSize, number> = { xl: 24, lg: 20, md: 20, sm: 16, xs: 14 };
const SPINNER_SIZE: Record<ButtonSize, 'sm' | 'md'> = { xl: 'md', lg: 'sm', md: 'sm', sm: 'sm', xs: 'sm' };

/**
 * Buttons trigger actions. Built on React Aria `Button`: keyboard, focus-visible ring,
 * touch/pointer normalization and pending state come for free. With `href` it renders a link
 * with the same styles, so it can navigate without nesting an `<a>` inside a `<button>`.
 *
 * Figma: `Button` (Foundations - MEAYAR → Button page).
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    size = 'md',
    color = 'brand',
    hierarchy = 'primary',
    iconStart,
    iconEnd,
    flipIconsInRtl,
    iconOnly = false,
    isPending = false,
    fullWidth = false,
    href,
    target,
    rel,
    className,
    children,
    ...rest
  },
  ref,
) {
  const iconSize = ICON_SIZE[size];
  const classes = clsx(styles.button, fullWidth && styles.fullWidth, className);
  const figure = {
    'data-size': size,
    'data-color': color,
    'data-hierarchy': hierarchy,
    'data-icon-only': iconOnly || undefined,
  };

  const content = (kids: ReactNode, pending: boolean) => (
    <>
      {pending && (
        <span className={styles.pending}>
          <Spinner size={SPINNER_SIZE[size]} color="current" />
        </span>
      )}
      <span className={clsx(styles.content, pending && styles.hidden)}>
        {iconStart && <Icon icon={iconStart} size={iconSize} flipInRtl={flipIconsInRtl ?? false} />}
        {!iconOnly && kids != null && <span className={styles.label}>{kids}</span>}
        {!iconOnly && iconEnd && <Icon icon={iconEnd} size={iconSize} flipInRtl={flipIconsInRtl ?? true} />}
      </span>
    </>
  );

  if (href) {
    // Button-only props (type, form, name…) do not apply to a link; AriaLink ignores the rest.
    const linkProps = rest as Omit<AriaLinkProps, 'children' | 'className'>;
    return (
      <AriaLink
        {...linkProps}
        {...figure}
        href={href}
        target={target}
        rel={rel}
        isDisabled={rest.isDisabled}
        ref={ref as Ref<HTMLAnchorElement>}
        className={classes}
      >
        {content(children, false)}
      </AriaLink>
    );
  }

  return (
    <AriaButton ref={ref} {...rest} {...figure} isPending={isPending} className={classes}>
      {composeRenderProps(children, (kids, { isPending: pending }) => content(kids, pending))}
    </AriaButton>
  );
});
