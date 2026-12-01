import { Link as AriaLink } from 'react-aria-components';
import { clsx } from 'clsx';
import {
  RiFacebookCircleFill,
  RiTwitterXFill,
  RiInstagramLine,
  RiLinkedinBoxFill,
  RiYoutubeFill,
  RiTelegram2Fill,
  RiWhatsappFill,
  RiPhoneLine,
  RiCustomerService2Line,
} from '@remixicon/react';
import type { ReactNode } from 'react';
import { Icon, type RemixIcon } from '../Icon/Icon';
import { useStrings } from '../../i18n/strings';
import styles from './Footer.module.css';

export type SocialNetwork = 'facebook' | 'x' | 'instagram' | 'linkedin' | 'youtube' | 'telegram' | 'whatsapp';

const SOCIAL: Record<SocialNetwork, [RemixIcon, string]> = {
  facebook: [RiFacebookCircleFill, 'Facebook'],
  x: [RiTwitterXFill, 'X'],
  instagram: [RiInstagramLine, 'Instagram'],
  linkedin: [RiLinkedinBoxFill, 'LinkedIn'],
  youtube: [RiYoutubeFill, 'YouTube'],
  telegram: [RiTelegram2Fill, 'Telegram'],
  whatsapp: [RiWhatsappFill, 'WhatsApp'],
};

export interface FooterColumn {
  title: ReactNode;
  links: { label: ReactNode; href: string }[];
}

export interface FooterProps {
  logo: ReactNode;
  logoHref?: string;
  logoLabel?: string;
  /** Link groups: "عن الوزارة", "روابط مفيدة", "مواقع حكومية"… */
  columns: FooterColumn[];
  /** Phone numbers under the logo. Written as dialled: "+963 11 123 4567". */
  contact?: { phone?: string; tollFree?: string };
  social?: { network: SocialNetwork; href: string }[];
  /** App store badges (images with alt text). Shown under "حمّل التطبيق". */
  apps?: ReactNode;
  /** End of the bottom row, e.g. a `<LanguageSwitcher>`. */
  bottom?: ReactNode;
  /** Default: "© {current year}. جميع الحقوق محفوظة." */
  copyright?: ReactNode;
  /** `light` (beige, Variants 1 and 3) or `dark` (green, Variants 2 and 4). In dark mode both are green. Default `light`. */
  tone?: 'light' | 'dark';
  /** Name of the links landmark. Default "روابط الموقع". */
  navLabel?: string;
  /** Level of the column titles. Default 2. */
  headingLevel?: 2 | 3 | 4;
  className?: string;
}

const tel = (n: string) => `tel:${n.replace(/[^\d+]/g, '')}`;

/**
 * The bottom of every page: identity, link groups, contact numbers, social accounts and copyright.
 * Columns wrap to two and then one per row on small screens. Figma: `Footer` (Variants 1–4, Mobile).
 */
export function Footer({
  logo,
  logoHref = '/',
  logoLabel,
  columns,
  contact,
  social,
  apps,
  bottom,
  copyright,
  tone = 'light',
  headingLevel = 2,
  navLabel,
  className,
}: FooterProps) {
  const t = useStrings();
  const H = `h${headingLevel}` as 'h2';
  return (
    <footer className={clsx(styles.footer, className)} data-tone={tone}>
      <div className={styles.identity} aria-hidden />
      <div className={styles.main}>
        <div className={styles.brand}>
          <AriaLink href={logoHref} className={styles.logo} aria-label={logoLabel}>
            {logo}
          </AriaLink>
          {contact && (
            <ul className={styles.contact}>
              {contact.phone && (
                <li>
                  <Icon icon={RiPhoneLine} size={18} className={styles.contactIcon} />
                  <span className={styles.srOnly}>{t('phone')}: </span>
                  <a href={tel(contact.phone)} className={styles.link} dir="ltr">
                    {contact.phone}
                  </a>
                </li>
              )}
              {contact.tollFree && (
                <li>
                  <Icon icon={RiCustomerService2Line} size={18} className={styles.contactIcon} />
                  <span className={styles.muted}>{t('tollFree')}</span>
                  <a href={tel(contact.tollFree)} className={styles.link} dir="ltr">
                    {contact.tollFree}
                  </a>
                </li>
              )}
            </ul>
          )}
          {social && social.length > 0 && (
            <div className={styles.social}>
              <span className={styles.muted}>{t('followUs')}</span>
              <ul className={styles.socialList}>
                {social.map((s) => {
                  const [icon, name] = SOCIAL[s.network];
                  return (
                    <li key={s.network}>
                      <AriaLink href={s.href} target="_blank" rel="noreferrer" className={styles.socialLink} aria-label={name}>
                        <Icon icon={icon} size={24} />
                      </AriaLink>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>

        <nav className={styles.columns} aria-label={navLabel ?? t('footerNav')}>
          {columns.map((c, i) => (
            <div key={i} className={styles.column}>
              <H className={styles.title}>{c.title}</H>
              <ul className={styles.links}>
                {c.links.map((l, j) => (
                  <li key={j}>
                    <AriaLink href={l.href} className={styles.link}>
                      {l.label}
                    </AriaLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        {apps && (
          <div className={styles.apps}>
            <span className={styles.muted}>{t('getApp')}</span>
            <div className={styles.appsRow}>{apps}</div>
          </div>
        )}
      </div>

      <div className={styles.bottom}>
        <p className={styles.copyright}>{copyright ?? t('copyright').replace('{y}', String(new Date().getFullYear()))}</p>
        {bottom}
      </div>
    </footer>
  );
}
