import { Switch } from '@meayar/react';

// Use a switch for settings that apply immediately; use a checkbox inside forms.
export default function SwitchDemo() {
  return (
    <div style={{ display: 'grid', gap: 20 }}>
      <Switch label="إشعارات الجوال" description="تنبيه عند تغيّر حالة الطلب." defaultSelected />
      <Switch label="المصادقة الثنائية" />
      <Switch label="غير متاح لحسابك" isDisabled />
    </div>
  );
}
