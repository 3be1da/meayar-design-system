import { Button } from '@meayar/react';

export default function ButtonSizes() {
  return (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center' }}>
      <Button size="xl">كبير جداً</Button>
      <Button size="lg">كبير</Button>
      <Button size="md">متوسط</Button>
      <Button size="sm">صغير</Button>
      <Button size="xs">صغير جداً</Button>
    </div>
  );
}
