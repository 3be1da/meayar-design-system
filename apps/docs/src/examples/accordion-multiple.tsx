import { Accordion, AccordionItem } from '@meayar/react';

export default function AccordionMultiple() {
  return (
    <div style={{ width: '100%', maxWidth: 600 }}>
      <Accordion allowsMultipleExpanded separators={false} defaultExpandedKeys={['a', 'b']}>
        <AccordionItem id="a" title="المستندات المطلوبة">صورة الهوية، وعقد الإيجار.</AccordionItem>
        <AccordionItem id="b" title="شروط التقديم">أن يكون مقدم الطلب فوق 18 سنة.</AccordionItem>
        <AccordionItem id="c" title="غير متاح" isDisabled>—</AccordionItem>
      </Accordion>
    </div>
  );
}
