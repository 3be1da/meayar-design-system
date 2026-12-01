import { clsx } from 'clsx';
import { useState, type HTMLAttributes } from 'react';
import { RiUser3Fill } from '@remixicon/react';
import { useStrings } from '../../i18n/strings';
import styles from './Avatar.module.css';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'huge' | 'xhuge';

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma: Size. XSmall 24 · Small 32 · Medium 40 · Large 48 · XLarge 56 · XXLarge 64 · Huge 96 · XHuge 128. */
  size?: AvatarSize;
  /** Image URL (Figma: Content Type = Image). Falls back to initials, then the placeholder icon. */
  src?: string;
  /** Person's name. Used for alt text and to derive initials. */
  name?: string;
  /** Override the initials (Figma: Content Type = Initials). */
  initials?: string;
  /** Figma: Status. */
  status?: 'none' | 'online' | 'offline';
  /** `rounded` matches Figma (6px corners). */
  shape?: 'rounded' | 'circle';
}

const PX: Record<AvatarSize, number> = { xs: 24, sm: 32, md: 40, lg: 48, xl: 56, '2xl': 64, huge: 96, xhuge: 128 };

function toInitials(name?: string) {
  if (!name) return '';
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const first = parts[0]?.[0] ?? '';
  const last = parts.length > 1 ? parts[parts.length - 1][0] : '';
  return (first + last).toUpperCase();
}

/** User picture, initials or placeholder. Figma: `Avatar`. */
export function Avatar({ size = 'md', src, name, initials, status = 'none', shape = 'rounded', className, ...rest }: AvatarProps) {
  const t = useStrings();
  const [failed, setFailed] = useState(false);
  const text = initials ?? toInitials(name);
  const showImage = src && !failed;
  const statusLabel = status === 'online' ? t('online') : status === 'offline' ? t('offline') : undefined;
  const label = [name, statusLabel].filter(Boolean).join('، ') || undefined;

  return (
    <span
      {...rest}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      data-size={size}
      data-shape={shape}
      className={clsx(styles.avatar, className)}
      style={{ ['--_size' as string]: `${PX[size]}px`, ...rest.style }}
    >
      <span className={styles.inner}>
        {showImage ? (
          <img className={styles.image} src={src} alt="" onError={() => setFailed(true)} />
        ) : text ? (
          <span className={styles.initials} aria-hidden="true">
            {text}
          </span>
        ) : (
          <RiUser3Fill className={styles.placeholder} aria-hidden="true" />
        )}
      </span>
      {status !== 'none' && <span className={styles.status} data-status={status} aria-hidden="true" />}
    </span>
  );
}
