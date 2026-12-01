import { Link as AriaLink, Button as AriaButton, DialogTrigger } from 'react-aria-components';
import { clsx } from 'clsx';
import { RiMenuLine, RiSearchLine, RiUser3Line } from '@remixicon/react';
import type { ReactNode } from 'react';
import { Icon } from '../Icon/Icon';
import { Drawer } from '../Drawer/Drawer';
import { Navbar, NavList, type NavItem } from '../Navbar/Navbar';
import { LanguageSwitcher, type LanguageSwitcherProps } from '../LanguageSwitcher/LanguageSwitcher';
import { useStrings } from '../../i18n/strings';
import styles from './Header.module.css';

export interface HeaderProps {
  /** The ministry or service logo (an `<img>` or `<svg>`). Give images a meaningful `alt`. */
  logo: ReactNode;
  /** Where the logo links. Default "/". */
  logoHref?: string;
  /** Accessible name of the logo link if the logo has no text alternative. */
  logoLabel?: string;
  /** Main navigation links. Items with `items` open a sub-list. */
  items: NavItem[];
  /**
   * Figma Variant. `inline` (1): one dark bar with logo, links and actions.
   * `stacked` (2): logo on a white row, links and actions on a dark bar below. Default `inline`.
   */
  variant?: 'inline' | 'stacked';
  /** Shows a search button. */
  onSearch?: () => void;
  /** Shows an account button: a link with `accountHref`, or a button with `onAccount`. */
  accountHref?: string;
  onAccount?: () => void;
  /** Shows a language switcher. */
  language?: Pick<LanguageSwitcherProps, 'value' | 'onChange' | 'languages'>;
  /** Extra actions at the end of the bar. */
  actions?: ReactNode;
  /** Name of the navigation landmark. Default "التنقل الرئيسي". */
  navLabel?: string;
  /** `id` of the main content. Adds a "skip to content" link that appears on Tab. Default "main". `false` to remove. */
  skipTo?: string | false;
  className?: string;
}

/**
 * The top of every page: logo, main links, search, account and language.
 * Below 1200px of its own width (a container query, so it also works inside narrow layouts)
 * the links move into a drawer opened by a menu button. Figma: `Header` (Variant 1/2, Mobile).
 */
export function Header({
  logo,
  logoHref = '/',
  logoLabel,
  items,
  variant = 'inline',
  onSearch,
  accountHref,
  onAccount,
  language,
  actions,
  skipTo = 'main',
  navLabel,
  className,
}: HeaderProps) {
  const t = useStrings();
  const logoLink = (
    <AriaLink href={logoHref} className={styles.logo} aria-label={logoLabel}>
      {logo}
    </AriaLink>
  );
  const account = accountHref ? (
    <AriaLink href={accountHref} className={styles.iconBtn} aria-label={t('account')}>
      <Icon icon={RiUser3Line} size={20} />
    </AriaLink>
  ) : onAccount ? (
    <AriaButton onPress={onAccount} className={styles.iconBtn} aria-label={t('account')}>
      <Icon icon={RiUser3Line} size={20} />
    </AriaButton>
  ) : null;

  const tools = (
    <div className={styles.tools}>
      {language && <LanguageSwitcher {...language} variant="brand" />}
      {onSearch && (
        <AriaButton onPress={onSearch} className={styles.iconBtn} aria-label={t('search')}>
          <Icon icon={RiSearchLine} size={20} />
        </AriaButton>
      )}
      {account}
      {actions}
    </div>
  );

  const menu = (
    <DialogTrigger>
      <AriaButton className={clsx(styles.iconBtn, styles.menuBtn)} aria-label={t('menu')}>
        <Icon icon={RiMenuLine} size={22} />
      </AriaButton>
      <Drawer title={t('menu')} side="end" width={320}>
        {(close) => (
          <div className={styles.drawerBody}>
            <NavList items={items} onNavigate={close} />
            {(language || onSearch || account) && (
              <div className={styles.drawerTools}>
                {onSearch && (
                  <AriaButton
                    className={styles.drawerBtn}
                    onPress={() => {
                      close();
                      onSearch();
                    }}
                  >
                    <Icon icon={RiSearchLine} size={20} />
                    {t('search')}
                  </AriaButton>
                )}
                {accountHref && (
                  <AriaLink href={accountHref} className={styles.drawerBtn} onPress={close}>
                    <Icon icon={RiUser3Line} size={20} />
                    {t('account')}
                  </AriaLink>
                )}
                {!accountHref && onAccount && (
                  <AriaButton
                    className={styles.drawerBtn}
                    onPress={() => {
                      close();
                      onAccount();
                    }}
                  >
                    <Icon icon={RiUser3Line} size={20} />
                    {t('account')}
                  </AriaButton>
                )}
                {language && <LanguageSwitcher {...language} variant="outline" />}
              </div>
            )}
          </div>
        )}
      </Drawer>
    </DialogTrigger>
  );

  return (
    <header className={clsx(styles.header, className)} data-variant={variant}>
      {skipTo !== false && (
        <a href={`#${skipTo}`} className={styles.skip}>
          {t('skipToContent')}
        </a>
      )}
      {variant === 'stacked' && <div className={styles.logoRow}>{logoLink}</div>}
      <div className={styles.bar}>
        <div className={clsx(styles.barLogo, variant === 'stacked' && styles.mobileOnly)}>{logoLink}</div>
        <Navbar items={items} tone="brand" className={styles.nav} aria-label={navLabel} />
        <div className={styles.desktopOnly}>{tools}</div>
        <div className={styles.mobileOnly}>{menu}</div>
      </div>
    </header>
  );
}
