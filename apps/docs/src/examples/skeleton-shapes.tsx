import { Skeleton } from '@meayar/react';

export default function SkeletonShapes() {
  return (
    <div style={{ width: '100%', maxWidth: 360, display: 'flex', gap: 12, alignItems: 'center' }}>
      <Skeleton variant="circle" width={48} height={48} />
      <Skeleton variant="text" lines={2} />
    </div>
  );
}
