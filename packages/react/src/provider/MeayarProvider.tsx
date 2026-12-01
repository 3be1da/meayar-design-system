import { I18nProvider, useLocale } from 'react-aria-components';
import { UNSAFE_PortalProvider } from 'react-aria';
import { clsx } from 'clsx';
import { useCallback, useState, type HTMLAttributes, type ReactNode } from 'react';
import styles from './MeayarProvider.module.css';

export type Theme = 'light' | 'dark' | 'system';
export type FontMode = 'qomra' | 'ibm';

export interface MeayarProviderProps extends HTMLAttributes<HTMLDivElement> {
  /** BCP 47 locale. Arabic locales (ar, ar-SY…) switch the whole tree to RTL. Default: `ar-SY`. */
  locale?: string;
  /**
   * Digits used for numbers and dates. `latn` (0-9) matches the Figma designs; `arab` uses ٠-٩.
   * Ignored if the locale already sets `-u-nu-`. Default: `latn`.
   */
  numberingSystem?: 'latn' | 'arab';
  /**
   * Color theme from the Semantic collection (Light/Dark). `system` follows the OS.
   * When omitted, the theme is inherited (a nested provider follows its parent; the root is light).
   */
  theme?: Theme;
  /** Font mode from the Primitives collection. `qomra` = itf Qomra Arabic, `ibm` = IBM Plex Sans Arabic. */
  font?: FontMode;
  children?: ReactNode;
}

/**
 * Root of every MEAYAR app. Sets direction, language, theme and font for everything inside,
 * gives React Aria the locale it needs for RTL keyboard behavior, dates and numbers,
 * and makes overlays (tooltips, popovers, modals) render inside this root so they inherit
 * the same theme, direction and font.
 *
 * ```tsx
 * <MeayarProvider locale="ar-SY" theme="light">
 *   <App />
 * </MeayarProvider>
 * ```
 */
export function MeayarProvider({ locale = 'ar-SY', numberingSystem = 'latn', theme, font, className, children, ...rest }: MeayarProviderProps) {
  return (
    <I18nProvider locale={withNumbering(locale, numberingSystem)}>
      <ProviderRoot theme={theme} font={font} className={className} {...rest}>
        {children}
      </ProviderRoot>
    </I18nProvider>
  );
}

function ProviderRoot({ theme, font, className, children, ...rest }: Omit<MeayarProviderProps, 'locale'>) {
  const { locale, direction } = useLocale();
  const [root, setRoot] = useState<HTMLDivElement | null>(null);
  const getContainer = useCallback(() => root ?? document.body, [root]);
  return (
    <div
      {...rest}
      ref={setRoot}
      dir={direction}
      lang={locale.split("-u-")[0]}
      data-theme={theme}
      data-font={font}
      className={clsx(styles.root, className)}
    >
      <UNSAFE_PortalProvider getContainer={getContainer}>{children}</UNSAFE_PortalProvider>
    </div>
  );
}

/** Adds the Unicode `nu` extension so Intl, dates and React Aria all use the same digits. */
export function withNumbering(locale: string, nu: 'latn' | 'arab') {
  if (/-u-(?:.*-)?nu-/.test(locale)) return locale;
  return locale.includes('-u-') ? `${locale}-nu-${nu}` : `${locale}-u-nu-${nu}`;
}

/** Current direction (`ltr` | `rtl`) and locale, from the nearest MeayarProvider. */
export function useDirection(): { direction: 'ltr' | 'rtl'; locale: string; isRTL: boolean } {
  const { direction, locale } = useLocale();
  return { direction, locale, isRTL: direction === 'rtl' };
}
