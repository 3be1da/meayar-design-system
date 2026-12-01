import { Checkbox, CheckboxGroup } from '@meayar/react';

export default function CheckboxGroupDemo() {
  return (
    <CheckboxGroup label="طرق التواصل المفضّلة" defaultValue={['sms']} description="يمكنك اختيار أكثر من طريقة.">
      <Checkbox value="sms" label="رسالة نصية" />
      <Checkbox value="email" label="بريد إلكتروني" />
      <Checkbox value="call" label="اتصال هاتفي" />
    </CheckboxGroup>
  );
}
