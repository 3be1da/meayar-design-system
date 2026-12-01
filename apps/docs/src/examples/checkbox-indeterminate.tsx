import { useState } from 'react';
import { Checkbox } from '@meayar/react';

const ITEMS = ['البطاقة الشخصية', 'السجل التجاري', 'عقد الإيجار'];

export default function CheckboxIndeterminate() {
  const [picked, setPicked] = useState<string[]>(['البطاقة الشخصية']);
  const all = picked.length === ITEMS.length;
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <Checkbox
        label="كل المستندات"
        isSelected={all}
        isIndeterminate={picked.length > 0 && !all}
        onChange={(on) => setPicked(on ? ITEMS : [])}
      />
      <div style={{ display: 'grid', gap: 12, paddingInlineStart: 28 }}>
        {ITEMS.map((item) => (
          <Checkbox
            key={item}
            label={item}
            isSelected={picked.includes(item)}
            onChange={(on) => setPicked((p) => (on ? [...p, item] : p.filter((x) => x !== item)))}
          />
        ))}
      </div>
    </div>
  );
}
