import { Alert, Button } from '@meayar/react';
import { RiInformationLine } from '@remixicon/react';

export default function AlertDemo() {
  return (
    <Alert
      icon={RiInformationLine}
      onClose={() => {}}
      actions={<Button size="sm" hierarchy="secondary">مراجعة</Button>}
    >
      تم تحديث سياسة الخصوصية. يرجى مراجعة التغييرات قبل المتابعة.
    </Alert>
  );
}
