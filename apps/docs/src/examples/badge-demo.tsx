import { Badge, Button } from '@meayar/react';
import { RiNotification3Line, RiMailLine } from '@remixicon/react';

export default function BadgeDemo() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 32, flexWrap: 'wrap' }}>
      <Badge count={3} label="3 إشعارات جديدة">
        <Button iconOnly iconStart={RiNotification3Line} color="gray" hierarchy="outlined" aria-label="الإشعارات" />
      </Badge>
      <Badge count={128} label="128 رسالة غير مقروءة">
        <Button iconOnly iconStart={RiMailLine} color="gray" hierarchy="outlined" aria-label="الرسائل" />
      </Badge>
      <Badge label="رسائل جديدة">
        <Button iconOnly iconStart={RiMailLine} color="gray" hierarchy="outlined" aria-label="الرسائل" />
      </Badge>
      <span style={{ display: 'flex', gap: 8 }}>
        <Badge count={34} variant="subtle" />
        <Badge count={7} variant="subtle" tone="brand" />
        <Badge count={12} tone="neutral" />
      </span>
    </div>
  );
}
