import { useState } from 'react';
import { Button, Modal } from '@meayar/react';
import { RiDeleteBinLine } from '@remixicon/react';

// Controlled with isOpen, horizontal layout, and alertdialog role for a destructive confirmation.
export default function ModalDanger() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button hierarchy="outlined" color="gray" iconStart={RiDeleteBinLine} onPress={() => setOpen(true)}>
        حذف المسودة
      </Button>
      <Modal
        isOpen={open}
        onOpenChange={setOpen}
        role="alertdialog"
        layout="horizontal"
        size="md"
        tone="danger"
        icon={RiDeleteBinLine}
        title="حذف مسودة الطلب؟"
        description="سيتم حذف كل البيانات المدخلة والمستندات المرفوعة نهائياً."
        actions={(close) => (
          <>
            <Button hierarchy="outlined" color="gray" onPress={close}>إلغاء</Button>
            <Button color="gray" onPress={close}>حذف</Button>
          </>
        )}
      />
    </>
  );
}
