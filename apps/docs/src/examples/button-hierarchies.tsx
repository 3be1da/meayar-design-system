import { Button } from '@meayar/react';

export default function ButtonHierarchies() {
  return (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
      <Button hierarchy="primary">أساسي</Button>
      <Button hierarchy="secondary">ثانوي</Button>
      <Button hierarchy="outlined">محدّد</Button>
      <Button hierarchy="link">رابط</Button>
    </div>
  );
}
