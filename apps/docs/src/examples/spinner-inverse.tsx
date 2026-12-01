import { Spinner } from '@meayar/react';

export default function SpinnerInverse() {
  return (
    <div style={{ padding: 16, borderRadius: 8, background: 'var(--color-background-brand)' }}>
      <Spinner color="inverse" label="جارٍ الحفظ" />
    </div>
  );
}
