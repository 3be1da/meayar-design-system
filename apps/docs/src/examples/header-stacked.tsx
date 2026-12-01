import { useState } from 'react';
import { Header } from '@meayar/react';
import { DemoLogo } from './demo/logo';
import { Viewport } from './demo/viewport';

export default function HeaderStacked() {
  const [lang, setLang] = useState('ar');
  return (
    <Viewport>
      <Header
        variant="stacked"
        navLabel="التنقل الرئيسي (مثال 2)"
        skipTo={false}
        logo={<DemoLogo />}
        items={[
          { label: 'الصفحة الرئيسية', href: '#' },
          { label: 'الخدمات', href: '#', current: true },
          { label: 'المركز الإعلامي', items: [{ label: 'الأخبار', href: '#' }, { label: 'الفعاليات', href: '#' }] },
          { label: 'اتصل بنا', href: '#' },
        ]}
        onSearch={() => {}}
        onAccount={() => {}}
        language={{ value: lang, onChange: setLang }}
      />
    </Viewport>
  );
}
