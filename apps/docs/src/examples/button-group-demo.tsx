import { ButtonGroup, ButtonGroupItem } from '@meayar/react';
import { RiListCheck2, RiLayoutGridLine, RiMapPinLine } from '@remixicon/react';

export default function ButtonGroupDemo() {
  return (
    <div style={{ display: 'grid', gap: 24, justifyItems: 'center' }}>
      <ButtonGroup aria-label="طريقة العرض" defaultSelectedKeys={['grid']}>
        <ButtonGroupItem id="list" icon={RiListCheck2}>قائمة</ButtonGroupItem>
        <ButtonGroupItem id="grid" icon={RiLayoutGridLine}>شبكة</ButtonGroupItem>
        <ButtonGroupItem id="map" icon={RiMapPinLine}>خريطة</ButtonGroupItem>
      </ButtonGroup>
      <ButtonGroup aria-label="الفترة" variant="secondary" size="sm" defaultSelectedKeys={['30']}>
        <ButtonGroupItem id="7">7 أيام</ButtonGroupItem>
        <ButtonGroupItem id="30">30 يوماً</ButtonGroupItem>
        <ButtonGroupItem id="365">سنة</ButtonGroupItem>
      </ButtonGroup>
    </div>
  );
}
