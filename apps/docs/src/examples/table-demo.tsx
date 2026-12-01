import { useMemo, useState } from 'react';
import { Table, TableHeader, Column, TableBody, Row, Cell, Tag } from '@meayar/react';
import type { SortDescriptor, Selection } from 'react-aria-components';

const ROWS = [
  { id: '1043', service: 'تجديد جواز السفر', name: 'أحمد حسن', date: '2026-10-12', fee: 25000, status: 'مكتمل' },
  { id: '1038', service: 'شهادة ميلاد', name: 'لينا خالد', date: '2026-10-10', fee: 0, status: 'قيد المراجعة' },
  { id: '1031', service: 'شهادة سواقة', name: 'سارة يوسف', date: '2026-10-08', fee: 40000, status: 'مرفوض' },
  { id: '1027', service: 'سجل تجاري', name: 'عمر سعد', date: '2026-10-05', fee: 150000, status: 'مكتمل' },
];
const COLOR = { مكتمل: 'green', 'قيد المراجعة': 'yellow', مرفوض: 'red' } as const;

export default function TableDemo() {
  const [sort, setSort] = useState<SortDescriptor>({ column: 'date', direction: 'descending' });
  const [selected, setSelected] = useState<Selection>(new Set());
  const rows = useMemo(() => {
    const key = sort.column as keyof (typeof ROWS)[number];
    const sorted = [...ROWS].sort((a, b) => (a[key] < b[key] ? -1 : a[key] > b[key] ? 1 : 0));
    return sort.direction === 'descending' ? sorted.reverse() : sorted;
  }, [sort]);
  return (
    <div style={{ width: '100%', display: 'grid', gap: 8 }}>
      <Table aria-label="الطلبات" sortDescriptor={sort} onSortChange={setSort} selectionMode="multiple" selectedKeys={selected} onSelectionChange={setSelected}>
        <TableHeader>
          <Column id="service" isRowHeader allowsSorting>الطلب</Column>
          <Column id="name" allowsSorting>مقدم الطلب</Column>
          <Column id="date" allowsSorting>التاريخ</Column>
          <Column id="fee" allowsSorting align="end">الرسوم</Column>
          <Column id="status">الحالة</Column>
        </TableHeader>
        <TableBody items={rows}>
          {(r) => (
            <Row id={r.id}>
              <Cell>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <strong style={{ fontWeight: 500 }}>{r.service}</strong>
                  <span style={{ fontSize: 12, color: 'var(--table-text-cell-secondary)' }} dir="ltr">#2026-{r.id}</span>
                </div>
              </Cell>
              <Cell>{r.name}</Cell>
              <Cell><span dir="ltr">{r.date}</span></Cell>
              <Cell align="end">{r.fee ? `${r.fee.toLocaleString('en-US')} ل.س` : 'مجاناً'}</Cell>
              <Cell><Tag size="sm" color={COLOR[r.status as keyof typeof COLOR]}>{r.status}</Tag></Cell>
            </Row>
          )}
        </TableBody>
      </Table>
      <span style={{ fontSize: 13, color: 'var(--color-text-tertiary)' }}>
        المحدد: {selected === 'all' ? 'الكل' : selected.size}
      </span>
    </div>
  );
}
