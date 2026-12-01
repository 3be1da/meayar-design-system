import { Alert } from '@meayar/react';
import { RiInformationLine } from '@remixicon/react';

export default function AlertVariants() {
  return (
    <div style={{ display: 'grid', gap: 12, width: '100%' }}>
      <Alert variant="inverse" icon={RiInformationLine}>inverse — مطابق لتصميم فيجما</Alert>
      <Alert variant="brand" icon={RiInformationLine}>brand — إعلان مهم من الجهة</Alert>
      <Alert variant="subtle" icon={RiInformationLine}>subtle — معلومة مساعدة</Alert>
      <Alert variant="neutral" icon={RiInformationLine}>neutral — ملاحظة عامة</Alert>
    </div>
  );
}
