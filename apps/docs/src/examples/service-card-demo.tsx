import { ServiceCard } from '@meayar/react';
import { RiFileList3Line, RiIdCardLine, RiCarLine, RiTimeLine, RiWalletLine, RiGlobalLine, RiBuildingLine } from '@remixicon/react';

export default function ServiceCardDemo() {
  return (
    <div style={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
      <ServiceCard
        href="#birth"
        icon={RiFileList3Line}
        category="الأحوال المدنية"
        title="بيان قيد ولادة"
        description="اطلب بياناً رسمياً بقيد الولادة واستلمه إلكترونياً."
        meta={[
          { icon: RiTimeLine, label: 'في نفس اليوم' },
          { icon: RiWalletLine, label: '5,000 ل.س' },
          { icon: RiGlobalLine, label: 'إلكترونية' },
        ]}
      />
      <ServiceCard
        href="#id"
        icon={RiIdCardLine}
        category="الأحوال المدنية"
        title="تجديد البطاقة الشخصية"
        description="جدّد بطاقتك الشخصية وحدّد موعد التصوير في أقرب مركز."
        meta={[
          { icon: RiTimeLine, label: '3 أيام عمل' },
          { icon: RiBuildingLine, label: 'حضورية' },
        ]}
      />
      <ServiceCard icon={RiCarLine} category="النقل" title="نقل ملكية مركبة" description="الخدمة متوقفة مؤقتاً للصيانة." isDisabled />
    </div>
  );
}
