import { CookieConsent } from '@meayar/react';

export default function CookieConsentCard() {
  return <CookieConsent layout="card" title="ملفات تعريف الارتباط" position="static" isOpen settingsHref="#" onChoice={() => {}} />;
}
