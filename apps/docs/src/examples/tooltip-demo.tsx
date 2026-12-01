import { Button, Tooltip } from '@meayar/react';
import { RiQuestionLine } from '@remixicon/react';

// Opens on hover and on keyboard focus; Escape closes it.
export default function TooltipDemo() {
  return (
    <Tooltip title="رقم الطلب" description="تجده في رسالة التأكيد التي وصلتك بعد الإرسال.">
      <Button hierarchy="outlined" color="gray" iconOnly iconStart={RiQuestionLine} aria-label="أين أجد رقم الطلب؟" />
    </Tooltip>
  );
}
