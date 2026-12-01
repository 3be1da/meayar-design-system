import { Spinner } from '@meayar/react';

export default function SpinnerDemo() {
  return (
    <div style={{ display: 'flex', gap: 24, alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>
      <Spinner size="sm" />
      <Spinner size="md" />
      <Spinner size="lg" />
      <Spinner label="جارٍ تحميل البيانات…" />
    </div>
  );
}
