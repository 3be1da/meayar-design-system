import { Footer, type FooterColumn } from '@meayar/react';
import { DemoLogo } from './demo/logo';
import { Viewport } from './demo/viewport';

const columns: FooterColumn[] = [
  {
    title: 'عن الوزارة',
    links: [
      { label: 'لمحة تاريخية', href: '#' },
      { label: 'المهام والأهداف', href: '#' },
      { label: 'الهيئات والمؤسسات', href: '#' },
      { label: 'الهيكل التنظيمي', href: '#' },
    ],
  },
  {
    title: 'روابط مفيدة',
    links: [
      { label: 'إخلاء المسؤولية', href: '#' },
      { label: 'سياسة الخصوصية', href: '#' },
      { label: 'الشروط والأحكام', href: '#' },
      { label: 'خريطة الموقع', href: '#' },
    ],
  },
  {
    title: 'مواقع حكومية',
    links: [
      { label: 'رئاسة مجلس الوزراء', href: '#' },
      { label: 'مجلس الشعب السوري', href: '#' },
      { label: 'بوابة الخدمات الحكومية', href: '#' },
    ],
  },
];

export default function FooterDemo() {
  return (
    <Viewport>
      <Footer
        logo={<DemoLogo />}
        columns={columns}
        contact={{ phone: '+963 11 123 4567', tollFree: '800 123' }}
        social={[
          { network: 'facebook', href: '#' },
          { network: 'x', href: '#' },
          { network: 'instagram', href: '#' },
          { network: 'linkedin', href: '#' },
        ]}
      />
    </Viewport>
  );
}
