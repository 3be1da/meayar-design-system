import { useState } from 'react';
import { Button, Stepper } from '@meayar/react';

const STEPS = [
  { title: 'بيانات مقدم الطلب', description: 'المعلومات الشخصية' },
  { title: 'المستندات', description: 'رفع الملفات المطلوبة' },
  { title: 'الدفع', description: 'سداد رسوم الخدمة' },
  { title: 'المراجعة', description: 'التأكيد والإرسال' },
];

export default function StepperDemo() {
  const [step, setStep] = useState(1);
  return (
    <div style={{ width: '100%', display: 'grid', gap: 24 }}>
      <Stepper steps={STEPS} current={step} aria-label="خطوات الطلب" />
      <div style={{ display: 'flex', gap: 8 }}>
        <Button size="sm" hierarchy="outlined" color="gray" isDisabled={step === 0} onPress={() => setStep((s) => s - 1)}>السابق</Button>
        <Button size="sm" isDisabled={step === STEPS.length} onPress={() => setStep((s) => s + 1)}>التالي</Button>
      </div>
    </div>
  );
}
