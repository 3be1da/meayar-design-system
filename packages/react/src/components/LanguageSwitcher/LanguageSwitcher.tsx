import { MenuTrigger, Menu, MenuItem, Popover, Button as AriaButton, type Key } from 'react-aria-components';
import { clsx } from 'clsx';
import { RiGlobalLine, RiArrowDownSLine, RiCheckLine } from '@remixicon/react';
import type { ReactNode } from 'react';
import { Icon } from '../Icon/Icon';
import { useStrings } from '../../i18n/strings';
import styles from './LanguageSwitcher.module.css';

export interface Language {
  /** BCP-47 code, e.g. "ar" or "en". Also set as the item's `lang`, so screen readers pronounce it right. */
  code: string;
  /** Name in its own language: "العربية", "English", "Français". */
  label: string;
  /** Optional icon, e.g. a flag image. */
  icon?: ReactNode;
}

export interface LanguageSwitcherProps {
  /** Default: العربية and English. */
  languages?: Language[];
  /** Code of the current language. */
  value: string;
  onChange: (code: string) => void;
  /** `outline` (bordered, Footer), `ghost` (no border), `brand` (on the dark Header bar). Default `outline`. */
  variant?: 'outline' | 'ghost' | 'brand';
  /** Hide the language name and keep only the globe (it keeps its accessible name). */
  iconOnly?: boolean;
  className?: string;
}

const DEFAULT: Language[] = [
  { code: 'ar', label: 'العربية' },
  { code: 'en', label: 'English' },
];

/**
 * Switches the interface language. Each language is written in its own language and script,
 * so people find theirs even when they can't read the current page. Figma: Header and Footer language button.
 */
export function LanguageSwitcher({ languages = DEFAULT, value, onChange, variant = 'outline', iconOnly, className }: LanguageSwitcherProps) {
  const t = useStrings();
  const current = languages.find((l) => l.code === value) ?? languages[0];
  return (
    <MenuTrigger>
      <AriaButton
        className={clsx(styles.trigger, className)}
        data-variant={variant}
        data-icon-only={iconOnly || undefined}
        aria-label={iconOnly ? `${t('language')}: ${current.label}` : undefined}
      >
        {current.icon ?? <Icon icon={RiGlobalLine} size={18} />}
        {!iconOnly && (
          <span lang={current.code} className={styles.label}>
            {current.label}
          </span>
        )}
        {!iconOnly && <Icon icon={RiArrowDownSLine} size={16} className={styles.chevron} />}
      </AriaButton>
      <Popover placement="bottom end" offset={6} className={styles.popover}>
        <Menu
          aria-label={t('language')}
          className={styles.menu}
          selectionMode="single"
          disallowEmptySelection
          selectedKeys={[current.code]}
          onAction={(k: Key) => onChange(String(k))}
        >
          {languages.map((l) => (
            <MenuItem key={l.code} id={l.code} textValue={l.label} className={styles.item}>
              {({ isSelected }) => (
                <>
                  {l.icon && <span className={styles.flag}>{l.icon}</span>}
                  <span lang={l.code} className={styles.itemLabel}>
                    {l.label}
                  </span>
                  {isSelected && <Icon icon={RiCheckLine} size={18} className={styles.check} />}
                </>
              )}
            </MenuItem>
          ))}
        </Menu>
      </Popover>
    </MenuTrigger>
  );
}
