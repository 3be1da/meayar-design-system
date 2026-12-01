import { Accordion, AccordionItem } from '@meayar/react';
import { RiQuestionLine } from '@remixicon/react';

export default function AccordionDemo() {
  return (
    <div style={{ width: '100%', maxWidth: 600 }}>
      <Accordion defaultExpandedKeys={['time']}>
        <AccordionItem id="time" icon={RiQuestionLine} title="كم تستغرق معالجة الطلب؟">
          تتم معالجة معظم الطلبات خلال 3 أيام عمل، وتصلك رسالة نصية عند كل تحديث.
        </AccordionItem>
        <AccordionItem id="fees" icon={RiQuestionLine} title="هل يمكن استرداد الرسوم؟">
          تُسترد الرسوم كاملة إذا رُفض الطلب لأسباب لا تتعلق بالبيانات المدخلة.
        </AccordionItem>
        <AccordionItem id="track" icon={RiQuestionLine} title="كيف أتابع حالة الطلب؟">
          من صفحة «طلباتي» برقم الطلب أو رقم الهوية.
        </AccordionItem>
      </Accordion>
    </div>
  );
}
