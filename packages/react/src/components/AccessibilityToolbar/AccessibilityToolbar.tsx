import {
  DialogTrigger,
  Popover,
  Dialog,
  Heading,
  Button as AriaButton,
  ToggleButton,
  ToggleButtonGroup,
  type Key,
} from 'react-aria-components';
import { clsx } from 'clsx';
import { RiWheelchairLine, RiCloseLine, RiContrast2Line, RiContrastDrop2Line, RiFontSize, RiLinksLine, RiRefreshLine } from '@remixicon/react';
import { useEffect, useState } from 'react';
import { Icon, type RemixIcon } from '../Icon/Icon';
import { useStrings, type StringKey } from '../../i18n/strings';
import styles from './AccessibilityToolbar.module.css';

export interface A11ySettings {
  /** Text size step. */
  textSize: 'sm' | 'md' | 'lg';
  highContrast: boolean;
  grayscale: boolean;
  readableFont: boolean;
  highlightLinks: boolean;
}

export const DEFAULT_A11Y_SETTINGS: A11ySettings = {
  textSize: 'md',
  highContrast: false,
  grayscale: false,
  readableFont: false,
  highlightLinks: false,
};

export interface AccessibilityToolbarProps {
  /** Controlled settings. Leave unset to let the toolbar keep (and remember) its own. */
  value?: A11ySettings;
  onChange?: (value: A11ySettings) => void;
  /**
   * Element the settings apply to. Default: the whole page (`<html>`).
   * Effects are set as `data-a11y-*` attributes; contrast and grayscale also set an inline `filter`.
   */
  target?: () => HTMLElement | null;
  /** Remember choices in localStorage under this key. `null` to not remember. Default "meayar-a11y". */
  storageKey?: string | null;
  /** `fixed` floats at the bottom end of the screen; `static` stays in the flow (previews). Default `fixed`. */
  position?: 'fixed' | 'static';
  /** Open the panel on first render (mostly for documentation). */
  defaultOpen?: boolean;
  className?: string;
}

function load(key: string | null): A11ySettings {
  if (!key) return DEFAULT_A11Y_SETTINGS;
  try {
    const raw = localStorage.getItem(key);
    return raw ? { ...DEFAULT_A11Y_SETTINGS, ...JSON.parse(raw) } : DEFAULT_A11Y_SETTINGS;
  } catch {
    return DEFAULT_A11Y_SETTINGS;
  }
}

/** Applies settings to an element. Exported so apps can apply saved settings before React renders. */
export function applyA11ySettings(el: HTMLElement, s: A11ySettings) {
  // Text size is a data attribute (scaled in the stylesheet) like the other options, so apps can
  // override it with plain CSS and it survives a re-render without an inline style.
  if (s.textSize === 'md') el.removeAttribute('data-a11y-text');
  else el.setAttribute('data-a11y-text', s.textSize);
  const filters = [s.highContrast && 'contrast(1.35)', s.grayscale && 'grayscale(1)'].filter(Boolean).join(' ');
  el.style.filter = filters;
  el.toggleAttribute('data-a11y-readable', s.readableFont);
  el.toggleAttribute('data-a11y-links', s.highlightLinks);
}

const OPTIONS: [keyof A11ySettings, StringKey, RemixIcon][] = [
  ['highContrast', 'highContrast', RiContrast2Line],
  ['grayscale', 'grayscale', RiContrastDrop2Line],
  ['readableFont', 'readableFont', RiFontSize],
  ['highlightLinks', 'highlightLinks', RiLinksLine],
];

/**
 * A floating button that opens text-size and display options: larger or smaller text,
 * high contrast, grayscale, a more readable font, and underlined, highlighted links.
 * Choices are remembered. It complements, never replaces, an accessible design.
 * Figma: `Accessibility Toolbar` (Collapsed, Expanded).
 */
export function AccessibilityToolbar({
  value,
  onChange,
  target,
  storageKey = 'meayar-a11y',
  position = 'fixed',
  defaultOpen,
  className,
}: AccessibilityToolbarProps) {
  const t = useStrings();
  const [own, setOwn] = useState<A11ySettings>(() => load(storageKey));
  const s = value ?? own;

  const set = (patch: Partial<A11ySettings>) => {
    const next = { ...s, ...patch };
    if (value === undefined) setOwn(next);
    onChange?.(next);
  };

  useEffect(() => {
    const el = target ? target() : document.documentElement;
    if (!el) return;
    applyA11ySettings(el, s);
    if (storageKey && value === undefined) {
      try {
        localStorage.setItem(storageKey, JSON.stringify(s));
      } catch {
        /* storage blocked */
      }
    }
  }, [s, target, storageKey, value]);

  // Undo everything when the toolbar unmounts
  useEffect(() => {
    return () => {
      const el = target ? target() : document.documentElement;
      if (el) applyA11ySettings(el, DEFAULT_A11Y_SETTINGS);
    };
  }, [target]);

  const changed = JSON.stringify(s) !== JSON.stringify(DEFAULT_A11Y_SETTINGS);

  return (
    <div className={clsx(styles.root, className)} data-position={position}>
      <DialogTrigger defaultOpen={defaultOpen}>
        <AriaButton className={styles.trigger} aria-label={t('a11yOpen')}>
          <Icon icon={RiWheelchairLine} size={24} />
          {changed && <span className={styles.dot} aria-hidden />}
        </AriaButton>
        <Popover placement="top end" offset={12} className={styles.popover}>
          <Dialog className={styles.panel}>
            {({ close }) => (
              <>
                <div className={styles.header}>
                  <Heading slot="title" className={styles.title}>
                    {t('a11yTitle')}
                  </Heading>
                  <AriaButton className={styles.close} onPress={close} aria-label={t('close')}>
                    <Icon icon={RiCloseLine} size={20} />
                  </AriaButton>
                </div>

                <ToggleButtonGroup
                  aria-label={t('textSize')}
                  selectionMode="single"
                  disallowEmptySelection
                  selectedKeys={[s.textSize]}
                  onSelectionChange={(keys: Set<Key>) => {
                    const k = [...keys][0];
                    if (k) set({ textSize: k as A11ySettings['textSize'] });
                  }}
                  className={styles.sizes}
                >
                  <span className={styles.label} aria-hidden>
                    {t('textSize')}
                  </span>
                  <div className={styles.sizeRow}>
                    {(
                      [
                        ['sm', 'A−', 'textSmaller'],
                        ['md', 'A', 'textDefault'],
                        ['lg', 'A+', 'textLarger'],
                      ] as const
                    ).map(([id, glyph, label]) => (
                      <ToggleButton key={id} id={id} className={styles.size} aria-label={t(label)}>
                        <span aria-hidden dir="ltr" data-size={id}>
                          {glyph}
                        </span>
                      </ToggleButton>
                    ))}
                  </div>
                </ToggleButtonGroup>

                <div className={styles.options}>
                  {OPTIONS.map(([key, label, icon]) => (
                    <ToggleButton
                      key={key}
                      className={styles.option}
                      isSelected={s[key] as boolean}
                      onChange={(v) => set({ [key]: v } as Partial<A11ySettings>)}
                    >
                      <Icon icon={icon} size={20} />
                      <span>{t(label)}</span>
                    </ToggleButton>
                  ))}
                </div>

                <AriaButton className={styles.reset} onPress={() => set(DEFAULT_A11Y_SETTINGS)} isDisabled={!changed}>
                  <Icon icon={RiRefreshLine} size={16} />
                  {t('reset')}
                </AriaButton>
              </>
            )}
          </Dialog>
        </Popover>
      </DialogTrigger>
    </div>
  );
}
