import {
  TextField as AriaTextField,
  type TextFieldProps as AriaTextFieldProps,
  Label,
  Input,
  TextArea,
  Text,
  FieldError,
  Group,
  Button as AriaButton,
} from 'react-aria-components';
import { clsx } from 'clsx';
import { RiEyeLine, RiEyeOffLine, RiFileCopyLine, RiCheckLine } from '@remixicon/react';
import { forwardRef, useEffect, useRef, useState, type ReactNode } from 'react';
import { Icon, type RemixIcon } from '../Icon/Icon';
import { useStrings } from '../../i18n/strings';
import styles from './TextField.module.css';

export interface TextFieldProps extends Omit<AriaTextFieldProps, 'className' | 'children'> {
  /** Field label (Figma: `Input / Label`). */
  label?: ReactNode;
  /** Helper text under the field (Figma: Helper Text). */
  description?: ReactNode;
  /** Error message. Shown and announced when `isInvalid` is true or native validation fails. */
  errorMessage?: ReactNode | ((v: { validationErrors: string[] }) => ReactNode);
  placeholder?: string;
  /** Icon at the start of the field (right in RTL). */
  iconStart?: RemixIcon;
  /** Icon at the end of the field. Ignored for `type="password"` (it gets the show/hide toggle). */
  iconEnd?: RemixIcon;
  /** Fixed text before the value, e.g. "+963" (Figma: Phone). */
  prefix?: ReactNode;
  /** Fixed text after the value, e.g. "ل.س" (Figma: Money). */
  suffix?: ReactNode;
  /** Adds a copy-to-clipboard button (Figma: Copy). */
  copyable?: boolean;
  /** Multi-line field (Figma: Textarea). */
  multiline?: boolean;
  /** Rows for `multiline`. Default 4. */
  rows?: number;
  className?: string;
}

/** Numbers and codes like "+963" must stay left-to-right inside Arabic text, or the "+" jumps to the end. */
const affixDir = (node: ReactNode) => (typeof node === 'string' && /^[\s+\-()\d.,]+$/.test(node) ? 'ltr' : undefined);

/**
 * Text input with label, helper and error text. Covers the Figma `Input` types:
 * Name, Search (`iconStart`), Password (`type="password"`), Phone (`prefix`), Money (`suffix`),
 * Copy (`copyable`), Link (`type="url"`), Textarea (`multiline`).
 * Date and Card inputs are separate components (DatePicker, batch 2).
 */
export const TextField = forwardRef<HTMLInputElement & HTMLTextAreaElement, TextFieldProps>(function TextField(
  { label, description, errorMessage, placeholder, iconStart, iconEnd, prefix, suffix, copyable, multiline, rows = 4, type = 'text', className, ...rest },
  ref,
) {
  const t = useStrings();
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [innerValue, setInnerValue] = useState(rest.defaultValue ?? '');
  const isPassword = type === 'password';
  const inputType = isPassword && revealed ? 'text' : type;
  const onChange = (v: string) => {
    setInnerValue(v);
    rest.onChange?.(v);
  };

  useEffect(() => () => clearTimeout(copyTimer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(String(rest.value ?? innerValue));
      setCopied(true);
      clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard not available */
    }
  };

  return (
    <AriaTextField {...rest} onChange={onChange} type={inputType} className={clsx(styles.field, className)}>
      {label && (
        <Label className={styles.label}>
          {label}
          {rest.isRequired && (
            <span className={styles.required} aria-hidden="true">
              *
            </span>
          )}
        </Label>
      )}
      <Group className={styles.control} data-multiline={multiline || undefined}>
        {iconStart && <Icon icon={iconStart} size={20} className={styles.iconStart} />}
        {prefix && <span className={styles.affix} dir={affixDir(prefix)}>{prefix}</span>}
        {multiline ? (
          <TextArea ref={ref} rows={rows} placeholder={placeholder} className={styles.input} />
        ) : (
          <Input ref={ref} placeholder={placeholder} className={styles.input} />
        )}
        {suffix && <span className={styles.affix} dir={affixDir(suffix)}>{suffix}</span>}
        {isPassword && (
          <AriaButton
            className={styles.action}
            onPress={() => setRevealed((r) => !r)}
            aria-label={revealed ? t('hidePassword') : t('showPassword')}
            isDisabled={rest.isDisabled}
          >
            <Icon icon={revealed ? RiEyeOffLine : RiEyeLine} size={20} />
          </AriaButton>
        )}
        {copyable && (
          <AriaButton className={styles.action} onPress={copy} aria-label={copied ? t('copied') : t('copy')} isDisabled={rest.isDisabled}>
            <Icon icon={copied ? RiCheckLine : RiFileCopyLine} size={20} />
          </AriaButton>
        )}
        {!isPassword && !copyable && iconEnd && <Icon icon={iconEnd} size={20} className={styles.iconEnd} />}
      </Group>
      {description && (
        <Text slot="description" className={styles.description}>
          {description}
        </Text>
      )}
      <FieldError className={styles.error}>{errorMessage}</FieldError>
    </AriaTextField>
  );
});
