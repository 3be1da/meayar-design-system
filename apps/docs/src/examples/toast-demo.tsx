import { Button, Toaster, toast } from '@meayar/react';

// Render <Toaster /> once near the root of your app. Call toast() from anywhere.
export default function ToastDemo() {
  return (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
      <Button onPress={() => toast({ type: 'success', title: 'تم إرسال الطلب', description: <>رقم الطلب <bdi dir="ltr">2026-1043</bdi>. ستصلك رسالة عند التحديث.</> })}>
        نجاح
      </Button>
      <Button hierarchy="outlined" color="gray" onPress={() => toast({ type: 'error', title: 'تعذّر رفع الملف', description: 'الحد الأقصى لحجم الملف 5 ميجابايت.' })}>
        خطأ
      </Button>
      <Button hierarchy="outlined" color="gray" onPress={() => toast({ type: 'warning', title: 'تنتهي الجلسة بعد دقيقتين' })}>
        تحذير
      </Button>
      <Button
        hierarchy="outlined"
        color="gray"
        onPress={() => toast({ type: 'info', title: 'تم نقل الطلب إلى المسودات', action: { label: 'تراجع', onAction: () => {} } })}
      >
        مع إجراء
      </Button>
      <Toaster />
    </div>
  );
}
