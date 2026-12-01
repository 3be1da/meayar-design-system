import {
  Checkbox as AriaCheckbox,
  type CheckboxProps as AriaCheckboxProps,
  CheckboxGroup as AriaCheckboxGroup,
  type CheckboxGroupProps as AriaCheckboxGroupProps,
  Radio as AriaRadio,
  type RadioProps as AriaRadioProps,
  RadioGroup as AriaRadioGroup,
  type RadioGroupProps as AriaRadioGroupProps,
  Switch as AriaSwitch,
  type SwitchProps as AriaSwitchProps,
  Label,
  Text,
  FieldError,
} from 'react-aria-components';
import { clsx } from 'clsx';
import type { ReactNode } from 'react';
import styles from './FormControl.module.css';

type ControlSize = 'sm' | 'md';

interface LabelParts {
  /** Main label (Figma: Heading). */
  label?: ReactNode;
  /** Secondary line under the label (Figma: Description). */
  description?: ReactNode;
  /** Control size. `sm` 16px (Figma Form Control) · `md` 24px (Figma Control Only). Default `sm`. */
  size?: ControlSize;
}

function Texts({ label, description }: Pick<LabelParts, 'label' | 'description'>) {
  if (!label && !description) return null;
  return (
    <span className={styles.texts}>
      {label && <span className={styles.heading}>{label}</span>}
      {description && <span className={styles.description}>{description}</span>}
    </span>
  );
}

/* ---------------- Checkbox ---------------- */

export interface CheckboxProps extends Omit<AriaCheckboxProps, 'children' | 'className'>, LabelParts {
  className?: string;
}

/** Figma: `Form Control` with Control Type = Checkbox. Supports indeterminate. */
export function Checkbox({ label, description, size = 'sm', className, ...rest }: CheckboxProps) {
  return (
    <AriaCheckbox {...rest} data-size={size} className={clsx(styles.control, className)}>
      {({ isIndeterminate }) => (
        <>
          <span className={clsx(styles.box, styles.checkbox)} aria-hidden="true">
            <svg viewBox="0 0 24 24" className={styles.mark}>
              {isIndeterminate ? <path d="M6 12h12" /> : <path d="M5.5 12.5l4 4 9-9" />}
            </svg>
          </span>
          <Texts label={label} description={description} />
        </>
      )}
    </AriaCheckbox>
  );
}

export interface CheckboxGroupProps extends Omit<AriaCheckboxGroupProps, 'children' | 'className'> {
  label?: ReactNode;
  description?: ReactNode;
  errorMessage?: ReactNode;
  orientation?: 'vertical' | 'horizontal';
  className?: string;
  children: ReactNode;
}

export function CheckboxGroup({ label, description, errorMessage, orientation = 'vertical', className, children, ...rest }: CheckboxGroupProps) {
  return (
    <AriaCheckboxGroup {...rest} className={clsx(styles.group, className)}>
      {label && <Label className={styles.groupLabel}>{label}</Label>}
      <div className={styles.items} data-orientation={orientation}>
        {children}
      </div>
      {description && <Text slot="description" className={styles.groupDescription}>{description}</Text>}
      <FieldError className={styles.error}>{errorMessage}</FieldError>
    </AriaCheckboxGroup>
  );
}

/* ---------------- Radio ---------------- */

export interface RadioGroupProps extends Omit<AriaRadioGroupProps, 'children' | 'className'> {
  label?: ReactNode;
  description?: ReactNode;
  errorMessage?: ReactNode;
  className?: string;
  children: ReactNode;
}

/** Group of mutually exclusive options. Arrow keys follow reading direction in RTL. */
export function RadioGroup({ label, description, errorMessage, orientation = 'vertical', className, children, ...rest }: RadioGroupProps) {
  return (
    <AriaRadioGroup {...rest} orientation={orientation} className={clsx(styles.group, className)}>
      {label && <Label className={styles.groupLabel}>{label}</Label>}
      <div className={styles.items} data-orientation={orientation}>
        {children}
      </div>
      {description && <Text slot="description" className={styles.groupDescription}>{description}</Text>}
      <FieldError className={styles.error}>{errorMessage}</FieldError>
    </AriaRadioGroup>
  );
}

export interface RadioProps extends Omit<AriaRadioProps, 'children' | 'className'>, LabelParts {
  className?: string;
}

/** Figma: `Form Control` with Control Type = Radio. Use inside `RadioGroup`. */
export function Radio({ label, description, size = 'sm', className, ...rest }: RadioProps) {
  return (
    <AriaRadio {...rest} data-size={size} className={clsx(styles.control, className)}>
      <span className={clsx(styles.box, styles.radio)} aria-hidden="true" />
      <Texts label={label} description={description} />
    </AriaRadio>
  );
}

/* ---------------- Switch ---------------- */

export interface SwitchProps extends Omit<AriaSwitchProps, 'children' | 'className'>, Omit<LabelParts, 'size'> {
  className?: string;
}

/** Figma: `Form Control` with Control Type = Toggle. The knob slides toward the end in both directions. */
export function Switch({ label, description, className, ...rest }: SwitchProps) {
  return (
    <AriaSwitch {...rest} className={clsx(styles.control, className)}>
      <span className={styles.track} aria-hidden="true">
        <span className={styles.knob} />
      </span>
      <Texts label={label} description={description} />
    </AriaSwitch>
  );
}
