import { Button, DropdownMenu, MenuItem, MenuSeparator } from '@meayar/react';
import { RiMoreLine, RiEyeLine, RiEditLine, RiDownloadLine, RiShareLine, RiDeleteBinLine } from '@remixicon/react';

export default function DropdownDemo() {
  return (
    <DropdownMenu
      header={<>الطلب <bdi dir="ltr">#2026-1043</bdi></>}
      trigger={<Button hierarchy="outlined" color="gray" iconOnly iconStart={RiMoreLine} aria-label="إجراءات الطلب" />}
      onAction={(key) => console.log(key)}
    >
      <MenuItem id="view" icon={RiEyeLine}>عرض التفاصيل</MenuItem>
      <MenuItem id="edit" icon={RiEditLine} shortcut="⌘E">تعديل</MenuItem>
      <MenuItem id="download" icon={RiDownloadLine}>تحميل الشهادة</MenuItem>
      <MenuItem id="share" icon={RiShareLine} isDisabled>مشاركة</MenuItem>
      <MenuSeparator />
      <MenuItem id="delete" icon={RiDeleteBinLine} destructive>حذف الطلب</MenuItem>
    </DropdownMenu>
  );
}
