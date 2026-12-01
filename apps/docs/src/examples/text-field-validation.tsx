import { TextField } from '@meayar/react';

// Built-in validation: the message shows after the field is touched and is read by screen readers.
export default function TextFieldValidation() {
  return (
    <form style={{ width: '100%', maxWidth: 360 }} onSubmit={(e) => e.preventDefault()}>
      <TextField
        label="الرقم الوطني"
        inputMode="numeric"
        isRequired
        defaultValue="0101234"
        validate={(v) => (/^\d{11}$/.test(v) ? null : 'الرقم الوطني 11 رقماً كما في البطاقة الشخصية.')}
        validationBehavior="aria"
        description="11 رقماً."
      />
    </form>
  );
}
