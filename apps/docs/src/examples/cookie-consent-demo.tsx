import { useState } from 'react';
import { CookieConsent, Button } from '@meayar/react';

export default function CookieConsentDemo() {
  const [choice, setChoice] = useState<string | null>(null);
  return (
    <div style={{ width: '100%', display: 'grid', gap: 16, justifyItems: 'center' }}>
      {choice ? (
        <>
          <p>الاختيار: {choice === 'all' ? 'قبول الكل' : 'الضرورية فقط'}</p>
          <Button size="sm" hierarchy="outlined" color="gray" onPress={() => setChoice(null)}>
            إظهار الإشعار مجدداً
          </Button>
        </>
      ) : (
        // In an app: position is "fixed" (the default), and you save the choice in a cookie
        <CookieConsent position="static" settingsHref="#" onChoice={setChoice} />
      )}
    </div>
  );
}
