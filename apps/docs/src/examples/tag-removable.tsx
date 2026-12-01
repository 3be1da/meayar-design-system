import { useState } from 'react';
import { Tag } from '@meayar/react';

export default function TagRemovable() {
  const [filters, setFilters] = useState(['دمشق', 'خدمات الأفراد', 'آخر 30 يوماً']);
  return (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      {filters.map((f) => (
        <Tag key={f} size="lg" color="primary" onRemove={() => setFilters((x) => x.filter((y) => y !== f))} removeLabel={`إزالة ${f}`}>
          {f}
        </Tag>
      ))}
      {!filters.length && <span>لا توجد عوامل تصفية.</span>}
    </div>
  );
}
