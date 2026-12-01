import { Document } from '@meayar/react';

export default function DocumentDemo() {
  return (
    <div style={{ width: '100%', maxWidth: 520, display: 'grid', gap: 12 }}>
      <Document type="pdf" title="اللائحة التنفيذية لقانون الأحوال المدنية" size="2.4 MB" date="12 آذار 2026" href="#doc-1" />
      <Document type="word" title="نموذج طلب بيان عائلي" size="180 KB" date="3 شباط 2026" href="#doc-2" />
      <Document type="excel" title="إحصاءات الخدمات الإلكترونية 2025" size="640 KB" date="15 كانون الثاني 2026" href="#doc-3" />
    </div>
  );
}
