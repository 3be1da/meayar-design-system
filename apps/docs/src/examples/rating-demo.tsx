import { useState } from 'react';
import { Rating } from '@meayar/react';

export default function RatingDemo() {
  const [value, setValue] = useState(0);
  return (
    <div style={{ display: 'grid', gap: 24, justifyItems: 'start' }}>
      <Rating label="كيف كانت تجربتك مع الخدمة؟" value={value} onChange={setValue} />
      <Rating isReadOnly value={4.5} showValue count={128} />
      <Rating isReadOnly value={3} size="sm" showValue />
    </div>
  );
}
