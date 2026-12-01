import { useState } from 'react';
import { Pagination } from '@meayar/react';

export default function PaginationDemo() {
  const [page, setPage] = useState(4);
  return (
    <div style={{ width: '100%' }}>
      <Pagination aria-label="ترقيم صفحات الطلبات" page={page} totalPages={24} onChange={setPage} summary={`عرض ${(page - 1) * 10 + 1}–${page * 10} من 240 طلباً`} />
    </div>
  );
}
