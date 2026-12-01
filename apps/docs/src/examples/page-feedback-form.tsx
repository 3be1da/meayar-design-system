import { PageFeedback } from '@meayar/react';

export default function PageFeedbackForm() {
  return (
    <div style={{ width: '100%' }}>
      <PageFeedback
        defaultState="form"
        maxLength={300}
        reasons={[
          { id: 'fees', label: 'الرسوم غير صحيحة' },
          { id: 'docs', label: 'الوثائق المطلوبة ناقصة' },
          { id: 'other', label: 'سبب آخر' },
        ]}
      />
    </div>
  );
}
