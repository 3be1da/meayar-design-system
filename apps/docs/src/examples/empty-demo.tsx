import { Button, EmptyState } from '@meayar/react';
import { RiAddLine } from '@remixicon/react';

export default function EmptyDemo() {
  return (
    <EmptyState
      title="لا توجد طلبات بعد"
      description="عندما تقدّم على خدمة ستظهر طلباتك هنا مع حالتها."
      actions={<Button iconStart={RiAddLine}>تقديم طلب جديد</Button>}
    />
  );
}
