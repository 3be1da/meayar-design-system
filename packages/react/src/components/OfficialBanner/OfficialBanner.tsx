import { Disclosure, DisclosurePanel, Button as AriaButton } from 'react-aria-components';
import { clsx } from 'clsx';
import { RiGovernmentLine, RiArrowDownSLine, RiLockLine, RiShieldCheckLine } from '@remixicon/react';
import type { ReactNode } from 'react';
import { Icon } from '../Icon/Icon';
import { useStrings } from '../../i18n/strings';
import styles from './OfficialBanner.module.css';

export interface OfficialBannerProps {
  /** Strip text. Default: "موقع إلكتروني رسمي لحكومة الجمهورية العربية السورية". */
  text?: ReactNode;
  /** Official domain shown in the explanation. Default ".gov.sy". */
  domain?: string;
  /** Replace the two default explanation items. */
  items?: { title: ReactNode; body: ReactNode }[];
  defaultExpanded?: boolean;
  className?: string;
}

/** Puts the domain in an LTR island so ".gov.sy" doesn't become "gov.sy." in Arabic. */
function withDomain(text: string, domain: string) {
  const [a, b] = text.split('{d}');
  return (
    <>
      {a}
      <bdi dir="ltr">{domain}</bdi>
      {b}
    </>
  );
}

/**
 * The "official website" strip at the very top of every government page, with an
 * expandable explanation of how to recognise official and secure sites. Figma: `Official Banner`.
 */
export function OfficialBanner({ text, domain = '.gov.sy', items, defaultExpanded, className }: OfficialBannerProps) {
  const t = useStrings();
  const list = items ?? [
    { icon: RiShieldCheckLine, title: t('bannerOfficialTitle'), body: withDomain(t('bannerOfficialBody'), domain) },
    { icon: RiLockLine, title: t('bannerSecureTitle'), body: t('bannerSecureBody') },
  ];
  return (
    <Disclosure defaultExpanded={defaultExpanded} className={clsx(styles.banner, className)}>
      <div className={styles.strip}>
        <Icon icon={RiGovernmentLine} size={16} />
        <span>{text ?? t('bannerText')}</span>
        <AriaButton slot="trigger" className={styles.toggle}>
          <span>{t('bannerHow')}</span>
          <Icon icon={RiArrowDownSLine} size={16} className={styles.chevron} />
        </AriaButton>
      </div>
      <DisclosurePanel className={styles.panel}>
        <div className={styles.items}>
          {list.map((it, i) => (
            <div key={i} className={styles.item}>
              <span className={styles.itemIcon}>
                <Icon icon={'icon' in it && it.icon ? it.icon : i === 0 ? RiShieldCheckLine : RiLockLine} size={20} />
              </span>
              <div>
                <p className={styles.itemTitle}>{it.title}</p>
                <p className={styles.itemBody}>{it.body}</p>
              </div>
            </div>
          ))}
        </div>
      </DisclosurePanel>
    </Disclosure>
  );
}
