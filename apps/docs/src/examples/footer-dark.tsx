import { useState } from 'react';
import { Footer, LanguageSwitcher } from '@meayar/react';
import { DemoLogo } from './demo/logo';
import { Viewport } from './demo/viewport';

export default function FooterDark() {
  const [lang, setLang] = useState('ar');
  return (
    <Viewport>
      <Footer
        tone="dark"
        navLabel="روابط الموقع (مثال داكن)"
        logo={<DemoLogo />}
        columns={[
          { title: 'عن الوزارة', links: [{ label: 'لمحة تاريخية', href: '#' }, { label: 'كلمة الوزير', href: '#' }] },
          { title: 'روابط مفيدة', links: [{ label: 'سياسة الخصوصية', href: '#' }, { label: 'خريطة الموقع', href: '#' }] },
        ]}
        social={[
          { network: 'facebook', href: '#' },
          { network: 'telegram', href: '#' },
          { network: 'youtube', href: '#' },
        ]}
        bottom={<LanguageSwitcher value={lang} onChange={setLang} />}
      />
    </Viewport>
  );
}
