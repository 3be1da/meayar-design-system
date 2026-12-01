import { Progress } from '@meayar/react';

export default function ProgressDemo() {
  return (
    <div style={{ width: '100%', maxWidth: 360, display: 'grid', gap: 24 }}>
      <Progress label="اكتمال الملف الشخصي" value={80} />
      <Progress label="المستندات المرفوعة" value={3} maxValue={5} valueLabel="3 من 5 مستندات" />
    </div>
  );
}
