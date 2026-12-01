import { Navbar } from '@meayar/react';
import { RiHome5Line } from '@remixicon/react';

export default function NavbarDemo() {
  return (
    <div style={{ width: '100%', borderBottom: '1px solid var(--navbar-border-bottom)', paddingBottom: 8 }}>
      <Navbar
        items={[
          { label: 'الصفحة الرئيسية', href: '#', icon: RiHome5Line },
          {
            label: 'عن الوزارة',
            items: [
              { label: 'لمحة تاريخية', href: '#' },
              { label: 'المهام والأهداف', href: '#' },
              { label: 'الهيكل التنظيمي', href: '#' },
            ],
          },
          { label: 'الخدمات', href: '#', current: true },
          { label: 'المركز الإعلامي', items: [{ label: 'الأخبار', href: '#' }, { label: 'البيانات الصحفية', href: '#' }] },
          { label: 'اتصل بنا', href: '#' },
        ]}
      />
    </div>
  );
}
