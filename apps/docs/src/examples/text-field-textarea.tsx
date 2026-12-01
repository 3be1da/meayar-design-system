import { TextField } from '@meayar/react';

export default function TextFieldTextarea() {
  return (
    <div style={{ width: '100%', maxWidth: 420 }}>
      <TextField label="تفاصيل الطلب" multiline rows={4} placeholder="اكتب التفاصيل هنا…" description="حتى 500 حرف." maxLength={500} />
    </div>
  );
}
