import { TextField } from '@meayar/react';
import { RiUserLine } from '@remixicon/react';

export default function TextFieldDemo() {
  return (
    <div style={{ width: '100%', maxWidth: 360 }}>
      <TextField
        label="الاسم الكامل"
        placeholder="كما يظهر في الهوية"
        description="سيظهر الاسم في الشهادة."
        iconStart={RiUserLine}
        isRequired
      />
    </div>
  );
}
