import { useState } from 'react';
import { OTPInput, Spinner } from '@meayar/react';

// Try pasting "483920". Arabic-Indic digits (٤٨٣) are converted automatically.
export default function OtpDemo() {
  const [state, setState] = useState<'idle' | 'checking' | 'error'>('idle');
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <OTPInput
        label="رمز التحقق"
        description="أدخل الرمز المرسل إلى الجوال المنتهي بـ 4567."
        errorMessage="الرمز غير صحيح. تبقّت محاولتان."
        isInvalid={state === 'error'}
        onChange={() => setState('idle')}
        onComplete={(code) => {
          setState('checking');
          setTimeout(() => setState(code === '123456' ? 'idle' : 'error'), 900);
        }}
      />
      {state === 'checking' && <Spinner size="sm" label="جارٍ التحقق…" />}
    </div>
  );
}
