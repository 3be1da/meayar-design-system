import { DropZone, FileTrigger, Button as AriaButton, Text } from 'react-aria-components';
import { clsx } from 'clsx';
import {
  RiUploadCloud2Line,
  RiFileTextLine,
  RiCloseLine,
  RiRefreshLine,
  RiCheckboxCircleFill,
  RiErrorWarningFill,
} from '@remixicon/react';
import { useId, useState, type ReactNode } from 'react';
import { Icon, type RemixIcon } from '../Icon/Icon';
import { useStrings } from '../../i18n/strings';
import styles from './FileUpload.module.css';

export interface FileUploadProps {
  /** Field label above the drop zone. */
  label?: ReactNode;
  /** Main line inside the zone. Default: "اسحب الملف هنا أو اختر من جهازك". */
  prompt?: ReactNode;
  /** Hint line, e.g. "PDF أو JPG، حتى 5 ميجابايت" (Figma: Maximum size). */
  description?: ReactNode;
  /** MIME types or extensions, e.g. ['application/pdf', 'image/*']. */
  accept?: string[];
  /** Bytes. Larger files are passed to `onReject` instead of `onFiles`. */
  maxSize?: number;
  allowsMultiple?: boolean;
  isDisabled?: boolean;
  isInvalid?: boolean;
  errorMessage?: ReactNode;
  /** Accepted files, from the picker or a drop. */
  onFiles: (files: File[]) => void;
  /** Files rejected for type or size, with the reason. */
  onReject?: (rejected: { file: File; reason: 'type' | 'size' }[]) => void;
  /** Uploaded/uploading files, usually `<FileItem>` elements. */
  children?: ReactNode;
  className?: string;
}

const matches = (file: File, accept?: string[]) =>
  !accept?.length ||
  accept.some((a) =>
    a.startsWith('.') ? file.name.toLowerCase().endsWith(a.toLowerCase()) : a.endsWith('/*') ? file.type.startsWith(a.slice(0, -1)) : file.type === a,
  );

/**
 * Drop zone and file picker. Works with drag-and-drop, the keyboard (Enter on the zone opens
 * the picker) and screen readers. Show progress with `<FileItem>` under it. Figma: `File Upload`.
 */
export function FileUpload({
  label,
  prompt,
  description,
  accept,
  maxSize,
  allowsMultiple = false,
  isDisabled = false,
  isInvalid = false,
  errorMessage,
  onFiles,
  onReject,
  children,
  className,
}: FileUploadProps) {
  const t = useStrings();
  const id = useId();
  const [dragging, setDragging] = useState(false);

  const take = (files: File[]) => {
    const ok: File[] = [];
    const bad: { file: File; reason: 'type' | 'size' }[] = [];
    for (const f of allowsMultiple ? files : files.slice(0, 1)) {
      if (!matches(f, accept)) bad.push({ file: f, reason: 'type' });
      else if (maxSize && f.size > maxSize) bad.push({ file: f, reason: 'size' });
      else ok.push(f);
    }
    if (ok.length) onFiles(ok);
    if (bad.length) onReject?.(bad);
  };

  return (
    <div className={clsx(styles.field, className)} data-invalid={isInvalid || undefined} data-disabled={isDisabled || undefined}>
      {label && (
        <span className={styles.label} id={`${id}-label`}>
          {label}
        </span>
      )}
      <DropZone
        className={styles.zone}
        isDisabled={isDisabled}
        aria-labelledby={label ? `${id}-label` : undefined}
        getDropOperation={() => 'copy'}
        onDropEnter={() => setDragging(true)}
        onDropExit={() => setDragging(false)}
        onDrop={async (e) => {
          setDragging(false);
          const files = await Promise.all(
            e.items.filter((i) => i.kind === 'file').map((i) => (i as { getFile: () => Promise<File> }).getFile()),
          );
          take(files);
        }}
        data-dragging={dragging || undefined}
      >
        <Icon icon={RiUploadCloud2Line} size={32} className={styles.zoneIcon} />
        <Text slot="label" className={styles.prompt}>
          {prompt ?? t('dropPrompt')}
        </Text>
        <FileTrigger acceptedFileTypes={accept} allowsMultiple={allowsMultiple} onSelect={(list) => list && take(Array.from(list))}>
          <AriaButton className={styles.browse} isDisabled={isDisabled}>
            {t('browse')}
          </AriaButton>
        </FileTrigger>
        {description && <span className={styles.hint}>{description}</span>}
      </DropZone>
      {isInvalid && errorMessage && (
        <span className={styles.error} role="alert">
          {errorMessage}
        </span>
      )}
      {children && <ul className={styles.list}>{children}</ul>}
    </div>
  );
}

export interface FileItemProps {
  name: string;
  /** Bytes. Shown as KB/MB. */
  size?: number;
  /** Figma: State. */
  status?: 'uploading' | 'uploaded' | 'failed';
  /** 0–100 while uploading. */
  progress?: number;
  /** Error text when `failed`. */
  error?: ReactNode;
  icon?: RemixIcon;
  onRemove?: () => void;
  onRetry?: () => void;
}

/** Isolates the extension so "صورة.pdf" doesn't render as "pdf.صورة" in RTL. */
function FileName({ name }: { name: string }) {
  const i = name.lastIndexOf('.');
  if (i <= 0) return <>{name}</>;
  return (
    <>
      {name.slice(0, i)}
      <bdi dir="ltr">{name.slice(i)}</bdi>
    </>
  );
}

export const formatBytes = (b: number) =>
  b < 1024 ? `${b} B` : b < 1024 * 1024 ? `${(b / 1024).toFixed(0)} KB` : `${(b / 1024 / 1024).toFixed(1)} MB`;

/** One file in the upload list, with progress, success or error. */
export function FileItem({ name, size, status = 'uploaded', progress = 0, error, icon = RiFileTextLine, onRemove, onRetry }: FileItemProps) {
  const t = useStrings();
  return (
    <li className={styles.item} data-status={status}>
      <span className={styles.itemIcon}>
        <Icon icon={icon} size={20} />
      </span>
      <div className={styles.itemBody}>
        <div className={styles.itemTop}>
          <span className={styles.itemName} dir="auto">
            <FileName name={name} />
          </span>
          {status === 'uploaded' && <Icon icon={RiCheckboxCircleFill} size={18} className={styles.ok} label={t('uploaded')} />}
          {status === 'failed' && <Icon icon={RiErrorWarningFill} size={18} className={styles.fail} label={t('uploadFailed')} />}
        </div>
        <span className={styles.itemMeta}>
          {status === 'failed' ? error ?? t('uploadFailed') : [size != null && <span key="s" dir="ltr">{formatBytes(size)}</span>, status === 'uploading' && ` · ${Math.round(progress)}%`]}
        </span>
        {status === 'uploading' && (
          <span
            className={styles.bar}
            role="progressbar"
            aria-label={name}
            aria-valuenow={Math.round(progress)}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <span style={{ width: `${progress}%` }} />
          </span>
        )}
      </div>
      {status === 'failed' && onRetry && (
        <AriaButton className={styles.itemBtn} onPress={onRetry} aria-label={`${t('retry')}: ${name}`}>
          <Icon icon={RiRefreshLine} size={18} />
        </AriaButton>
      )}
      {onRemove && (
        <AriaButton className={styles.itemBtn} onPress={onRemove} aria-label={`${t('remove')}: ${name}`}>
          <Icon icon={RiCloseLine} size={18} />
        </AriaButton>
      )}
    </li>
  );
}
