import { useEffect, useState } from 'react';
import { Card, Skeleton, Button } from '@meayar/react';

// aria-busy tells screen readers the region is loading; the skeleton itself is hidden from them.
export default function SkeletonDemo() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (!loading) return;
    const t = setTimeout(() => setLoading(false), 2500);
    return () => clearTimeout(t);
  }, [loading]);
  return (
    <div style={{ width: '100%', maxWidth: 320, display: 'grid', gap: 12 }} aria-busy={loading}>
      {loading ? <Skeleton variant="card" /> : <Card title="تجديد جواز السفر" description="قدّم الطلب إلكترونياً واستلم الجواز من المركز الذي تختاره." actions={<Button size="sm">ابدأ الخدمة</Button>} />}
      <Button size="sm" hierarchy="link" color="gray" onPress={() => setLoading(true)}>
        إعادة التحميل
      </Button>
    </div>
  );
}
