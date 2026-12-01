import { Button } from '@meayar/react';

export default function ButtonGray() {
  return (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
      <Button color="gray" hierarchy="primary">أساسي</Button>
      <Button color="gray" hierarchy="secondary">ثانوي</Button>
      <Button color="gray" hierarchy="outlined">محدّد</Button>
      <Button color="gray" hierarchy="link">رابط</Button>
    </div>
  );
}
