import { useState } from 'react';
import { Select, SelectItem } from '@meayar/react';
import type { Key } from 'react-aria-components';

const SERVICES = [
  { id: 'passport', name: 'تجديد جواز السفر', days: 'خلال 3 أيام عمل' },
  { id: 'license', name: 'إصدار شهادة سواقة', days: 'خلال 5 أيام عمل' },
  { id: 'id', name: 'بدل ضائع للبطاقة الشخصية', days: 'خلال يوم عمل' },
];

// items + a render function, with a description line per option and a controlled value.
export default function SelectControlled() {
  const [service, setService] = useState<Key | null>('passport');
  return (
    <div style={{ width: '100%', maxWidth: 320, display: 'grid', gap: 12 }}>
      <Select label="الخدمة" items={SERVICES} selectedKey={service} onSelectionChange={setService}>
        {(s) => (
          <SelectItem id={s.id} description={s.days}>
            {s.name}
          </SelectItem>
        )}
      </Select>
      <span style={{ fontSize: 13, color: 'var(--color-text-tertiary)' }}>القيمة: {String(service)}</span>
    </div>
  );
}
