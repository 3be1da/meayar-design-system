import { Radio, RadioGroup } from '@meayar/react';

export default function RadioGroupDemo() {
  return (
    <RadioGroup label="نوع الهوية" defaultValue="national">
      <Radio value="national" label="بطاقة شخصية" description="للمواطنين السوريين." />
      <Radio value="residence" label="بطاقة إقامة" description="للمقيمين." />
      <Radio value="passport" label="جواز سفر" description="للزوار." isDisabled />
    </RadioGroup>
  );
}
