import {
  Select as AriaSelect,
  type SelectProps as AriaSelectProps,
  Label,
  Button as AriaButton,
  SelectValue,
  Popover,
  ListBox,
  ListBoxItem,
  type ListBoxItemProps,
  Text,
  FieldError,
} from 'react-aria-components';
import { clsx } from 'clsx';
import { RiArrowDownSLine, RiCheckLine } from '@remixicon/react';
import type { ReactNode } from 'react';
import { Icon, type RemixIcon } from '../Icon/Icon';
import { useStrings } from '../../i18n/strings';
import styles from './Select.module.css';

export interface SelectProps<T extends object = object> extends Omit<AriaSelectProps<T>, 'children' | 'className'> {
  /** Field label (Figma: Label). */
  label?: ReactNode;
  /** Helper text under the field (Figma: Helper). */
  description?: ReactNode;
  errorMessage?: ReactNode;
  /** Icon at the start of the field (Figma: Leading Icon). */
  iconStart?: RemixIcon;
  /** Options. Use `<SelectItem>` children, or pass `items` with a render function. */
  children: ReactNode | ((item: T) => ReactNode);
  items?: Iterable<T>;
  className?: string;
}

/**
 * Pick one option from a list. Built on React Aria `Select`: keyboard typeahead,
 * screen reader announcements, and a popover that flips to stay on screen.
 * Figma: `Select` (Type = Single). Search and multiple selection come in a later release.
 */
export function Select<T extends object>({ label, description, errorMessage, iconStart, placeholder, children, items, className, ...rest }: SelectProps<T>) {
  const t = useStrings();
  return (
    <AriaSelect {...rest} placeholder={placeholder ?? t('selectPlaceholder')} className={clsx(styles.field, className)}>
      {label && (
        <Label className={styles.label}>
          {label}
          {rest.isRequired && <span className={styles.required} aria-hidden="true">*</span>}
        </Label>
      )}
      <AriaButton className={styles.trigger}>
        {iconStart && <Icon icon={iconStart} size={20} className={styles.icon} />}
        <SelectValue className={styles.value} />
        <Icon icon={RiArrowDownSLine} size={20} className={styles.chevron} />
      </AriaButton>
      {description && <Text slot="description" className={styles.description}>{description}</Text>}
      <FieldError className={styles.error}>{errorMessage}</FieldError>
      <Popover className={styles.popover} offset={6}>
        <ListBox items={items} className={styles.listbox}>
          {children}
        </ListBox>
      </Popover>
    </AriaSelect>
  );
}

export interface SelectItemProps extends Omit<ListBoxItemProps, 'children' | 'className'> {
  icon?: RemixIcon;
  /** Second line under the option text. */
  description?: ReactNode;
  children: ReactNode;
}

/** One option inside `Select`. `id` is the value you get in `onSelectionChange`. */
export function SelectItem({ icon, description, children, textValue, ...rest }: SelectItemProps) {
  return (
    <ListBoxItem {...rest} textValue={textValue ?? (typeof children === 'string' ? children : undefined)} className={styles.option}>
      {({ isSelected }) => (
        <>
          {icon && <Icon icon={icon} size={20} className={styles.optionIcon} />}
          <span className={styles.optionText}>
            <span>{children}</span>
            {description && <span className={styles.optionDesc}>{description}</span>}
          </span>
          {isSelected && <Icon icon={RiCheckLine} size={20} className={styles.check} />}
        </>
      )}
    </ListBoxItem>
  );
}
