import { Link } from '@meayar/react';

export default function LinkDemo() {
  return (
    <p style={{ margin: 0, maxWidth: 420, lineHeight: 1.9 }}>
      بإرسال الطلب فأنت توافق على <Link href="#terms">الشروط والأحكام</Link> و<Link href="#privacy">سياسة الخصوصية</Link>.
    </p>
  );
}
