import {
  DatePicker as AriaDatePicker,
  type DatePickerProps as AriaDatePickerProps,
  type DateValue,
  Label,
  Group,
  DateInput,
  DateSegment,
  Button as AriaButton,
  Popover,
  Dialog,
  Calendar as AriaCalendar,
  type CalendarProps as AriaCalendarProps,
  CalendarGrid,
  CalendarGridHeader,
  CalendarHeaderCell,
  CalendarGridBody,
  CalendarCell,
  Heading,
  Text,
  FieldError,
} from 'react-aria-components';
import { clsx } from 'clsx';
import { RiCalendarLine, RiArrowLeftSLine, RiArrowRightSLine } from '@remixicon/react';
import type { ReactNode } from 'react';
import { Icon } from '../Icon/Icon';
import styles from './DatePicker.module.css';

export interface DatePickerProps<T extends DateValue = DateValue> extends Omit<AriaDatePickerProps<T>, 'className' | 'children'> {
  label?: ReactNode;
  description?: ReactNode;
  errorMessage?: ReactNode | ((v: { validationErrors: string[] }) => ReactNode);
  className?: string;
}

/**
 * Date field with a calendar popover. Type the date segment by segment, or pick it.
 * Values are `@internationalized/date` objects (`parseDate('2026-10-28')`), so there are
 * no time-zone surprises. The calendar system follows the locale: pass
 * `locale="ar-SA-u-ca-islamic-umalqura"` to MeayarProvider for Hijri. Figma: `Date Picker`.
 */
export function DatePicker<T extends DateValue>({ label, description, errorMessage, className, ...rest }: DatePickerProps<T>) {
  return (
    <AriaDatePicker {...rest} className={clsx(styles.field, className)}>
      {label && (
        <Label className={styles.label}>
          {label}
          {rest.isRequired && <span className={styles.required} aria-hidden="true">*</span>}
        </Label>
      )}
      <Group className={styles.control}>
        <DateInput className={styles.input}>{(segment) => <DateSegment segment={segment} className={styles.segment} />}</DateInput>
        <AriaButton className={styles.trigger}>
          <Icon icon={RiCalendarLine} size={20} />
        </AriaButton>
      </Group>
      {description && <Text slot="description" className={styles.description}>{description}</Text>}
      <FieldError className={styles.error}>{errorMessage}</FieldError>
      <Popover className={styles.popover} placement="bottom end" offset={6}>
        <Dialog className={styles.dialog}>
          <Calendar />
        </Dialog>
      </Popover>
    </AriaDatePicker>
  );
}

export type CalendarProps<T extends DateValue = DateValue> = Omit<AriaCalendarProps<T>, 'className' | 'children'> & { className?: string };

/** Month grid used inside DatePicker. Can also be placed on the page on its own. */
export function Calendar<T extends DateValue>({ className, ...rest }: CalendarProps<T>) {
  return (
    <AriaCalendar {...rest} className={clsx(styles.calendar, className)}>
      <header className={styles.calHeader}>
        <AriaButton slot="previous" className={styles.navBtn}>
          <Icon icon={RiArrowLeftSLine} size={20} flipInRtl />
        </AriaButton>
        <Heading className={styles.heading} />
        <AriaButton slot="next" className={styles.navBtn}>
          <Icon icon={RiArrowRightSLine} size={20} flipInRtl />
        </AriaButton>
      </header>
      <CalendarGrid className={styles.grid} weekdayStyle="short">
        <CalendarGridHeader>{(day) => <CalendarHeaderCell className={styles.weekday}>{day}</CalendarHeaderCell>}</CalendarGridHeader>
        <CalendarGridBody>{(date) => <CalendarCell date={date} className={styles.cell} />}</CalendarGridBody>
      </CalendarGrid>
    </AriaCalendar>
  );
}
