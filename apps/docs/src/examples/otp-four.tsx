import { OTPInput } from '@meayar/react';

export default function OtpFour() {
  return (
    <div style={{ display: 'grid', gap: 24 }}>
      <OTPInput length={4} label="رمز من 4 أرقام" defaultValue="48" />
      <OTPInput length={4} label="غير متاح" isDisabled />
    </div>
  );
}
