import { Button, Modal, ModalTrigger } from '@meayar/react';
import { RiSendPlaneLine } from '@remixicon/react';

export default function ModalDemo() {
  return (
    <ModalTrigger>
      <Button>إرسال الطلب</Button>
      <Modal
        icon={RiSendPlaneLine}
        title="تأكيد إرسال الطلب"
        description="بعد الإرسال لا يمكن تعديل البيانات. ستصلك رسالة نصية برقم الطلب."
        actions={(close) => (
          <>
            <Button onPress={close}>تأكيد الإرسال</Button>
            <Button hierarchy="outlined" color="gray" onPress={close}>
              مراجعة البيانات
            </Button>
          </>
        )}
      />
    </ModalTrigger>
  );
}
