import { useState } from 'react';
import { LanguageSwitcher } from '@meayar/react';

export default function LanguageSwitcherDemo() {
  const [lang, setLang] = useState('ar');
  return (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
      <LanguageSwitcher value={lang} onChange={setLang} />
      <LanguageSwitcher value={lang} onChange={setLang} variant="ghost" />
      <div style={{ background: 'var(--color-primary-sy-500)', padding: 12, borderRadius: 8 }}>
        <LanguageSwitcher value={lang} onChange={setLang} variant="brand" />
      </div>
      <LanguageSwitcher
        value={lang}
        onChange={setLang}
        iconOnly
        languages={[
          { code: 'ar', label: 'العربية' },
          { code: 'en', label: 'English' },
          { code: 'fr', label: 'Français' },
          { code: 'ku', label: 'Kurdî' },
        ]}
      />
    </div>
  );
}
