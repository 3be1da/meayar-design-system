import { Button, Card, Tag } from '@meayar/react';
import { RiPassportLine, RiTimeLine, RiWalletLine } from '@remixicon/react';

export default function CardDemo() {
  return (
    <div style={{ width: '100%', maxWidth: 340 }}>
      <Card
        icon={RiPassportLine}
        title="تجديد جواز السفر"
        description="قدّم طلب تجديد جواز السفر إلكترونياً واستلمه من المركز الذي تختاره."
        meta={[
          { icon: RiTimeLine, label: '3 أيام عمل' },
          { icon: RiWalletLine, label: '25,000 ل.س' },
        ]}
        tags={<Tag size="sm" hierarchy="outlined">الأفراد</Tag>}
        actions={
          <>
            <Button size="sm">ابدأ الخدمة</Button>
            <Button size="sm" hierarchy="link" color="gray">التفاصيل</Button>
          </>
        }
      />
    </div>
  );
}
