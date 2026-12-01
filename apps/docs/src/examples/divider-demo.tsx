import { Divider } from '@meayar/react';

export default function DividerDemo() {
  return (
    <div style={{ display: 'grid', gap: 24, width: '100%', maxWidth: 400 }}>
      <Divider />
      <Divider type="label">أو</Divider>
      <Divider type="labelStart">المعلومات الشخصية</Divider>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center', height: 24 }}>
        <span>الرئيسية</span>
        <Divider type="vertical" />
        <span>الخدمات</span>
        <Divider type="vertical" />
        <span>تواصل معنا</span>
      </div>
    </div>
  );
}
