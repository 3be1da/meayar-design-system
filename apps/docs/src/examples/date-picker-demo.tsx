import { DatePicker } from '@meayar/react';
import { parseDate } from '@internationalized/date';

export default function DatePickerDemo() {
  return (
    <div style={{ width: '100%', maxWidth: 320 }}>
      <DatePicker label="تاريخ الموعد" defaultValue={parseDate('2026-11-04')} description="اكتب التاريخ أو اختره من التقويم." isRequired />
    </div>
  );
}
