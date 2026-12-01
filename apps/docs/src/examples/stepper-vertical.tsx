import { Stepper } from '@meayar/react';

export default function StepperVertical() {
  return (
    <Stepper
      orientation="vertical"
      current={2}
      steps={[
        { title: 'تم استلام الطلب', description: '12 أكتوبر، 9:40 ص' },
        { title: 'قيد المراجعة', description: '13 أكتوبر، 11:15 ص' },
        { title: 'بانتظار الدفع', description: 'آخر موعد: 20 أكتوبر' },
        { title: 'إصدار الشهادة' },
      ]}
    />
  );
}
