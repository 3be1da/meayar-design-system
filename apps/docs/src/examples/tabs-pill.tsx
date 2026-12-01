import { Tabs, TabList, Tab, TabPanel } from '@meayar/react';
import { RiListCheck2, RiLayoutGridLine } from '@remixicon/react';

export default function TabsPill() {
  return (
    <Tabs variant="pill" defaultSelectedKey="grid">
      <TabList aria-label="طريقة العرض">
        <Tab id="list" icon={RiListCheck2}>قائمة</Tab>
        <Tab id="grid" icon={RiLayoutGridLine}>شبكة</Tab>
      </TabList>
      <TabPanel id="list">عرض الخدمات كقائمة.</TabPanel>
      <TabPanel id="grid">عرض الخدمات كبطاقات.</TabPanel>
    </Tabs>
  );
}
