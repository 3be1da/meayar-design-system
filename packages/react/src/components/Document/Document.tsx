import { Link as AriaLink } from 'react-aria-components';
import { clsx } from 'clsx';
import { RiFilePdf2Line, RiFileWord2Line, RiFileExcel2Line, RiFileTextLine, RiDownloadLine } from '@remixicon/react';
import type { ReactNode } from 'react';
import { Icon } from '../Icon/Icon';
import { useStrings } from '../../i18n/strings';
import styles from './Document.module.css';

export interface DocumentProps {
  title: ReactNode;
  /** Figma: Type. Sets the icon and color. */
  type?: 'pdf' | 'word' | 'excel' | 'other';
  /** File size, e.g. "2.4 MB". */
  size?: string;
  /** Publication date, e.g. "12 مارس 2026". */
  date?: ReactNode;
  /** Download URL. */
  href: string;
  /** Suggested file name for the download. */
  download?: string | boolean;
  className?: string;
}

const ICON = { pdf: RiFilePdf2Line, word: RiFileWord2Line, excel: RiFileExcel2Line, other: RiFileTextLine };
const LABEL = { pdf: 'PDF', word: 'Word', excel: 'Excel', other: '' };

/**
 * A downloadable file: regulations, forms, reports. The whole row is the download link,
 * and its name includes the type and size so people know what they're getting. Figma: `Document`.
 */
export function Document({ title, type = 'pdf', size, date, href, download = true, className }: DocumentProps) {
  const t = useStrings();
  const facts = [LABEL[type], size].filter(Boolean).join(' · ');
  return (
    <div className={clsx(styles.doc, className)} data-type={type}>
      <span className={styles.icon}>
        <Icon icon={ICON[type]} size={24} />
      </span>
      <div className={styles.texts}>
        <AriaLink href={href} download={download} className={styles.link}>
          <span className={styles.title}>{title}</span>
          {facts && <span className={styles.srOnly}> ({facts})</span>}
        </AriaLink>
        <span className={styles.meta} aria-hidden="true">
          {facts && <span dir="ltr">{facts}</span>}
          {date && <span>{date}</span>}
        </span>
      </div>
      <span className={styles.action} aria-hidden="true">
        <Icon icon={RiDownloadLine} size={20} />
        <span className={styles.actionText}>{t('download')}</span>
      </span>
    </div>
  );
}
