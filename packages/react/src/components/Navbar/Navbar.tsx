import { Link as AriaLink, Disclosure, DisclosurePanel, Button as AriaButton } from 'react-aria-components';
import { clsx } from 'clsx';
import { RiArrowDownSLine } from '@remixicon/react';
import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { Icon, type RemixIcon } from '../Icon/Icon';
import { useStrings } from '../../i18n/strings';
import styles from './Navbar.module.css';

export interface NavItem {
  label: ReactNode;
  href?: string;
  icon?: RemixIcon;
  /** The page the user is on. Sets `aria-current="page"`. */
  current?: boolean;
  /** One level of sub-links. The item becomes a button that shows them. */
  items?: NavItem[];
}

export interface NavbarProps {
  items: NavItem[];
  /** `light` (white bar) or `brand` (dark green bar, Header Variant 2). Default `light`. */
  tone?: 'light' | 'brand';
  /** Name of the navigation landmark. Default "التنقل الرئيسي". */
  'aria-label'?: string;
  className?: string;
}

const isCurrent = (it: NavItem): boolean => !!it.current || !!it.items?.some(isCurrent);

/**
 * The main links of a site. Items with sub-links open a list under them
 * (the "disclosure navigation" pattern: a button with `aria-expanded`, not an ARIA menu,
 * so links stay links). Escape or clicking outside closes it. Figma: Header nav row, Navbar tokens.
 */
export function Navbar({ items, tone = 'light', className, ...rest }: NavbarProps) {
  const t = useStrings();
  const [open, setOpen] = useState<number | null>(null);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (open === null) return;
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [open]);

  return (
    <nav ref={ref} aria-label={rest['aria-label'] ?? t('mainNav')} className={clsx(styles.nav, className)} data-tone={tone}>
      <ul className={styles.list}>
        {items.map((it, i) => (
          <li key={i} className={styles.li}>
            {it.items?.length ? (
              <SubMenu item={it} isOpen={open === i} setOpen={(v) => setOpen(v ? i : null)} />
            ) : (
              <AriaLink href={it.href} className={styles.item} aria-current={it.current ? 'page' : undefined} data-current={it.current || undefined}>
                {it.icon && <Icon icon={it.icon} size={18} />}
                {it.label}
              </AriaLink>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}

function SubMenu({ item, isOpen, setOpen }: { item: NavItem; isOpen: boolean; setOpen: (v: boolean) => void }) {
  const id = useId();
  const btn = useRef<HTMLButtonElement>(null);
  return (
    <div
      className={styles.sub}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && isOpen) {
          e.stopPropagation();
          setOpen(false);
          btn.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (isOpen && !e.currentTarget.contains(e.relatedTarget as Node | null) && e.relatedTarget) setOpen(false);
      }}
    >
      <AriaButton
        ref={btn}
        className={styles.item}
        aria-expanded={isOpen}
        aria-controls={id}
        data-current={isCurrent(item) || undefined}
        onPress={() => setOpen(!isOpen)}
      >
        {item.icon && <Icon icon={item.icon} size={18} />}
        {item.label}
        <Icon icon={RiArrowDownSLine} size={16} className={styles.chevron} />
      </AriaButton>
      <ul id={id} className={styles.panel} hidden={!isOpen}>
        {item.items!.map((s, j) => (
          <li key={j}>
            <AriaLink
              href={s.href}
              className={styles.subItem}
              aria-current={s.current ? 'page' : undefined}
              data-current={s.current || undefined}
              onPress={() => setOpen(false)}
            >
              {s.icon && <Icon icon={s.icon} size={18} />}
              {s.label}
            </AriaLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Vertical version of the same items, used inside the mobile Header drawer. */
export function NavList({ items, onNavigate }: { items: NavItem[]; onNavigate?: () => void }) {
  return (
    <ul className={styles.vlist}>
      {items.map((it, i) => (
        <li key={i}>
          {it.items?.length ? (
            <Disclosure className={styles.vdisclosure} defaultExpanded={isCurrent(it)}>
              <AriaButton slot="trigger" className={styles.vitem} data-current={isCurrent(it) || undefined}>
                {it.icon && <Icon icon={it.icon} size={20} />}
                <span className={styles.vlabel}>{it.label}</span>
                <Icon icon={RiArrowDownSLine} size={18} className={styles.chevron} />
              </AriaButton>
              <DisclosurePanel>
                <ul className={styles.vsub}>
                  {it.items.map((s, j) => (
                    <li key={j}>
                      <AriaLink href={s.href} className={styles.vitem} aria-current={s.current ? 'page' : undefined} data-current={s.current || undefined} onPress={onNavigate}>
                        <span className={styles.vlabel}>{s.label}</span>
                      </AriaLink>
                    </li>
                  ))}
                </ul>
              </DisclosurePanel>
            </Disclosure>
          ) : (
            <AriaLink href={it.href} className={styles.vitem} aria-current={it.current ? 'page' : undefined} data-current={it.current || undefined} onPress={onNavigate}>
              {it.icon && <Icon icon={it.icon} size={20} />}
              <span className={styles.vlabel}>{it.label}</span>
            </AriaLink>
          )}
        </li>
      ))}
    </ul>
  );
}
