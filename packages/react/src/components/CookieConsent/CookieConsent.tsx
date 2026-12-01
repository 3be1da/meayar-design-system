import { Link as AriaLink } from 'react-aria-components';
import { clsx } from 'clsx';
import { RiShieldCheckLine, RiArrowRightSLine } from '@remixicon/react';
import { useId, useState, type ReactNode } from 'react';
import { Icon } from '../Icon/Icon';
import { Button } from '../Button/Button';
import { useStrings } from '../../i18n/strings';
import styles from './CookieConsent.module.css';

export type CookieChoice = 'all' | 'essential';

export interface CookieConsentProps {
  /** Figma: Layout. `banner` (full-width strip) or `card` (corner box). Default `banner`. */
  layout?: 'banner' | 'card';
  /** Called with `all` (Accept all) or `essential` (Reject optional). The notice then hides itself. */
  onChoice: (choice: CookieChoice) => void;
  /** "إعدادات الملفات" link to a page where people pick categories. */
  settingsHref?: string;
  onSettings?: () => void;
  title?: ReactNode;
  children?: ReactNode;
  /** `fixed` sticks to the bottom of the screen; `static` stays in the flow (previews). Default `fixed`. */
  position?: 'fixed' | 'static';
  /** Show it. Leave unset to let it hide after a choice; pass a value to control it yourself. */
  isOpen?: boolean;
  className?: string;
}

/**
 * Asks for consent to optional cookies. "رفض الاختيارية" is as easy and as visible as "قبول الكل",
 * and nothing optional should load before a choice. It is a labelled region, not a modal,
 * so the page stays usable. Remember the choice yourself (cookie or storage) and stop rendering it.
 * Figma: `Cookie Consent` (Banner, Card).
 */
export function CookieConsent({
  layout = 'banner',
  onChoice,
  settingsHref,
  onSettings,
  title,
  children,
  position = 'fixed',
  isOpen,
  className,
}: CookieConsentProps) {
  const t = useStrings();
  const id = useId();
  const [hidden, setHidden] = useState(false);
  if (isOpen === false || (isOpen === undefined && hidden)) return null;

  const choose = (c: CookieChoice) => {
    setHidden(true);
    onChoice(c);
  };
  const settings =
    settingsHref || onSettings ? (
      <AriaLink href={settingsHref} onPress={onSettings} className={styles.settings}>
        {t('cookieSettings')}
        <Icon icon={RiArrowRightSLine} size={16} flipInRtl />
      </AriaLink>
    ) : null;
  const buttons = (
    <div className={styles.buttons}>
      <Button size="md" onPress={() => choose('all')}>
        {t('acceptAll')}
      </Button>
      <Button size="md" color="gray" hierarchy="outlined" onPress={() => choose('essential')}>
        {t('rejectOptional')}
      </Button>
    </div>
  );

  return (
    <section aria-labelledby={id} className={clsx(styles.root, className)} data-layout={layout} data-position={position}>
      <div className={styles.head}>
        <span className={styles.icon}>
          <Icon icon={RiShieldCheckLine} size={20} />
        </span>
        <div className={styles.texts}>
          <h2 id={id} className={styles.title}>
            {title ?? t('cookieTitle')}
          </h2>
          {layout === 'banner' && <p className={styles.body}>{children ?? t('cookieBody')}</p>}
        </div>
      </div>
      {layout === 'card' && <p className={styles.body}>{children ?? t('cookieBody')}</p>}
      <div className={styles.actions}>
        {layout === 'banner' && settings}
        {buttons}
        {layout === 'card' && settings}
      </div>
    </section>
  );
}
