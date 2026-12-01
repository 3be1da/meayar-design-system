import { Table, TableHeader, Column, TableBody, EmptyState } from '@meayar/react';

export default function TableEmpty() {
  return (
    <div style={{ width: '100%' }}>
      <Table aria-label="المستندات">
        <TableHeader>
          <Column isRowHeader>المستند</Column>
          <Column>تاريخ الرفع</Column>
        </TableHeader>
        <TableBody renderEmptyState={() => <EmptyState type="no-data" title="لا توجد مستندات" description="ارفع أول مستند ليظهر هنا." />}>
          {[]}
        </TableBody>
      </Table>
    </div>
  );
}
