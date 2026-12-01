import { Link } from '@meayar/react';

// external opens a new tab with rel="noopener noreferrer" and adds an icon.
export default function LinkExternal() {
  return (
    <div style={{ display: 'grid', gap: 12, justifyItems: 'start' }}>
      <Link href="https://example.gov.sy" external>بوابة الخدمات الحكومية</Link>
      <Link href="#help" size="sm">رابط صغير</Link>
      <Link isDisabled>رابط غير متاح</Link>
    </div>
  );
}
