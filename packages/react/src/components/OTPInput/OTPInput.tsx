import { clsx } from 'clsx';
import { useId, useRef, useState, type ClipboardEvent, type KeyboardEvent, type ReactNode } from 'react';
import { useStrings } from '../../i18n/strings';
import styles from './OTPInput.module.css';

export interface OTPInputProps {
  /** Figma: Length. Default 6. */
  length?: 4 | 6;
  /** Figma: Label. */
  label?: ReactNode;
  /** Figma: Helper. */
  description?: ReactNode;
  /** Shown instead of the helper when `isInvalid`. */
  errorMessage?: ReactNode;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Called once all digits are filled. */
  onComplete?: (value: string) => void;
  isInvalid?: boolean;
  isDisabled?: boolean;
  autoFocus?: boolean;
  /** Form field name; the full code is submitted as one value. */
  name?: string;
  className?: string;
}

/**
 * One-time code boxes (SMS verification). Digits always read left-to-right, also in Arabic.
 * Supports paste of the whole code, Backspace, arrow keys and iOS/Android SMS autofill.
 * Figma: `OTP Input`.
 */
export function OTPInput({
  length = 6,
  label,
  description,
  errorMessage,
  value,
  defaultValue = '',
  onChange,
  onComplete,
  isInvalid = false,
  isDisabled = false,
  autoFocus,
  name,
  className,
}: OTPInputProps) {
  const t = useStrings();
  const id = useId();
  const [inner, setInner] = useState(defaultValue.slice(0, length));
  const code = (value ?? inner).slice(0, length);
  const refs = useRef<(HTMLInputElement | null)[]>([]);

  const commit = (next: string) => {
    const clean = next.replace(/\D/g, '').slice(0, length);
    if (value === undefined) setInner(clean);
    onChange?.(clean);
    if (clean.length === length) onComplete?.(clean);
    return clean;
  };
  const focus = (i: number) => refs.current[Math.max(0, Math.min(length - 1, i))]?.focus();

  const onInput = (i: number, raw: string) => {
    // Arabic-Indic digits (٠-٩) typed on Arabic keyboards become 0-9
    const digits = raw.replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))).replace(/\D/g, '');
    if (!digits) return;
    const chars = code.padEnd(length, ' ').split('');
    digits.split('').forEach((d, k) => {
      if (i + k < length) chars[i + k] = d;
    });
    const next = commit(chars.join('').replace(/ /g, ''));
    focus(Math.min(i + digits.length, next.length < length ? next.length : length - 1));
  };

  const onKeyDown = (i: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      e.preventDefault();
      const chars = code.split('');
      if (chars[i]) {
        chars.splice(i, 1);
        commit(chars.join(''));
      } else if (i > 0) {
        chars.splice(i - 1, 1);
        commit(chars.join(''));
        focus(i - 1);
      }
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      focus(i - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      focus(i + 1);
    }
  };

  const onPaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const next = commit(e.clipboardData.getData('text'));
    focus(next.length);
  };

  const helpId = `${id}-help`;
  return (
    <div className={clsx(styles.field, className)} data-invalid={isInvalid || undefined} data-disabled={isDisabled || undefined}>
      {label && (
        <span id={`${id}-label`} className={styles.label}>
          {label}
        </span>
      )}
      <div role="group" aria-labelledby={label ? `${id}-label` : undefined} aria-describedby={description || errorMessage ? helpId : undefined} className={styles.boxes} dir="ltr">
        {Array.from({ length }, (_, i) => (
          <input
            key={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            className={styles.box}
            value={code[i] ?? ''}
            inputMode="numeric"
            autoComplete={i === 0 ? 'one-time-code' : 'off'}
            pattern="[0-9]*"
            maxLength={i === 0 ? length : 1}
            disabled={isDisabled}
            aria-invalid={isInvalid || undefined}
            aria-label={t('digitOf').replace('{i}', String(i + 1)).replace('{n}', String(length))}
            autoFocus={autoFocus && i === 0}
            onChange={(e) => onInput(i, e.target.value.replace(code[i] ?? '', '') || e.target.value)}
            onKeyDown={(e) => onKeyDown(i, e)}
            onPaste={onPaste}
            onFocus={(e) => e.target.select()}
          />
        ))}
      </div>
      {name && <input type="hidden" name={name} value={code} />}
      {(isInvalid ? errorMessage : description) && (
        <span id={helpId} className={isInvalid ? styles.error : styles.description}>
          {isInvalid ? errorMessage : description}
        </span>
      )}
    </div>
  );
}
