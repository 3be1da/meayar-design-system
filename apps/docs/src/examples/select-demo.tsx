import { Select, SelectItem } from '@meayar/react';
import { RiMapPinLine } from '@remixicon/react';

export default function SelectDemo() {
  return (
    <div style={{ width: '100%', maxWidth: 320 }}>
      <Select label="المحافظة" iconStart={RiMapPinLine} description="اختر محافظة الإقامة الحالية." isRequired>
        <SelectItem id="damascus">دمشق</SelectItem>
        <SelectItem id="aleppo">حلب</SelectItem>
        <SelectItem id="homs">حمص</SelectItem>
        <SelectItem id="latakia">اللاذقية</SelectItem>
        <SelectItem id="hama">حماة</SelectItem>
        <SelectItem id="tartus">طرطوس</SelectItem>
      </Select>
    </div>
  );
}
