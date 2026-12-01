import { Tag } from '@meayar/react';
import { RiCheckboxCircleLine, RiTimeLine, RiCloseCircleLine } from '@remixicon/react';

export default function TagDemo() {
  return (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      <Tag color="green" iconStart={RiCheckboxCircleLine}>مكتمل</Tag>
      <Tag color="yellow" iconStart={RiTimeLine}>قيد المراجعة</Tag>
      <Tag color="red" iconStart={RiCloseCircleLine}>مرفوض</Tag>
    </div>
  );
}
