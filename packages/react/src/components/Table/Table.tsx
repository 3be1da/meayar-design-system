import {
  Table as AriaTable,
  type TableProps as AriaTableProps,
  TableHeader as AriaTableHeader,
  type TableHeaderProps as AriaTableHeaderProps,
  Column as AriaColumn,
  type ColumnProps as AriaColumnProps,
  TableBody as AriaTableBody,
  type TableBodyProps as AriaTableBodyProps,
  Row as AriaRow,
  type RowProps as AriaRowProps,
  Cell as AriaCell,
  type CellProps as AriaCellProps,
  Collection,
  useTableOptions,
} from 'react-aria-components';
import { clsx } from 'clsx';
import { RiArrowUpLine, RiArrowDownLine, RiArrowUpDownLine } from '@remixicon/react';
import type { ReactNode } from 'react';
import { Icon } from '../Icon/Icon';
import { Checkbox } from '../FormControl/FormControl';
import styles from './Table.module.css';

export interface TableProps extends Omit<AriaTableProps, 'className'> {
  className?: string;
}

/**
 * Selection checkboxes get localized labels from React Aria ("تحديد الكل" / "Select all").
 *
 * Rows and columns of data with sorting, row selection and full keyboard navigation.
 * Built on React Aria `Table`. Wrap in a container with `overflow-x: auto` on small screens
 * (done for you). Figma: `Table`.
 */
export function Table({ className, ...rest }: TableProps) {
  return (
    <div className={styles.wrap}>
      <AriaTable {...rest} className={clsx(styles.table, className)} />
    </div>
  );
}

export function TableHeader<T extends object>({ columns, children, className, ...rest }: Omit<AriaTableHeaderProps<T>, 'className'> & { className?: string }) {
  const { selectionBehavior, selectionMode, allowsDragging } = useTableOptions();
  return (
    <AriaTableHeader {...rest} className={clsx(styles.header, className)}>
      {allowsDragging && <AriaColumn />}
      {selectionBehavior === 'toggle' && selectionMode !== 'none' && (
        <AriaColumn className={styles.selectCol}>
          {selectionMode === 'multiple' && <Checkbox slot="selection" />}
        </AriaColumn>
      )}
      <Collection items={columns}>{children}</Collection>
    </AriaTableHeader>
  );
}

export interface ColumnProps extends Omit<AriaColumnProps, 'className' | 'children'> {
  children: ReactNode;
  /** Text alignment. Use `end` for numbers and amounts. */
  align?: 'start' | 'end';
  className?: string;
}

export function Column({ children, align = 'start', className, ...rest }: ColumnProps) {
  return (
    <AriaColumn {...rest} className={clsx(styles.column, className)} data-align={align}>
      {({ allowsSorting, sortDirection }) => (
        <span className={styles.columnInner}>
          <span>{children}</span>
          {allowsSorting && (
            <Icon
              icon={sortDirection === 'ascending' ? RiArrowUpLine : sortDirection === 'descending' ? RiArrowDownLine : RiArrowUpDownLine}
              size={16}
              className={styles.sort}
            />
          )}
        </span>
      )}
    </AriaColumn>
  );
}

export function TableBody<T extends object>({ className, ...rest }: Omit<AriaTableBodyProps<T>, 'className'> & { className?: string }) {
  return <AriaTableBody {...rest} className={clsx(styles.body, className)} />;
}

export function Row<T extends object>({ id, columns, children, className, ...rest }: Omit<AriaRowProps<T>, 'className'> & { className?: string }) {
  const { selectionBehavior, selectionMode, allowsDragging } = useTableOptions();
  return (
    <AriaRow id={id} {...rest} className={clsx(styles.row, className)}>
      {allowsDragging && <AriaCell />}
      {selectionBehavior === 'toggle' && selectionMode !== 'none' && (
        <AriaCell className={styles.selectCell}>
          <Checkbox slot="selection" />
        </AriaCell>
      )}
      <Collection items={columns}>{children}</Collection>
    </AriaRow>
  );
}

export interface CellProps extends Omit<AriaCellProps, 'className'> {
  /** Text alignment. Match the column. */
  align?: 'start' | 'end';
  className?: string;
}

export function Cell({ align = 'start', className, ...rest }: CellProps) {
  return <AriaCell {...rest} className={clsx(styles.cell, className)} data-align={align} />;
}
