import { Button, EmptyState } from '@meayar/react';

export default function EmptyTypes() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16, width: '100%' }}>
      <EmptyState type="no-results" description="جرّب كلمات أخرى أو أزل بعض عوامل التصفية." actions={<Button size="sm" hierarchy="outlined" color="gray">مسح الفلاتر</Button>} />
      <EmptyState type="error" description="تعذّر تحميل الطلبات. تحقق من الاتصال ثم أعد المحاولة." actions={<Button size="sm">إعادة المحاولة</Button>} />
    </div>
  );
}
