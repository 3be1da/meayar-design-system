import { Stat } from '@meayar/react';
import { RiCheckboxCircleLine, RiTimeLine, RiUserLine } from '@remixicon/react';

export default function StatDemo() {
  return (
    <div style={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
      <Stat icon={RiCheckboxCircleLine} label="الطلبات المكتملة" value="12,480" description="منذ بداية العام" change={{ value: '12%', direction: 'up' }} />
      <Stat icon={RiTimeLine} label="متوسط مدة المعالجة" value="2.4 يوم" description="آخر 30 يوماً" change={{ value: '0.6', direction: 'down', positive: true }} />
      <Stat icon={RiUserLine} label="المستخدمون الجدد" value="3,210" change={{ value: '4%', direction: 'down' }} size="sm" />
    </div>
  );
}
