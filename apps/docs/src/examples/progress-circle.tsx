import { Progress } from '@meayar/react';

export default function ProgressCircle() {
  return (
    <div style={{ display: 'flex', gap: 24, alignItems: 'flex-end', flexWrap: 'wrap' }}>
      <Progress variant="circle" size="sm" value={25} aria-label="التقدم" />
      <Progress variant="circle" size="md" value={50} aria-label="التقدم" />
      <Progress variant="circle" size="lg" value={75} label="نسبة الإنجاز" />
    </div>
  );
}
