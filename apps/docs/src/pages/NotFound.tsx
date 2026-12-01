import { Button } from '@meayar/react';
import { navigate } from '../site/router';
import { PageHeader } from '../site/Doc';

export function NotFound() {
  return (
    <>
      <PageHeader title="الصفحة غير موجودة" description="ربما تغيّر اسم الصفحة. ابحث عنها بـ ⌘K أو ارجع إلى المقدمة." />
      <Button onPress={() => navigate('introduction')}>المقدمة</Button>
    </>
  );
}
