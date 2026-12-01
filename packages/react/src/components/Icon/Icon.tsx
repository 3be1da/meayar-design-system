import { clsx } from 'clsx';
import type { ComponentType, SVGProps } from 'react';
import type { RemixiconComponentType } from '@remixicon/react';
import styles from './Icon.module.css';

/** An icon component: any `Ri…` export from `@remixicon/react`, or your own SVG component with the same props. */
export type RemixIcon = RemixiconComponentType | ComponentType<SVGProps<SVGSVGElement> & { size?: number | string; color?: string }>;

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  /** Any icon from `@remixicon/react` (the icon set used in the Figma library), e.g. `RiArrowRightLine`. */
  icon: RemixIcon;
  /** Pixel size. Default 20. */
  size?: number;
  /**
   * Mirror the icon in RTL. Use for icons that point in the reading direction
   * (arrows, chevrons, "back", "send", list indents). Default false.
   */
  flipInRtl?: boolean;
  /** Accessible label. Omit for decorative icons (they get aria-hidden). */
  label?: string;
}

export function Icon({ icon, size = 20, flipInRtl = false, label, className, children: _children, ...rest }: IconProps) {
  const Svg = icon as ComponentType<SVGProps<SVGSVGElement> & { size?: number | string }>;
  return (
    <Svg
      size={size}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? 'img' : undefined}
      focusable="false"
      className={clsx(styles.icon, flipInRtl && styles.flip, className)}
      {...rest}
    />
  );
}
