import { Popover, PopoverTrigger, Button, Link } from '@meayar/react';
import { RiInformationLine } from '@remixicon/react';

export default function PopoverDemo() {
  return (
    <PopoverTrigger>
      <Button hierarchy="outlined" color="gray" iconStart={RiInformationLine}>
        رسوم الخدمة
      </Button>
      <Popover title="رسوم تجديد جواز السفر">
        <p>25,000 ل.س للجواز العادي، وتُدفع إلكترونياً عند تقديم الطلب.</p>
        <p>
          <Link href="#">جدول الرسوم الكامل</Link>
        </p>
      </Popover>
    </PopoverTrigger>
  );
}
