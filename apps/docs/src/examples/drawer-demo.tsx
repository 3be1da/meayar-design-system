import { Button, Checkbox, CheckboxGroup, Drawer, DrawerTrigger, Select, SelectItem } from '@meayar/react';
import { RiFilter3Line } from '@remixicon/react';

export default function DrawerDemo() {
  return (
    <DrawerTrigger>
      <Button hierarchy="outlined" color="gray" iconStart={RiFilter3Line}>
        تصفية الخدمات
      </Button>
      <Drawer
        title="تصفية الخدمات"
        side="end"
        footer={(close) => (
          <>
            <Button onPress={close}>عرض النتائج</Button>
            <Button hierarchy="link" color="gray" onPress={close}>مسح الكل</Button>
          </>
        )}
      >
        <div style={{ display: 'grid', gap: 24 }}>
          <Select label="المحافظة" defaultSelectedKey="damascus">
            <SelectItem id="damascus">دمشق</SelectItem>
            <SelectItem id="aleppo">حلب</SelectItem>
            <SelectItem id="homs">حمص</SelectItem>
            <SelectItem id="latakia">اللاذقية</SelectItem>
          </Select>
          <CheckboxGroup label="الجهة" defaultValue={['civil']}>
            <Checkbox value="civil" label="الأحوال المدنية" />
            <Checkbox value="transport" label="النقل" />
            <Checkbox value="economy" label="الاقتصاد والتجارة" />
          </CheckboxGroup>
        </div>
      </Drawer>
    </DrawerTrigger>
  );
}
