import { useCallback, useRef } from 'react';
import { AccessibilityToolbar, Link, Button } from '@meayar/react';

export default function AccessibilityToolbarDemo() {
  const area = useRef<HTMLDivElement>(null);
  // In an app, leave `target` out: settings apply to the whole page and are remembered.
  const target = useCallback(() => area.current, []);
  return (
    <div style={{ width: '100%', display: 'grid', gap: 16, justifyItems: 'end' }}>
      <div ref={area} style={{ width: '100%', padding: 16, borderRadius: 8, background: 'var(--color-background-surface)' }}>
        <h3 style={{ marginTop: 0 }}>تجديد جواز السفر</h3>
        <p>
          قدّم الطلب إلكترونياً وأرفق صورة البطاقة الشخصية. راجع <Link href="#">جدول الرسوم</Link> قبل الدفع.
        </p>
        <Button size="sm">ابدأ الخدمة</Button>
      </div>
      <AccessibilityToolbar position="static" target={target} storageKey={null} />
    </div>
  );
}
