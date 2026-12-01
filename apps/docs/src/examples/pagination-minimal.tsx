import { useState } from 'react';
import { Pagination } from '@meayar/react';

export default function PaginationMinimal() {
  const [page, setPage] = useState(1);
  return <Pagination aria-label="ترقيم مختصر" variant="minimal" page={page} totalPages={8} onChange={setPage} />;
}
