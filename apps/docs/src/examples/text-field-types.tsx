import { TextField } from '@meayar/react';
import { RiMailLine, RiSearchLine } from '@remixicon/react';

export default function TextFieldTypes() {
  return (
    <div style={{ width: '100%', maxWidth: 360, display: 'grid', gap: 20 }}>
      <TextField label="بحث" type="search" placeholder="ابحث عن خدمة" iconStart={RiSearchLine} />
      <TextField label="البريد الإلكتروني" type="email" placeholder="name@example.sy" iconStart={RiMailLine} />
      <TextField label="كلمة المرور" type="password" defaultValue="Meayar2026" />
      <TextField label="رقم الموبايل" type="tel" prefix="+963" placeholder="9XX XXX XXX" />
      <TextField label="المبلغ" inputMode="decimal" suffix="ل.س" placeholder="0" />
      <TextField label="رابط المشاركة" type="url" defaultValue="https://example.gov.sy/s/8fK2" copyable isReadOnly />
    </div>
  );
}
