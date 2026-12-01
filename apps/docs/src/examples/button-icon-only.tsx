import { Button } from '@meayar/react';
import { RiDeleteBinLine, RiEditLine, RiShareLine } from '@remixicon/react';

// Icon-only buttons have no visible text, so aria-label is required.
export default function ButtonIconOnly() {
  return (
    <div style={{ display: 'flex', gap: 8 }}>
      <Button iconOnly iconStart={RiEditLine} aria-label="تعديل" hierarchy="secondary" />
      <Button iconOnly iconStart={RiShareLine} aria-label="مشاركة" hierarchy="outlined" color="gray" />
      <Button iconOnly iconStart={RiDeleteBinLine} aria-label="حذف" hierarchy="outlined" color="gray" />
    </div>
  );
}
