import { Radio, RadioGroup } from '@meayar/react';

// Arrow keys follow the reading direction: ← moves to the next option in Arabic.
export default function RadioGroupHorizontal() {
  return (
    <RadioGroup label="مدة الاشتراك" orientation="horizontal" defaultValue="12">
      <Radio value="1" label="شهر" />
      <Radio value="6" label="6 أشهر" />
      <Radio value="12" label="سنة" />
    </RadioGroup>
  );
}
