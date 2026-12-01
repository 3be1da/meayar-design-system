import { Select, SelectItem } from '@meayar/react';

export default function SelectInvalid() {
  return (
    <div style={{ width: '100%', maxWidth: 320, display: 'grid', gap: 20 }}>
      <Select label="الجنسية" isInvalid errorMessage="اختر الجنسية للمتابعة.">
        <SelectItem id="sy">سوري</SelectItem>
        <SelectItem id="other">أخرى</SelectItem>
      </Select>
      <Select label="المحافظة" isDisabled defaultSelectedKey="damascus">
        <SelectItem id="damascus">دمشق</SelectItem>
      </Select>
    </div>
  );
}
