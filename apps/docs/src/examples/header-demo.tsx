import { useState } from 'react';
import { Header, type NavItem } from '@meayar/react';
import { DemoLogo } from './demo/logo';
import { Viewport } from './demo/viewport';

const items: NavItem[] = [
  { label: 'الصفحة الرئيسية', href: '#', current: true },
  { label: 'عن الوزارة', items: [{ label: 'لمحة تاريخية', href: '#' }, { label: 'المهام والأهداف', href: '#' }, { label: 'كلمة الوزير', href: '#' }] },
  { label: 'القوانين والسياسات', items: [{ label: 'القوانين', href: '#' }, { label: 'القرارات', href: '#' }] },
  { label: 'الخدمات', href: '#' },
  { label: 'المركز الإعلامي', items: [{ label: 'الأخبار', href: '#' }, { label: 'البيانات الصحفية', href: '#' }] },
  { label: 'اتصل بنا', href: '#' },
];

export default function HeaderDemo() {
  const [lang, setLang] = useState('ar');
  return (
    <Viewport>
      <Header
        logo={<DemoLogo />}
        items={items}
        onSearch={() => {}}
        accountHref="#"
        language={{ value: lang, onChange: setLang }}
      />
    </Viewport>
  );
}
