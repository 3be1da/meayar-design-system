import { DatePicker } from '@meayar/react';
import { today, getLocalTimeZone, isWeekend, type DateValue } from '@internationalized/date';
import { useLocale } from 'react-aria-components';

// minValue blocks past dates; isDateUnavailable greys out weekends (Friday and Saturday in Syria).
export default function DatePickerValidation() {
  const { locale } = useLocale();
  const now = today(getLocalTimeZone());
  return (
    <div style={{ width: '100%', maxWidth: 320 }}>
      <DatePicker
        label="موعد المراجعة"
        minValue={now}
        maxValue={now.add({ months: 2 })}
        isDateUnavailable={(d: DateValue) => isWeekend(d, locale)}
        description="أيام العمل خلال الشهرين القادمين."
        errorMessage="اختر يوم عمل خلال الشهرين القادمين."
      />
    </div>
  );
}
