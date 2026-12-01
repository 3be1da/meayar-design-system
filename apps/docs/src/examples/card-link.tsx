import { Card } from '@meayar/react';
import { RiIdCardLine, RiBuilding2Line, RiCarLine } from '@remixicon/react';

// With href the whole card is clickable, while screen readers hear one link named by the title.
export default function CardLink() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, width: '100%' }}>
      <Card href="#id" icon={RiIdCardLine} title="البطاقة الشخصية" description="إصدار، تجديد، بدل ضائع." />
      <Card href="#cr" icon={RiBuilding2Line} title="السجل التجاري" description="تسجيل وتعديل المنشآت." />
      <Card icon={RiCarLine} title="المركبات" description="قريباً" isDisabled />
    </div>
  );
}
