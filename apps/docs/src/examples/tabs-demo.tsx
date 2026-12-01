import { Tabs, TabList, Tab, TabPanel } from '@meayar/react';

export default function TabsDemo() {
  return (
    <div style={{ width: '100%', maxWidth: 520 }}>
      <Tabs>
        <TabList aria-label="تفاصيل الخدمة">
          <Tab id="overview">نظرة عامة</Tab>
          <Tab id="requirements">المتطلبات</Tab>
          <Tab id="fees">الرسوم</Tab>
          <Tab id="faq">الأسئلة الشائعة</Tab>
        </TabList>
        <TabPanel id="overview">تتيح الخدمة تجديد جواز السفر إلكترونياً دون زيارة المكتب.</TabPanel>
        <TabPanel id="requirements">بطاقة شخصية سارية، وصورة شخصية حديثة بخلفية بيضاء.</TabPanel>
        <TabPanel id="fees">تختلف الرسوم حسب مدة الجواز ونوعه، وتُدفع إلكترونياً بالليرة السورية.</TabPanel>
        <TabPanel id="faq">يُسلَّم الجواز في مركز الهجرة والجوازات الذي تختاره.</TabPanel>
      </Tabs>
    </div>
  );
}
