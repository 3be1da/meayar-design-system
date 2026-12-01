import { Button } from '@meayar/react';
import { RiArrowLeftLine, RiArrowRightLine, RiDownloadLine } from '@remixicon/react';

// iconStart / iconEnd follow the reading direction.
// Arrows in iconEnd mirror automatically in Arabic; pass flipIconsInRtl to mirror iconStart too.
export default function ButtonIcons() {
  return (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
      <Button iconStart={RiDownloadLine}>تحميل الشهادة</Button>
      <Button hierarchy="outlined" iconEnd={RiArrowRightLine}>التالي</Button>
      <Button hierarchy="link" color="gray" iconStart={RiArrowLeftLine} flipIconsInRtl>
        رجوع
      </Button>
    </div>
  );
}
